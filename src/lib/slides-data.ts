/**
 * slides-data.ts — Define your deck's slide list here.
 *
 * Each SlideConfig:
 *   id:    unique string key
 *   steps: how many sub-steps this slide has (for animations, default 1)
 *   label: shown in navigation tooltip
 *   dark:  true = navy background, false/undefined = light background
 */

export interface SlideConfig {
  id: string
  steps: number
  label: string
  dark?: boolean
}

// ─── Replace this array with your actual slides ─────────────────────────────
export const DECK_SLIDES: SlideConfig[] = [
  { id: 'cover',      steps: 1, label: 'Cover',      dark: true  },
  { id: 'slide-02',   steps: 2, label: 'Slide 02'               },
  { id: 'slide-03',   steps: 3, label: 'Slide 03'               },
  { id: 'conclusion', steps: 1, label: 'Conclusion',  dark: true  },
]
