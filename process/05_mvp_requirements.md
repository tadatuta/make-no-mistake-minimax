# Step 5: MVP Requirements Specification

## Date: 2026-02-23

## Product: Content Butterfly v1.0 (MVP)

## Overview
MVP focuses on core transformation functionality with essential viral mechanics. No unnecessary features - every feature must support either core value or viral growth.

---

## Functional Requirements

### FR-1: User Authentication

**FR-1.1**: User can sign up with Google OAuth
- Flow: Click "Sign up with Google" → Redirect to Google → Return with token → Create account
- Data stored: email, name, avatar URL, created_at

**FR-1.2**: User can log in
- Flow: Click "Log in" → Google OAuth → Dashboard

**FR-1.3**: User can log out
- Flow: Click logout → Clear session → Redirect to landing

### FR-2: Content Input

**FR-2.1**: User can paste text content
- Input: Text area, max 5000 words
- Validation: Non-empty, max length check
- Feedback: Character count display

**FR-2.2**: User can import from URL
- Input: URL field
- Supported: Blog posts, articles
- Implementation: Fetch and extract main content via readability API
- Error handling: Invalid URL, content not fetchable

**FR-2.3**: User can upload YouTube URL
- Input: YouTube URL field
- Implementation: Extract video ID, fetch transcript via YouTube API or alternative
- Error handling: Invalid URL, no transcript available

### FR-3: Transformation Engine

**FR-3.1**: Blog post → Twitter Thread
- Input: Blog post text
- Output: Array of 5-10 tweets (max 280 chars each)
- AI Prompt: Summarize key points, maintain thread narrative
- Include: Thread numbering (1/X, 2/X format)

**FR-3.2**: Blog post → LinkedIn Post
- Input: Blog post text
- Output: Single LinkedIn post (max 3000 chars)
- AI Prompt: Professional, engaging, include call-to-action

**FR-3.3**: Blog post → Newsletter Summary
- Input: Blog post text
- Output: 3-5 bullet point summary + intro + outro
- AI Prompt: Concise, engaging, newsletter-style

**FR-3.4**: Blog post → Video Script
- Input: Blog post text
- Output: 2-3 minute video script with intro, body, CTA
- AI Prompt: Conversational, engaging, ready-to-record

**FR-3.5**: Blog post → Blog Post (reworded)
- Input: Blog post text
- Output: New blog post with different angle/style
- AI Prompt: Rephrase, improve flow, maintain key points

**FR-3.6**: Any text → Email Sequence
- Input: Any text content
- Output: 3-email sequence (Welcome, Value, CTA)
- AI Prompt: Professional, conversion-focused

**FR-3.7**: Any text → FAQ
- Input: Any text content
- Output: 5-10 FAQ items (question + answer)
- AI Prompt: Extract most common/important questions

### FR-4: Output Handling

**FR-4.1**: Display transformation results
- Layout: Side-by-side or stacked view
- Features: Copy button per section, copy all button

**FR-4.2**: Copy to clipboard
- Implementation: One-click copy for each output
- Feedback: "Copied!" toast notification

**FR-4.3**: Regenerate output
- Feature: "Regenerate" button per transformation type
- Implementation: Call AI again, preserve history

### FR-5: Social Sharing

**FR-5.1**: Share to Twitter
- Implementation: Pre-filled tweet with text + "Created with @contentbutterfly"
- Include: Link back to app

**FR-5.2**: Share to LinkedIn
- Implementation: Pre-filled post with text + "Created with Content Butterfly"
- Include: Link back to app

**FR-5.3**: Generate shareable image
- Implementation: Use DALL-E to generate social card with transformation preview
- Include: "Created with Content Butterfly" branding (subtle)

**FR-5.4**: Unique referral link
- Implementation: Generate unique link per user
- Track: Clicks, signups from link

### FR-6: User Dashboard

**FR-6.1**: View transformation history
- Display: List of past transformations with date, type, preview
- Features: Filter by type, search, delete

**FR-6.2**: View basic analytics
- Display: Total transformations, total shares, referrals
- Visual: Simple stats cards

**FR-6.3**: Referral program dashboard
- Display: Unique referral link, referral count, earned credits
- Call-to-action: "Share and earn free months"

### FR-7: Viral Mechanics

**FR-7.1**: Post-transformation share prompt
- Trigger: After each successful transformation
- Options: Share now, Remind later, Skip
- If share: Open social share flow

**FR-7.2**: Featured transformations showcase
- Feature: Public page showing best transformations
- Selection: Random or algorithm-based
- Benefit: Social proof, inspiration

---

## Non-Functional Requirements

### NFR-1: Performance
- Transformation response time: < 30 seconds
- Page load time: < 3 seconds
- API response time: < 500ms

### NFR-2: Reliability
- Uptime: 99.9%
- Error rate: < 1%
- Graceful degradation when AI is slow

### NFR-3: Security
- HTTPS only
- Secure OAuth implementation
- Input sanitization
- Rate limiting on API

### NFR-4: Scalability
- Support 1000 concurrent users (MVP)
- Database optimized for read-heavy workload
- Caching strategy for common transformations

---

## Data Models

### User
```
{
  id: string (UUID)
  email: string
  name: string
  avatar_url: string
  created_at: timestamp
  referral_code: string
  referred_by: string (nullable)
  is_pro: boolean
  pro_expires_at: timestamp (nullable)
}
```

### Transformation
```
{
  id: string (UUID)
  user_id: string (FK)
  input_type: enum (text, url, youtube)
  input_content: text
  transformation_type: enum
  output_content: text (JSON)
  created_at: timestamp
}
```

### Share
```
{
  id: string (UUID)
  transformation_id: string (FK)
  platform: enum (twitter, linkedin, facebook)
  created_at: timestamp
}
```

---

## API Endpoints

### Auth
- GET /api/auth/signin - Google OAuth signin
- GET /api/auth/callback - OAuth callback
- POST /api/auth/signout - Sign out

### Transformations
- POST /api/transformations - Create transformation
- GET /api/transformations - List user transformations
- GET /api/transformations/:id - Get specific transformation
- DELETE /api/transformations/:id - Delete transformation

### User
- GET /api/user - Get current user
- PATCH /api/user - Update user settings

### Referral
- GET /api/referrals/stats - Get referral stats
- GET /api/referrals/track/:code - Track referral click

---

## Third-Party Integrations

### Required APIs
1. **Google OAuth** - Authentication (free)
2. **OpenAI API** - AI transformations (pay-as-you-go)
3. **YouTube Data API** - Transcript extraction (free with quota)
4. **URL content extraction** - readability-lxml or similar (free)

### Optional (Post-MVP)
- DALL-E for social images
- Stripe for payments
- SendGrid for emails

---

## Edge Cases

1. **Empty input**: Show validation error
2. **Very long content**: Truncate at 5000 words, warn user
3. **Invalid URL**: Show error "Could not fetch content from this URL"
4. **YouTube no transcript**: Show error "No transcript available for this video"
5. **AI API failure**: Show error, offer retry, log for debugging
6. **Rate limiting**: Queue requests, show progress
7. **User not logged in**: Prompt login before transformation
8. **Network error**: Show retry option

---

## Out of Scope (MVP)

- Custom branding/logos
- Team features
- API access
- Custom AI prompts
- Mobile app
- Browser extension
- Chrome extension
- Slack/Discord integrations

---

## Next Steps
1. Design team receives specs → Begin UI design
2. Dev team receives specs → Set up project
3. Marketing receives specs → Begin go-to-market planning
