# Step 7: UI/UX Design Specification

## Date: 2026-02-23

## Design Philosophy
Content Butterfly should feel **magical yet practical**. The transformation from one content format to another should feel effortless and exciting.

---

## Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | #7C3AED | Main CTAs, buttons, links |
| Primary Light | #A78BFA | Hover states, secondary elements |
| Primary Dark | #5B21B6 | Active states |
| Secondary | #10B981 | Success states, Pro badges |
| Secondary Light | #34D399 | Success hover |
| Accent | #F59E0B | Attention, notifications |
| Background Dark | #0F172A | Main background (dark mode) |
| Background Light | #FAFAFA | Main background (light mode) |
| Surface Dark | #1E293B | Cards, panels (dark) |
| Surface Light | #FFFFFF | Cards, panels (light) |
| Text Dark | #F8FAFC | Primary text (dark) |
| Text Light | #1E293B | Primary text (light) |
| Text Muted | #94A3B8 | Secondary text |
| Border | #334155 | Borders, dividers |

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| H1 | Inter | 800 | 48px |
| H2 | Inter | 700 | 36px |
| H3 | Inter | 600 | 24px |
| Body | Inter | 400 | 16px |
| Small | Inter | 400 | 14px |
| Code | JetBrains Mono | 400 | 14px |

### Spacing System

- Base unit: 4px
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

### Border Radius

- sm: 4px
- md: 8px
- lg: 12px
- xl: 16px
- full: 9999px (pills)

---

## Page Layouts

### 1. Landing Page (Unauthenticated)

#### Header
- Logo (left): "Content Butterfly" with butterfly icon
- Navigation (center): Features, Pricing, FAQ
- Auth buttons (right): "Log in", "Get Started" (primary)

#### Hero Section
- Headline: "Transform Your Content Into Infinite Formats"
- Subhead: "One click. Unlimited reach. The AI-powered tool that turns one piece of content into blogs, tweets, emails, and more."
- CTA: "Start for Free" (primary), "See How It Works" (secondary)
- Visual: Animated demo showing transformation
- Social proof: "Trusted by 1,000+ creators"

#### Features Section (3 columns)
1. **Instant Transformation**
   - Icon: Lightning bolt
   - Title: "One-Click Magic"
   - Description: "Paste your content, choose your output format, done."

2. **Multi-Platform Ready**
   - Icon: Share nodes
   - Title: "Platform-Native"
   - Description: "Every output is optimized for its destination platform."

3. **Goes Viral Automatically**
   - Icon: Rocket
   - Title: "Built to Share"
   - Description: "Every transformation comes with shareable assets."

#### Demo Section
- Interactive demo: User can try a sample transformation
- Steps shown: Input → Select Format → Output → Share

#### Pricing Section
- Free: 5 transformations/month, watermark
- Pro: $9/month, unlimited, no watermark
- Badge: "Most Popular" on Pro

#### Testimonials
- 3 user testimonials with avatar, name, role
- Example: "Doubled my Twitter following in a month!"

#### FAQ
- 5-6 common questions with accordion expand

#### Footer
- Links: Privacy, Terms, Contact
- Social: Twitter, LinkedIn, GitHub
- Copyright

---

### 2. Dashboard (Authenticated)

#### Layout
- Sidebar (240px): Logo, nav items, user profile
- Main content: Full width minus sidebar

#### Sidebar Navigation
- Dashboard (home icon)
- Transformations (wand icon)
- Referrals (gift icon)
- Settings (gear icon)

#### Dashboard View
- Welcome message with user name
- Quick stats: Transformations this month, Shares, Referrals
- Recent transformations (last 5)
- CTA: "New Transformation"

#### Transformations View
- List of past transformations
- Filter by type (All, Twitter, LinkedIn, etc.)
- Search
- Each item shows: Date, Type, Preview, Actions (View, Delete)

#### Referral View
- Unique referral link (copy button)
- Referral stats: Total clicks, Signups, Credits earned
- How it works explanation

---

### 3. Transformation Page (Core Feature)

#### Layout
- Two columns: Input (left 40%), Output (right 60%)
- Mobile: Stacked

#### Input Panel
- Tabs: Text, URL, YouTube
- Text tab: Textarea with character count
- URL tab: Input field with "Fetch" button
- YouTube tab: Input field with "Extract" button
- "Transform" button (primary, large)

#### Output Panel
- Transformation type selector (dropdown or tabs)
- Output display (formatted based on type)
- Copy button per section
- Regenerate button
- Share buttons: Twitter, LinkedIn, Copy

#### Loading State
- Animated butterfly
- "Transforming your content..." message
- Progress indicator

---

## Component Library

### Buttons
```
Primary: bg-primary, text-white, hover:bg-primary-dark
Secondary: bg-transparent, border-primary, text-primary
Ghost: bg-transparent, text-muted, hover:bg-surface
```

### Inputs
```
Default: border-border, bg-surface, focus:ring-primary
Error: border-red-500, ring-red-500
Disabled: opacity-50, cursor-not-allowed
```

### Cards
```
Background: surface
Border: border
Radius: lg
Padding: lg
Shadow: sm (hover: md)
```

### Toast Notifications
```
Success: bg-green-500, white icon
Error: bg-red-500, white icon
Info: bg-blue-500, white icon
```

---

## Animations & Interactions

### Page Transitions
- Fade in: 200ms ease-out
- Slide up: 300ms ease-out

### Micro-interactions
- Button hover: Scale 1.02, 150ms
- Button click: Scale 0.98, 100ms
- Input focus: Ring animation, 200ms

### Loading States
- Skeleton loaders for content
- Animated butterfly for transformations
- Progress bar for multi-step processes

### Feedback
- Toast notifications: Slide in from top-right
- Success: Checkmark animation
- Copy: Click animation

---

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile Adaptations
- Sidebar → Bottom nav or hamburger menu
- Two-column → Stacked
- Full nav → Collapsed

---

## Accessibility

- Color contrast: WCAG AA compliant
- Focus states: Visible focus rings
- Keyboard navigation: Full support
- Screen reader: ARIA labels
- Reduced motion: Respect prefers-reduced-motion

---

## Next Steps
1. Designer creates Figma mockups
2. Developer implements design system
3. Build out all pages
4. Add animations and interactions
