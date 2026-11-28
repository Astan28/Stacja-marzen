export const featureIconOptions = [
  { value: 'people', label: 'Ludzie' },
  { value: 'star', label: 'Gwiazda' },
  { value: 'shield', label: 'Tarcza' },
  { value: 'leaf', label: 'Liść' },
  { value: 'gift', label: 'Prezent' },
  { value: 'pin', label: 'Pinezka' },
] as const

export type FeatureIconName = (typeof featureIconOptions)[number]['value']
