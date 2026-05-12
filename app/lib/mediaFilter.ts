export const mediaFilterClasses = {
  none: '',
  soft: 'brightness-[0.96] saturate-[0.88] contrast-[0.96]',
  warm: 'sepia-[0.16] saturate-[1.05] contrast-[0.98] brightness-[0.98]',
  rich: 'saturate-[1.12] contrast-[1.08] brightness-[0.82]',
  mono: 'grayscale-[1] contrast-[1.02] brightness-[0.96]',
} as const

export type MediaFilterValue = keyof typeof mediaFilterClasses

export function resolveMediaFilterClass(filter?: string | null) {
  return mediaFilterClasses[(filter || 'none') as MediaFilterValue] || mediaFilterClasses.none
}