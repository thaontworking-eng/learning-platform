#!/bin/bash

# SETUP_DATABASE.sh
# Quick setup script for PostgreSQL database with Spanish content

set -e

echo "🗄️  Learning Platform Database Setup"
echo "======================================"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed"
    echo "Please install PostgreSQL:"
    echo "  macOS: brew install postgresql"
    echo "  Ubuntu: sudo apt-get install postgresql"
    exit 1
fi

echo "✅ PostgreSQL found"
echo ""

# Check if database already exists
if psql -lqt | cut -d \| -f 1 | grep -qw learning_platform; then
    echo "⚠️  Database 'learning_platform' already exists"
    read -p "Do you want to drop and recreate it? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Dropping existing database..."
        dropdb learning_platform
    else
        echo "Using existing database"
    fi
fi

# Create database
if ! psql -lqt | cut -d \| -f 1 | grep -qw learning_platform; then
    echo "Creating database 'learning_platform'..."
    createdb learning_platform
    echo "✅ Database created"
else
    echo "✅ Database already exists"
fi

echo ""
echo "Running migrations..."
echo "---------------------"

# Run migrations
psql -d learning_platform -f db/migrations/001_init_schema.sql > /dev/null
echo "✅ Schema created"

# Seed data
echo ""
echo "Seeding data..."
echo "---------------"

psql -d learning_platform -f db/seeds/001_languages_and_skills.sql > /dev/null
echo "✅ Languages and skills seeded"

psql -d learning_platform -f db/seeds/002_spanish_sample_content.sql > /dev/null
echo "✅ Spanish content seeded"

psql -d learning_platform -f db/seeds/003_subscription_plans.sql > /dev/null
echo "✅ Subscription plans seeded"

echo ""
echo "Verifying data..."
echo "-----------------"

# Verify languages
LANG_COUNT=$(psql -t -d learning_platform -c "SELECT COUNT(*) FROM languages;")
echo "✅ Languages: $LANG_COUNT"

# Verify skills
SKILL_COUNT=$(psql -t -d learning_platform -c "SELECT COUNT(*) FROM skills;")
echo "✅ Skills: $SKILL_COUNT"

# Verify Spanish content
SPANISH_UNITS=$(psql -t -d learning_platform -c "SELECT COUNT(*) FROM units u JOIN languages l ON u.language_id = l.id WHERE l.code = 'es';")
echo "✅ Spanish units: $SPANISH_UNITS"

# Verify subscription plans
PLANS=$(psql -t -d learning_platform -c "SELECT COUNT(*) FROM subscription_plans;")
echo "✅ Subscription plans: $PLANS"

echo ""
echo "=================================="
echo "✨ Database setup complete!"
echo "=================================="
echo ""
echo "Sample Spanish content:"
echo "→ Level A1: 4 units (Reading, Listening, Speaking, Writing)"
echo "→ Level A2: 1 unit (Reading)"
echo "→ Level B1: 1 unit (Reading)"
echo "→ DELE A1 mock exam"
echo ""
echo "To verify, run:"
echo "  psql -d learning_platform"
echo ""
echo "Sample queries:"
echo "  SELECT * FROM languages WHERE code = 'es';"
echo "  SELECT u.title FROM units u JOIN languages l ON u.language_id = l.id WHERE l.code = 'es';"
echo "  SELECT * FROM subscription_plans;"
echo ""
echo "Next steps:"
echo "1. Update .env.local with DATABASE_URL"
echo "2. Implement authentication API routes"
echo "3. Create login/signup form components"
echo "4. Test API endpoints"
echo ""
