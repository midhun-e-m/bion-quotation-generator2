import { Font } from '@react-pdf/renderer';
import p400 from '../../assets/fonts/Poppins-400.ttf?url';
import p500 from '../../assets/fonts/Poppins-500.ttf?url';
import p600 from '../../assets/fonts/Poppins-600.ttf?url';
import p700 from '../../assets/fonts/Poppins-700.ttf?url';

// Poppins (latin + devanagari subsets merged so the ₹ glyph is available).
Font.register({
  family: 'Poppins',
  fonts: [
    { src: p400, fontWeight: 400 },
    { src: p500, fontWeight: 500 },
    { src: p600, fontWeight: 600 },
    { src: p700, fontWeight: 700 },
  ],
});
Font.registerHyphenationCallback((word) => [word]);

export const C = {
  bg: '#E5E7E4',
  green: '#0B3B8C', // BION navy (name kept for the page files)
  greenText: '#0E2F6B',
  orange: '#1E9AD6', // BION light blue accent
  yellow: '#F9D900',
  gold: '#F9D900',
  white: '#FFFFFF',
  black: '#000000',
  grey: '#6B7280',
  line: '#8C8FA8',
};

export const PAGE_W = 595.28;
export const PAGE_H = 841.89;
