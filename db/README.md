# Database Setup Guide

## Prerequisites

- PostgreSQL 14+ installed locally or access to a PostgreSQL server
- `psql` command-line tool
- Git (for versioning migrations)

## Local Setup

### 1. Create Database

```bash
# Create the database
createdb learning_platform

# Or using psql
psql -U postgres -c "CREATE DATABASE learning_platform;"
```

### 2. Connect to Database

```bash
psql -U postgres -d learning_platform
```

### 3. Run Migrations

Run migrations in order:

```bash
# In psql shell, run:
\i migrations/001_init_schema.sql
```

Or from command line:

```bash
psql -U postgres -d learning_platform -f migrations/001_init_schema.sql
```

### 4. Seed Data

After migrations, seed the data:

```bash
# Seed languages, skills, and proficiency levels
psql -U postgres -d learning_platform -f seeds/001_languages_and_skills.sql

# Seed Spanish sample content
psql -U postgres -d learning_platform -f seeds/002_spanish_sample_content.sql

# Seed subscription plans
psql -U postgres -d learning_platform -f seeds/003_subscription_plans.sql
```

Or all at once:

```bash
psql -U postgres -d learning_platform \
  -f seeds/001_languages_and_skills.sql \
  -f seeds/002_spanish_sample_content.sql \
  -f seeds/003_subscription_plans.sql
```

### 5. Verify Setup

```bash
psql -U postgres -d learning_platform

-- Check languages
SELECT * FROM languages;

-- Check skills
SELECT * FROM skills;

-- Check proficiency levels
SELECT * FROM proficiency_levels;

-- Check subscription plans
SELECT * FROM subscription_plans;

-- Check sample Spanish units
SELECT u.title, l.name_english, pl.level_code, s.name
FROM units u
JOIN languages l ON u.language_id = l.id
JOIN proficiency_levels pl ON u.level_id = pl.id
JOIN skills s ON u.skill_id = s.id
WHERE l.code = 'es';
```

## Cloud Setup (AWS RDS)

### 1. Create RDS Instance

```bash
# Using AWS CLI
aws rds create-db-instance \
  --db-instance-identifier learning-platform \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --engine-version 14.9 \
  --master-username postgres \
  --master-user-password <strong-password> \
  --allocated-storage 20 \
  --storage-type gp3 \
  --publicly-accessible false
```

### 2. Configure Security Group

Allow inbound traffic on port 5432 from your application server.

### 3. Get Connection Details

```bash
aws rds describe-db-instances --db-instance-identifier learning-platform
```

### 4. Connect Remotely

```bash
psql -h learning-platform.xxxx.us-east-1.rds.amazonaws.com \
     -U postgres \
     -d learning_platform
```

### 5. Run Migrations

```bash
# Set environment variable
export PGHOST=learning-platform.xxxx.us-east-1.rds.amazonaws.com
export PGUSER=postgres
export PGDATABASE=learning_platform

# Run migrations
psql -f migrations/001_init_schema.sql
psql -f seeds/001_languages_and_skills.sql
psql -f seeds/002_spanish_sample_content.sql
psql -f seeds/003_subscription_plans.sql
```

## Environment Configuration

Set these environment variables in `.env.local`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/learning_platform
PGHOST=localhost
PGUSER=postgres
PGDATABASE=learning_platform
PGPASSWORD=your_password
PGPORT=5432
```

For connection pooling (Production), use PgBouncer:

```
DATABASE_URL=postgresql://user:password@pgbouncer-host:6432/learning_platform
```

## Migration Strategy

### File Naming Convention

`NNN_description.sql` where NNN is a 3-digit number:

- `001_init_schema.sql` - Core schema creation
- `002_add_content_tables.sql` - Content management tables
- `003_add_assessment_tables.sql` - Assessment and grading tables
- etc.

### Creating New Migrations

1. Create new file: `db/migrations/NNN_description.sql`
2. Write SQL with proper error handling:

```sql
-- Make migrations idempotent
CREATE TABLE IF NOT EXISTS table_name (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ...
);

CREATE INDEX IF NOT EXISTS idx_name ON table_name(column);
```

3. Test locally:

```bash
psql -U postgres -d learning_platform -f migrations/NNN_description.sql
```

4. Commit to git
5. Apply to production in maintenance window

### Rolling Back

PostgreSQL doesn't have built-in rollback. To safely rollback:

1. Keep a backup before running migrations
2. Test migrations in staging first
3. Create migration file with opposite changes if needed

Example:

```sql
-- migration: 004_remove_column.sql
ALTER TABLE table_name DROP COLUMN old_column;
```

## Performance Optimization

### Indexing

Key indexes already created for common queries:

```sql
-- Users
CREATE INDEX idx_users_email ON users(email);

-- Content navigation
CREATE INDEX idx_units_language_level ON units(language_id, level_id, skill_id);

-- Assessment queries
CREATE INDEX idx_assessment_attempts_user_id ON assessment_attempts(user_id);
CREATE INDEX idx_assessment_scores_attempt_id ON assessment_scores(attempt_id);

-- Progress tracking
CREATE INDEX idx_user_progress_user_id ON user_unit_progress(user_id);
```

### Connection Pooling

For production, use PgBouncer or pgBadger:

```bash
# Install pgBouncer
brew install pgbouncer  # macOS
apt-get install pgbouncer  # Ubuntu

# Configure pgbouncer.ini
[databases]
learning_platform = host=localhost port=5432 dbname=learning_platform

[pgbouncer]
listen_port = 6432
max_client_conn = 100
default_pool_size = 25
```

## Backup Strategy

### Local Backup

```bash
# Full backup
pg_dump -U postgres learning_platform > backup_$(date +%Y%m%d).sql

# Restore from backup
psql -U postgres learning_platform < backup_20240115.sql
```

### AWS RDS Automated Backups

- Automatic daily backups (retention: 7 days)
- Manual snapshots before major changes
- Multi-AZ deployment for high availability

### Export to S3

```bash
# Export database to S3
aws rds start-export-task \
  --export-task-identifier learning-platform-export-$(date +%Y%m%d) \
  --source-arn arn:aws:rds:us-east-1:123456789012:db:learning-platform \
  --s3-bucket-name my-backups \
  --s3-prefix database-exports/ \
  --iam-role-arn arn:aws:iam::123456789012:role/RDSExportRole
```

## Troubleshooting

### Connection Refused

```bash
# Check if PostgreSQL is running
psql -U postgres -c "SELECT version();"

# Start PostgreSQL (macOS)
brew services start postgresql

# Check connection
psql -U postgres -d learning_platform
```

### Permission Denied

```bash
# Check user permissions
psql -U postgres -d learning_platform -c "SELECT current_user;"

# Grant permissions
psql -U postgres -d learning_platform -c "GRANT ALL ON DATABASE learning_platform TO username;"
```

### Encoding Issues

```sql
-- Check encoding
SELECT datname, pg_encoding_to_char(encoding) FROM pg_database WHERE datname = 'learning_platform';

-- Should be UTF8
```

## Monitoring

### Check Database Size

```sql
SELECT
  pg_database.datname,
  pg_size_pretty(pg_database_size(pg_database.datname))
FROM pg_database
WHERE datname = 'learning_platform';
```

### Check Table Sizes

```sql
SELECT
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename))
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### Active Connections

```sql
SELECT * FROM pg_stat_activity WHERE datname = 'learning_platform';
```

### Query Performance

```sql
-- Enable query logging
ALTER DATABASE learning_platform SET log_min_duration_statement = 1000;  -- Log queries > 1 second

-- Check slow queries
SELECT query, calls, total_time, mean_time
FROM pg_stat_statements
ORDER BY total_time DESC
LIMIT 10;
```

## Documentation

- Full schema details: See `docs/DATABASE.md`
- API documentation: See `docs/API.md`
- Architecture guide: See `docs/ARCHITECTURE.md`

---

**Status**: Schema and seed data ready for development
**Last Updated**: 2024
**Supported Languages**: English, Chinese, Spanish (+ beta German, Japanese)
