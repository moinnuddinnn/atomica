import type { ElementCategory } from '../../types/atomic'

export const FAMILY_PALETTE: Record<
  ElementCategory,
  { label: string; color: string }
> = {
  'alkali-metal': {
    label: 'Alkali metals',
    color: '#fb7185',
  },
  'alkaline-earth-metal': {
    label: 'Alkaline earth metals',
    color: '#fb923c',
  },
  'transition-metal': {
    label: 'Transition metals',
    color: '#facc15',
  },
  'post-transition-metal': {
    label: 'Post-transition metals',
    color: '#84cc16',
  },
  metalloid: {
    label: 'Metalloids',
    color: '#2dd4bf',
  },
  nonmetal: {
    label: 'Nonmetals',
    color: '#38bdf8',
  },
  halogen: {
    label: 'Halogens',
    color: '#818cf8',
  },
  'noble-gas': {
    label: 'Noble gases',
    color: '#c084fc',
  },
  lanthanide: {
    label: 'Lanthanides',
    color: '#f472b6',
  },
  actinide: {
    label: 'Actinides',
    color: '#e879f9',
  },
  unknown: {
    label: 'Uncertain classification',
    color: '#94a3b8',
  },
}
