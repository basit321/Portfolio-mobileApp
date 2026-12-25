# Mobile App Developer Portfolio - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern developer portfolios (Linear, Vercel, Stripe) with emphasis on clean typography, generous whitespace, and subtle interactions. The design prioritizes content clarity and professional presentation over flashy effects.

## Core Design Principles
- **Content-First**: Typography and layout drive the experience
- **Minimal Motion**: Scroll-based fade-ins only, no distracting animations
- **Professional Restraint**: Clean, sophisticated presentation befitting a senior developer

## Color Palette
- **Primary**: Black (#000000) for headings and primary text
- **Secondary**: Gray (#6B7280, #9CA3AF) for supporting text
- **Background**: White (#FFFFFF) with subtle gray (#F9FAFB) section alternation
- **Accent**: Green (#10B981) for highlights, borders, and CTAs - used sparingly for emphasis
- **Contrast**: Dark sections (#111827) for visual rhythm breaking

## Typography System
**Font Stack**: Inter or Space Grotesk from Google Fonts
- **Hero Heading**: 4xl-6xl, bold (700-800), uppercase tracking-wide for "MOBILE APP DEVELOPMENT"
- **Section Headings**: 3xl-4xl, semibold (600), black
- **Subheadings**: xl-2xl, medium (500)
- **Body Text**: base-lg, regular (400), gray-700
- **Labels/Tags**: sm-base, medium (500), uppercase tracking-wide

## Layout & Spacing System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, m-8, gap-6, etc.)
- **Section Padding**: py-20 to py-32 on desktop, py-12 on mobile
- **Container**: max-w-7xl with px-6 on mobile, px-8 on desktop
- **Component Gaps**: gap-8 for grids, gap-6 for cards, gap-4 internal spacing

## Section-Specific Design

### 1. Hero/Spotlight Section (100vh)
- **Layout**: Centered content with three-column structure
- **Left Corner**: Vertical social links (GitHub, LinkedIn, Fiverr, Upwork) - icons with hover states
- **Center**: Large bold "MOBILE APP DEVELOPMENT" headline, smaller tagline below
- **Right Corner**: Floating mobile-style tag widgets (React Native, Expo, iOS, Android) with subtle borders and rounded corners
- **Background**: Clean white with subtle radial gradient from center

### 2. About Me Section
**Two-Column Layout (60/40 split)**
- **Left**: Profile image (400x400px) with green accent border (border-4 border-green-500), rounded shadow
- **Right**: 
  - Section heading "About Me"
  - 2-3 paragraph bio text (max-w-prose)
  - Statistics grid (2x2 or 2x3): Years Experience, Projects Delivered, Happy Clients, Platform statuses
  - Two-button group: "Hire Me" (primary green), "Download CV" (secondary outline)

### 3. Skills Section
- **Layout**: 2-column grid on desktop, single column mobile
- **Skill Cards**: Each skill with name, visual progress bar (green fill), percentage number
- **Progress Bars**: h-2, rounded-full, gray background with green-500 fill

### 4. Services Section
- **Layout**: 3-column grid (desktop), 1-column (mobile)
- **Service Cards**: White background, shadow-sm, p-6, rounded-lg
- **Content**: Icon at top, service title, 2-line description
- **Icons**: Use Lucide React icons, 32x32px, green color

### 5. Projects Grid (Featured)
**Custom Grid Pattern**:
- **Row 1**: Single full-width project card
- **Row 2**: Two half-width project cards side-by-side
- **Row 3**: Centered "See All Projects" button
- **Card Design**: Image (16:9 aspect), overlay gradient on hover, project title, category tag, brief description
- **Card Hover**: Slight scale (1.02), shadow increase, content slides up

### 6. Achievements Section
- **Layout**: Timeline or grid of achievement cards
- **Cards**: Icon, achievement title, date, brief description
- **Design**: Alternating left/right for timeline, or 3-column grid

### 7. Testimonials Section
**Background**: Light gray (bg-gray-50)
- **Layout**: 3-column grid (desktop), carousel on mobile
- **Testimonial Cards**: White background, p-8, rounded-lg, shadow
- **Content**: Quote text, client photo (64x64 rounded-full), client name, company, star rating
- **Quote Marks**: Large decorative quote icon in green

### 8. Contact Section
**Two-Column Layout**:
- **Left**: Contact form (Name, Email, Message fields)
- **Right**: Contact information, alternative contact methods, social links repeated
- **Form Style**: Bordered inputs (border-gray-300), focus:border-green-500, rounded
- **Submit Button**: Full-width green button with hover state

## Component Library

### Buttons
- **Primary**: bg-green-500, text-white, px-8 py-3, rounded-lg, hover:bg-green-600
- **Secondary**: border-2 border-gray-900, text-gray-900, px-8 py-3, rounded-lg, hover:bg-gray-900 hover:text-white
- **All buttons**: font-medium, transition-all duration-200

### Cards
- **Standard**: bg-white, shadow-md, rounded-xl, p-6, hover:shadow-lg transition
- **Project Cards**: overflow-hidden, relative, aspect-[16/9] image
- **Service Cards**: border border-gray-200, hover:border-green-500

### Navigation (Sticky Header)
- **Desktop**: Horizontal nav links, right-aligned CTA button
- **Mobile**: Hamburger menu, slide-in drawer
- **Style**: bg-white/90 backdrop-blur, shadow-sm, py-4

### Tags/Badges
- **Style**: Inline-flex, px-3 py-1, text-sm, rounded-full, bg-gray-100, text-gray-700

## Animations
**Scroll Animations Only** (Framer Motion):
- **Fade In Up**: Elements fade in and slide up 20px as they enter viewport
- **Stagger**: Child elements stagger by 0.1s delay
- **Timing**: duration: 0.6s, ease: "easeOut"
- **Apply To**: Section headings, project cards, testimonial cards, skill items

## Images
**Hero Section**: No large hero image - focus on typography and layout
**Project Cards**: 16:9 ratio screenshots of mobile apps (800x450px recommended)
**About Me**: Professional headshot (400x400px square)
**Testimonials**: Client photos (128x128px, cropped to 64x64 circles)

All images should be optimized WebP format with fallbacks.

## Responsive Behavior
- **Desktop (lg+)**: Full multi-column layouts as described
- **Tablet (md)**: 2-column maximum, reduced spacing
- **Mobile (base)**: Single column, stacked elements, increased touch targets (min 44px)

## Accessibility
- **Focus States**: Visible 2px green outline on all interactive elements
- **Color Contrast**: Minimum 4.5:1 for text
- **Alt Text**: Descriptive alt tags for all images
- **Semantic HTML**: Proper heading hierarchy, nav landmarks