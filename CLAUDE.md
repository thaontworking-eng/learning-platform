# Learning Platform - Project Documentation

## Overview
Comprehensive language learning platform with AI-powered assessment for 7 languages (English, Chinese, Spanish, German, Japanese, Korean, Thai) supporting all 4 skills (listening, speaking, reading, writing).

## Current Status
**Phase 1: Foundation & Setup** (Weeks 1-4)
- ✅ Project structure initialized
- ✅ Next.js 14 + TypeScript setup
- ✅ Tailwind CSS with 3 theme modes (light, dark, pastel-orange)
- ✅ Type definitions and interfaces created
- ✅ Authentication store (Zustand) initialized
- ⏳ Next: Database schema & PostgreSQL setup

## Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, shadcn/ui
- **State Management**: Zustand
- **API Client**: Axios + TanStack Query
- **Database**: PostgreSQL + Redis
- **AI Services**: OpenAI (Whisper for speech, GPT-4 for assessment)
- **Payment**: Stripe
- **Storage**: AWS S3
- **Hosting**: Vercel (frontend), Railway/Render (backend)

## Key Features (MVP)
1. **Authentication**: Email/password signup and login
2. **Subscriptions**: Free trial 30 days + 4 paid plans
3. **Learning Content**: 
   - 2 languages (English + Chinese) for MVP
   - 3 proficiency levels (A1, B1, C1)
   - All 4 skills (Listening, Speaking, Reading, Writing)
4. **Assessment**:
   - Unit tests with auto-grading
   - Speaking assessment (Whisper transcription + GPT-4 evaluation)
   - Writing assessment (GPT-4 rubric-based scoring)
   - Mock exams (IELTS/TOEFL/HSK style)
5. **Scoring**: Detailed feedback with criteria breakdown
6. **UI**: 3 theme modes - light, dark, pastel-orange

## Project Structure
```
learning-platform/
├── app/              # Next.js app directory with routes
├── components/       # React components organized by feature
├── hooks/            # Custom React hooks
├── store/            # Zustand state management
├── services/         # API integration services
├── utils/            # Utility functions
├── types/            # TypeScript type definitions
├── styles/           # CSS (Tailwind + custom theme)
└── public/           # Static assets
```

## Important Files
- `types/index.ts` - All TypeScript interfaces for the app
- `store/authStore.ts` - Authentication state management
- `utils/api.ts` - Axios client with interceptors
- `styles/theme.css` - CSS variables for 3 themes
- `app/layout.tsx` - Root layout with theme script
- `.env.example` - Environment variables template

## Database Schema
Designed with 14+ tables:
- Users & subscriptions
- Language content (units, lessons, exercises)
- Assessments (unit tests, mock exams)
- Scoring & rubrics
- User progress
- Speaking review queue (for human review)

See `docs/DATABASE.md` for full schema.

## Development Phases

### Phase 1: Foundation (Weeks 1-4)
- [x] Project setup & dependencies
- [ ] PostgreSQL & database migrations
- [ ] User authentication API
- [ ] Stripe integration
- [ ] Pricing page
- [ ] Basic dashboard UI

### Phase 2: Learning Content (Weeks 5-8)
- [ ] Add 2 languages & proficiency levels
- [ ] Lesson content management
- [ ] Exercise/drill system
- [ ] Unit tests with auto-grading
- [ ] Progress tracking

### Phase 3: AI Assessment (Weeks 9-16)
- [ ] Speaking assessment pipeline
- [ ] Writing assessment with rubrics
- [ ] Score breakdown UI
- [ ] Human review queue
- [ ] Mock exam interface

### Phase 4: Polish & Launch (Weeks 17-22)
- [ ] Subscription management
- [ ] Email notifications
- [ ] Performance optimization
- [ ] Security audit
- [ ] Deployment

## Next Immediate Tasks
1. Create database migrations
2. Implement auth API routes (/api/auth/login, /api/auth/signup, /api/auth/me)
3. Create login/signup form components
4. Setup Stripe integration
5. Create pricing page

## Environment Setup
Copy `.env.example` to `.env.local` and fill in:
- DATABASE_URL (PostgreSQL connection)
- JWT_SECRET (min 32 chars)
- STRIPE_SECRET_KEY
- OPENAI_API_KEY
- AWS_ACCESS_KEY_ID & AWS_SECRET_ACCESS_KEY
- SENDGRID_API_KEY

## Running Locally
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Performance Considerations
- Use Next.js Image component for images
- Implement route-level code splitting
- Cache API responses with Redis
- Optimize database queries (avoid N+1)
- Use CDN for static assets (CloudFront)

## Security Notes
- JWT tokens in httpOnly cookies
- Password hashing with bcrypt
- API rate limiting
- SQL injection prevention via ORM
- XSS protection via React defaults
- CORS properly configured

## Third-party Integrations
- **OpenAI API**: Whisper (speech-to-text), GPT-4 (assessment)
- **Stripe**: Payment processing
- **AWS S3**: Audio file storage
- **SendGrid**: Email notifications
- **Redis**: Session caching

## Deployment
- Frontend: Vercel (automatic deployment from main branch)
- Backend: Railway or Render
- Database: AWS RDS PostgreSQL
- Storage: AWS S3 + CloudFront

See `docs/DEPLOYMENT.md` for detailed setup.

## Testing Strategy
- Unit tests: Vitest for business logic
- Component tests: React Testing Library
- E2E tests: Playwright for critical flows
- Load testing: k6 for API stress testing

## Monitoring
- Error tracking: Sentry
- Performance: LogRocket (frontend), New Relic (backend)
- Uptime: UptimeRobot or similar
- Analytics: PostHog or Mixpanel

## Future Enhancements
1. Mobile apps (React Native)
2. Live classes (WebRTC video)
3. AI tutoring chat
4. Gamification (points, badges, leaderboards)
5. Community features (discussion forums, study groups)
6. Teacher/admin dashboard
7. Corporate licensing

## Cost Estimates (Year 1 MVP)
- Infrastructure: $500-1000/month
- OpenAI APIs: $2000-5000/month
- Stripe fees: 2.9% + $0.30 per transaction
- Email (SendGrid): ~$100/month
- Monitoring: ~$200/month
- **Total**: ~$2800-6300/month (scales with users)

**Break-even**: ~200 users at $5/month plan

## Troubleshooting
- If themes not switching: Clear localStorage and hard refresh
- If API calls fail: Check .env.local is set up correctly
- If database errors: Ensure PostgreSQL is running and DATABASE_URL is correct

---
**Last Updated**: 2024
**Status**: Phase 1 - Project Setup Complete
