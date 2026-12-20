export type Theme = 'showroom' | 'midnight' | 'volt'

const themes = {
  showroom: {
    '--color-bg-primary': '#F4F6F9',
    '--color-bg-secondary': '#FFFFFF',
    '--color-accent-primary': '#0F766E',
    '--color-accent-secondary': '#059669',
    '--color-accent-highlight': '#EA580C',
    '--color-text-primary': '#111827',
    '--color-text-secondary': '#4B5563',
    '--color-border': '#E2E8F0',
  },
  midnight: {
    '--color-bg-primary': '#0F172A',
    '--color-bg-secondary': '#1E293B',
    '--color-accent-primary': '#38BDF8',
    '--color-accent-secondary': '#22D3EE',
    '--color-accent-highlight': '#FBBF24',
    '--color-text-primary': '#F0F9FF',
    '--color-text-secondary': '#94A3B8',
    '--color-border': '#334155',
  },
  volt: {
    '--color-bg-primary': '#1E1B4B',
    '--color-bg-secondary': '#2D2A6E',
    '--color-accent-primary': '#818CF8',
    '--color-accent-secondary': '#A5B4FC',
    '--color-accent-highlight': '#F97316',
    '--color-text-primary': '#F5F3FF',
    '--color-text-secondary': '#C7D2FE',
    '--color-border': '#4338CA',
  },
} as const

export type ThemeVars = (typeof themes)[Theme]

export function getThemeVars(theme?: string): ThemeVars {
  if (theme === 'midnight') return themes.midnight
  if (theme === 'volt') return themes.volt
  return themes.showroom
}
