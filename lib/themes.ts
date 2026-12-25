// Keep the original next-themes storage values for existing visitors.
export const palettes = [
  { name: 'original', light: 'light', dark: 'dark' },
  { name: 'binance', light: 'binance-light', dark: 'binance' },
  { name: 'okx', light: 'okx-light', dark: 'okx' },
  { name: 'coinbase', light: 'coinbase-light', dark: 'coinbase' },
] as const

export const themeIds = palettes.flatMap(({ light, dark }) => [light, dark])

export function resolveAppearance(id: string | undefined) {
  const palette = palettes.find(({ light, dark }) => id === light || id === dark) ?? palettes[0]
  const mode = id === palette.light ? 'light' : 'dark'
  return { palette, mode } as const
}
