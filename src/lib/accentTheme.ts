import { PillarId } from '../types/worldview';

export interface PillarAccentTokens {
  text: string;
  bgSolid: string;
  bgSoft: string;
  border: string;
  borderSoft: string;
  fillSvg: string;
  strokeSvg: string;
  barPositive: string;
  barNegative: string;
  ring: string;
  hexLight: string;
  hexDark: string;
}

export const PILLAR_ACCENTS: Record<PillarId, PillarAccentTokens> = {
  philosophy: {
    text: 'text-bronze dark:text-bronze-light',
    bgSolid:
      'bg-bronze text-ivory hover:bg-[#745732] dark:bg-bronze-light dark:text-charcoal dark:hover:bg-[#d3ae7d]',
    bgSoft: 'bg-bronze/[0.08] dark:bg-bronze-light/[0.12]',
    border: 'border-bronze dark:border-bronze-light',
    borderSoft: 'border-bronze/35 dark:border-bronze-light/35',
    fillSvg: 'fill-bronze/20 dark:fill-bronze-light/20',
    strokeSvg: 'stroke-bronze dark:stroke-bronze-light',
    barPositive: 'bg-bronze dark:bg-bronze-light',
    barNegative: 'bg-slateaccent dark:bg-slateaccent-light',
    ring: 'focus-visible:ring-bronze dark:focus-visible:ring-bronze-light',
    hexLight: '#8C6A3E',
    hexDark: '#C49B66',
  },
  politics: {
    text: 'text-slateaccent dark:text-slateaccent-light',
    bgSolid:
      'bg-slateaccent text-ivory hover:bg-[#233745] dark:bg-slateaccent-light dark:text-charcoal dark:hover:bg-[#93b2c6]',
    bgSoft: 'bg-slateaccent/[0.08] dark:bg-slateaccent-light/[0.12]',
    border: 'border-slateaccent dark:border-slateaccent-light',
    borderSoft: 'border-slateaccent/35 dark:border-slateaccent-light/35',
    fillSvg: 'fill-slateaccent/20 dark:fill-slateaccent-light/20',
    strokeSvg: 'stroke-slateaccent dark:stroke-slateaccent-light',
    barPositive: 'bg-slateaccent dark:bg-slateaccent-light',
    barNegative: 'bg-bronze dark:bg-bronze-light',
    ring: 'focus-visible:ring-slateaccent dark:focus-visible:ring-slateaccent-light',
    hexLight: '#2F4858',
    hexDark: '#7FA1B8',
  },
  religion: {
    text: 'text-burgundy dark:text-burgundy-light',
    bgSolid:
      'bg-burgundy text-ivory hover:bg-[#58242a] dark:bg-burgundy-light dark:text-charcoal dark:hover:bg-[#d3939a]',
    bgSoft: 'bg-burgundy/[0.08] dark:bg-burgundy-light/[0.12]',
    border: 'border-burgundy dark:border-burgundy-light',
    borderSoft: 'border-burgundy/35 dark:border-burgundy-light/35',
    fillSvg: 'fill-burgundy/20 dark:fill-burgundy-light/20',
    strokeSvg: 'stroke-burgundy dark:stroke-burgundy-light',
    barPositive: 'bg-burgundy dark:bg-burgundy-light',
    barNegative: 'bg-bronze dark:bg-bronze-light',
    ring: 'focus-visible:ring-burgundy dark:focus-visible:ring-burgundy-light',
    hexLight: '#6E2E35',
    hexDark: '#C47D84',
  },
  art: {
    text: 'text-sage dark:text-sage-light',
    bgSolid:
      'bg-sage text-ivory hover:bg-[#233b31] dark:bg-sage-light dark:text-charcoal dark:hover:bg-[#91b6a6]',
    bgSoft: 'bg-sage/[0.08] dark:bg-sage-light/[0.12]',
    border: 'border-sage dark:border-sage-light',
    borderSoft: 'border-sage/35 dark:border-sage-light/35',
    fillSvg: 'fill-sage/20 dark:fill-sage-light/20',
    strokeSvg: 'stroke-sage dark:stroke-sage-light',
    barPositive: 'bg-sage dark:bg-sage-light',
    barNegative: 'bg-bronze dark:bg-bronze-light',
    ring: 'focus-visible:ring-sage dark:focus-visible:ring-sage-light',
    hexLight: '#2D4A3E',
    hexDark: '#7DA392',
  },
};
