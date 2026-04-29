# Presentation Template

> Reusable Vite + React + Tailwind presentation template for creating interactive slides with Framer Motion animations.

## Quick Start

```bash
# 1. Clone or copy this template
cp -r presentation-template my-new-presentation
cd my-new-presentation

# 2. Install dependencies
pnpm install

# 3. Start dev server
pnpm dev
# → http://localhost:5177
```

---

## Creating Your Deck

### Step 1 — Define your slides

Edit `src/lib/slides-data.ts`:

```ts
export const DECK_SLIDES: SlideConfig[] = [
  { id: 'cover',    steps: 1, label: 'Cover',    dark: true },
  { id: 'topic-1',  steps: 3, label: 'Topic 1'              },
  { id: 'topic-2',  steps: 2, label: 'Topic 2'              },
  { id: 'close',    steps: 1, label: 'Close',    dark: true },
]
```

- `steps` — how many sub-steps the slide has (for staggered reveals). Press `→` or click to advance steps.
- `dark: true` — navy background with white elements; default is light.

### Step 2 — Create slide components

Each slide is a React component receiving `{ step: number }`.

```tsx
// src/slides/02-Topic1.tsx
interface Props { step: number }

export default function Topic1({ step }: Props) {
  return (
    <div className="slide-root">
      <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col gap-6">
        <h2 className="text-4xl font-extrabold">Your Topic</h2>
        {step >= 1 && <div>First reveal...</div>}
        {step >= 2 && <div>Second reveal...</div>}
      </div>
    </div>
  )
}
```

### Step 3 — Register slides in App.tsx

```tsx
import Topic1 from './slides/02-Topic1'

const SLIDES: SlideFC[] = [
  Cover,
  Topic1,   // ← add here
  ...
]
```

---

## Available Components

### Layout
| Component | Description |
|---|---|
| `<Logo variant="color\|white" height={32} />` | Optional custom logo (replace in /public/) |
| `<ProgressBar slideIndex={n} totalSlides={n} />` | Top progress bar |
| `<Navigation slides={...} slideIndex={n} ... dark />` | Right-side dot navigation |
| `<LoadingScreen onComplete={fn} deckName="..." />` | Intro animation |
| `<SmallScreenBlocker />` | Auto-blocks screens < 1100px |

### UI Primitives
| Component | Props |
|---|---|
| `<GradientText variant="teal|coral|navy|white">` | Gradient text spans |
| `<SectionTag section="..." number="..." dark />` | Section label chip |
| `<Badge variant="teal|coral|yellow|navy|gray|white" size="sm|md|lg">` | Status pills |
| `<KPICard value="..." label="..." color="..." />` | Metric display |
| `<TechBadge name="React|TypeScript|..." />` | Pre-colored tech badge |

### Product Mockups (JSX — no screenshots needed)
| Component | Shows |
|---|---|
| `<WorkspaceMockup />` | Generic workspace interface with dashboard + drawer |
| `<PortalMockup />` | Portal/listings view with search, filters, and item cards |
| `<DataAnalysisMockup score={87} label="..." compact />` | Data analysis/insight panel |
| `<DashboardMockup compact />` | Generic analytics dashboard |
| `<PipelineMockup compact />` | Generic kanban/process board |

### Background
```tsx
import LightAurora from './components/background/LightAurora'
import DarkAurora from './components/background/DarkAurora'
import GridBackground from './components/background/GridBackground'

// Light slide
<LightAurora />
<GridBackground />

// Dark slide
<DarkAurora />
<GridBackground dark />
```

---

## Design System

### Brand Colors (Tailwind classes)
```
text-brand-teal    / bg-brand-teal    → #00B8B3
text-brand-coral   / bg-brand-coral   → #FE595A
text-brand-yellow  / bg-brand-yellow  → #FEC849
text-brand-navy    / bg-brand-navy    → #001027
text-brand-neutral                    → #6B7280
```

### Card Classes
```
.card          → white + border
.card-elevated → white + border + shadow
.card-teal     → teal tint surface
.card-dark     → navy glass surface (for dark slides)
```

### Slide Root
```tsx
// Light slide
<div className="slide-root"> ... </div>

// Dark slide (add slide-dark for color overrides)
<div className="slide-root slide-dark"> ... </div>
```

---

## Keyboard Navigation

| Key | Action |
|---|---|
| `→` / `Space` / `↓` | Next step / slide |
| `←` / `↑` | Previous step / slide |
| `Escape` | Previous step / slide |
| `F` | Toggle fullscreen |
| Click right 75% | Next |
| Click left 25% | Previous |

---

## Export to PDF

```bash
pnpm export:pdf
```

Outputs `exports/deck.pdf` at 1280×720px (16:9).

---

## Project Structure

```
src/
├── App.tsx              ← Main app + slide registration
├── main.tsx
├── index.css            ← Design system + Tailwind
├── components/
│   ├── background/      ← LightAurora, DarkAurora, GridBackground
│   ├── layout/          ← Logo, ProgressBar, Navigation, LoadingScreen, SmallScreenBlocker
│   ├── mockups/         ← Mockup components
│   └── ui/              ← Badge, Card, GradientText, SectionTag, KPICard, TechBadge
├── hooks/
│   └── usePresentation.ts  ← Keyboard + step management
├── lib/
│   ├── animations.ts    ← Framer Motion variants
│   └── slides-data.ts   ← YOUR DECK CONFIGURATION
└── slides/
    ├── 01-Cover.tsx     ← Replace with your slides
    ├── 02-Slide.tsx
    └── ...
public/
└── logo.png             ← Your custom logo (optional)
```

---

## Tips

- Keep slides at `max-w-5xl` or `max-w-6xl` with `px-4` padding
- Use `gap-5` or `gap-6` between major sections
- Reveal content per-step with `{step >= 1 && <YourComponent />}` + AnimatePresence
- For dark slides: wrap content in `<DarkAurora />` + `<GridBackground dark />` and use white/transparent colors
- All mockups are purely JSX — they work without real screenshots
- Add your custom `logo.png` to the `public/` folder (optional)
