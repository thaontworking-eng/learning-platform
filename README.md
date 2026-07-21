# Language Learning Platform

A comprehensive language learning platform with AI-powered assessment for 7 languages with all 4 skills (listening, speaking, reading, writing).

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd learning-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. **Start development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
learning-platform/
├── app/                    # Next.js app directory
│   ├── auth/              # Authentication pages
│   ├── course/            # Course pages
│   ├── dashboard/         # User dashboard
│   ├── exam/              # Practice exams
│   ├── api/               # API routes
│   └── profile/           # User profile
├── components/            # React components
│   ├── auth/              # Auth components
│   ├── layout/            # Layout components
│   ├── learning/          # Learning components
│   ├── assessment/        # Assessment components
│   └── dashboard/         # Dashboard components
├── hooks/                 # Custom React hooks
├── store/                 # Zustand stores
├── services/              # API services
├── utils/                 # Utility functions
├── types/                 # TypeScript types
├── styles/                # CSS styles
└── public/                # Static assets
```

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **State Management**: Zustand
- **API Calls**: Axios, TanStack Query
- **Form Validation**: Zod
- **UI Components**: shadcn/ui
- **Database**: PostgreSQL
- **Cache**: Redis
- **AI Services**: OpenAI API (Whisper, GPT-4)
- **Payment**: Stripe

## 📋 Features

### MVP (Phase 1-4, 20-22 weeks)
- ✅ Email authentication
- ✅ Subscription management (free trial + 4 paid plans)
- ✅ 2 languages: English, Chinese (with all 4 skills)
- ✅ Multiple proficiency levels (A1, B1, C1)
- ✅ Interactive lessons with exercises
- ✅ Unit tests with auto-grading
- ✅ AI-powered speaking assessment (Whisper + GPT-4)
- ✅ AI-powered writing assessment
- ✅ Detailed score breakdown with feedback
- ✅ Mock exams (IELTS-style)
- ✅ Human review queue for speaking assessments
- ✅ 3 UI themes (light, dark, pastel orange)

### Phase 2 (Post-MVP)
- More languages (Japanese, Spanish, German, Korean, Arabic)
- More proficiency levels
- Mobile apps (React Native)
- Gamification (points, badges)
- AI tutoring chat

## 🔄 Development Workflow

### Week 1-4: Foundation & Auth
- [ ] Database setup
- [ ] User authentication
- [ ] Stripe integration
- [ ] Theme system

### Week 5-8: Learning Content
- [ ] 2 languages with lessons
- [ ] Unit tests
- [ ] Progress tracking

### Week 9-16: AI Assessment
- [ ] Speaking assessment
- [ ] Writing assessment
- [ ] Mock exams
- [ ] Human review system

### Week 17-22: Polish & Launch
- [ ] Subscription management
- [ ] Email notifications
- [ ] Performance optimization
- [ ] Deployment

## 🔐 Environment Variables

See `.env.example` for all required environment variables:
- Database connection
- JWT secrets
- Stripe keys
- OpenAI API key
- AWS credentials
- SendGrid API key

## 📚 API Documentation

API endpoints are documented in `docs/API.md`

## 💾 Database

Database schema and migrations are in `db/migrations/`

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run type checking
npm run type-check
```

## 📦 Building for Production

```bash
npm run build
npm run start
```

## 🚀 Deployment

Frontend: Vercel
Backend: Railway / Render
Database: AWS RDS

See `docs/DEPLOYMENT.md` for detailed deployment instructions.

## 📄 License

MIT

## 👥 Contributing

See CONTRIBUTING.md

## 📞 Support

For issues and questions, please create an issue on GitHub.

---

**Status**: Currently in MVP Phase 1 (Project Setup & Foundations)
