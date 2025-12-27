# FLUWO

A high-ticket, industry-grade website for FLUWO — a done-for-you operations company that builds complete online course businesses for coaches.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** (Server Components by default)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** components
- **Framer Motion** (sparingly, purposefully)
- **Lenis** (smooth scrolling)

## Features

- Minimal, spacious design
- Dark mode by default (light mode support)
- Smooth scrolling throughout
- Global loading animation on first load
- Mobile-first, fully responsive
- Optimized font loading (no CLS)
- Server Components with Streaming + Suspense

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── apply/          # Application page
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Homepage
│   └── globals.css     # Global styles
├── components/
│   ├── sections/       # Page sections
│   ├── ui/             # shadcn/ui components
│   ├── apply-form.tsx  # Application form
│   ├── footer.tsx      # Footer component
│   ├── global-loading.tsx
│   ├── navigation.tsx  # Navigation component
│   └── smooth-scroll.tsx
└── lib/
    └── utils.ts        # Utility functions
```

## Design Principles

- **Minimal**: No illustrations, no stock photos
- **Spacious**: Generous whitespace and typographic hierarchy
- **Calm**: Controlled, selective, expensive feel
- **Motion**: Expressive but rare, only opacity + small translate (≤8px)
- **No AI-slop**: Clear, simple language, no marketing fluff

## Build

```bash
npm run build
```

## License

Private project for FLUWO.

