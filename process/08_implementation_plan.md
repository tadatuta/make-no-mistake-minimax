# Step 8: Implementation Plan

## Date: 2026-02-23

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Database**: Vercel Postgres (free tier)
- **Auth**: NextAuth.js with Google OAuth
- **AI**: OpenAI API (GPT-4o)
- **Deployment**: Vercel (free tier)

---

## Project Structure

```
content-butterfly/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── transformations/
│   │   ├── referrals/
│   │   └── settings/
│   ├── api/
│   │   ├── auth/
│   │   ├── transformations/
│   │   └── referrals/
│   ├── layout.tsx
│   ├── page.tsx (landing)
│   └── globals.css
├── components/
│   ├── ui/ (shadcn components)
│   ├── landing/ (landing page components)
│   ├── dashboard/ (dashboard components)
│   └── transformation/ (core feature components)
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   ├── ai.ts
│   └── utils.ts
├── types/
│   └── index.ts
├── public/
│   └── images/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## Implementation Phases

### Phase 1: Foundation (Days 1-2)

**1.1 Setup**
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Install Shadcn/UI
- [ ] Set up project structure

**1.2 Authentication**
- [ ] Configure NextAuth.js
- [ ] Set up Google OAuth
- [ ] Create login/signup pages
- [ ] Add protected routes middleware

**1.3 Database**
- [ ] Set up Vercel Postgres
- [ ] Create database schema
- [ ] Set up Drizzle ORM or Prisma

**Deliverable**: Working auth system, basic dashboard

---

### Phase 2: Core Feature (Days 3-5)

**2.1 Transformation Engine**
- [ ] Create AI service wrapper
- [ ] Implement transformation prompts
- [ ] Build transformation API endpoints
- [ ] Add rate limiting

**2.2 Frontend**
- [ ] Build transformation input component
- [ ] Build transformation output component
- [ ] Add loading states
- [ ] Implement copy functionality

**2.3 Social Sharing**
- [ ] Add share buttons
- [ ] Implement referral link generation
- [ ] Create share prompts

**Deliverable**: Working transformation feature

---

### Phase 3: Dashboard & Analytics (Days 6-7)

**3.1 User Dashboard**
- [ ] Build dashboard overview
- [ ] Add transformation history
- [ ] Create analytics display

**3.2 Referral System**
- [ ] Build referral dashboard
- [ ] Implement tracking
- [ ] Add credit system

**Deliverable**: Full user dashboard with history

---

### Phase 4: Polish & Launch (Days 8-10)

**4.1 Landing Page**
- [ ] Build complete landing page
- [ ] Add animations
- [ ] Optimize for conversions

**4.2 Testing**
- [ ] Unit tests for core functions
- [ ] E2E tests for critical flows
- [ ] Bug fixes

**4.3 Launch Preparation**
- [ ] Set up analytics (PostHog or Plausible)
- [ ] Configure error tracking (Sentry)
- [ ] SEO optimization
- [ ] Performance optimization

**Deliverable**: Production-ready MVP

---

## API Routes

### POST /api/transformations
Creates a new transformation

**Request Body:**
```json
{
  "inputType": "text" | "url" | "youtube",
  "inputContent": "string",
  "transformationType": "twitter-thread" | "linkedin-post" | ...
}
```

**Response:**
```json
{
  "id": "uuid",
  "outputContent": "...",
  "createdAt": "timestamp"
}
```

### GET /api/transformations
Lists user's transformations

**Query Params:**
- `page`: number
- `limit`: number
- `type`: filter by type

### GET /api/referrals/stats
Returns referral statistics

---

## AI Prompt Templates

### Twitter Thread
```
Transform the following blog post into a compelling Twitter thread (5-10 tweets).
Each tweet should be max 280 characters.
Use numbered format (1/X, 2/X, etc.).
Make each tweet engaging and include a hook.

Blog Post:
{content}
```

### LinkedIn Post
```
Transform the following blog post into a professional LinkedIn post.
Max 3000 characters.
Include a hook, main points, and call-to-action.
Make it engaging and professional.

Blog Post:
{content}
```

### Newsletter Summary
```
Create a newsletter summary from the following content.
Include:
- A catchy headline
- 3-5 bullet points of key insights
- A brief intro and outro

Content:
{content}
```

---

## Environment Variables

```env
# Auth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Database
POSTGRES_URL=
POSTGRES_USER=
POSTGRES_HOST=
POSTGRES_PASSWORD=
POSTGRES_DATABASE=

# AI
OPENAI_API_KEY=

# App
NEXT_PUBLIC_APP_URL=
```

---

## Cost Estimates

| Service | Free Tier Limit | Estimated Cost |
|---------|------------------|-----------------|
| Vercel | 100GB bandwidth, 100hrs serverless | $0 |
| Vercel Postgres | 512MB storage | $0 |
| NextAuth | N/A (self-hosted) | $0 |
| OpenAI | Pay-as-you-go | ~$100-500/month |
| Domain | ~$12/year | $12/year |

**Total estimated cost**: $12/year (or $0-500/year depending on usage)

---

## Next Steps
1. Initialize Next.js project
2. Set up all configurations
3. Implement Phase 1
4. Move to Phase 2
