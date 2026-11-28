import { Fragment, type ReactNode } from 'react';
import { Image, Page, Text, View } from '@react-pdf/renderer';
import { C } from './theme';
import type { Quotation } from '../../types/quotation';

/* ---------- inline markup:  **bold**  ^^orange^^ ---------- */
interface Seg {
  t: string;
  bold?: boolean;
  accent?: boolean;
}
export function parseRich(s: string): Seg[] {
  const out: Seg[] = [];
  const re = /(\*\*[^*]+\*\*|\^\^[^^]+\^\^)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: s.slice(last, m.index) });
    const raw = m[0];
    out.push(raw.startsWith('**') ? { t: raw.slice(2, -2), bold: true } : { t: raw.slice(2, -2), accent: true });
    last = m.index + raw.length;
  }
  if (last < s.length) out.push({ t: s.slice(last) });
  return out;
}

/** Renders text with **bold** and ^^orange^^ segments as nested <Text>. */
export function Rich({ text, bold = 600, accent = C.orange }: { text: string; bold?: number; accent?: string }) {
  return (
    <>
      {parseRich(text ?? '').map((s, i) =>
        s.bold ? (
          <Text key={i} style={{ fontWeight: bold }}>
            {s.t}
          </Text>
        ) : s.accent ? (
          <Text key={i} style={{ fontWeight: 600, color: accent }}>
            {s.t}
          </Text>
        ) : (
          <Fragment key={i}>{s.t}</Fragment>
        ),
      )}
    </>
  );
}

/* ---------- absolutely positioned text ---------- */
// Calibrated against the reference PDF:
//  - Poppins:   top = bboxTop + 0.12*size      (baseline = top + 1.04*size)
//  - Helvetica: top = bboxTop - 0.19*size      (baseline = top + 0.903*size)
// `y` is the line's top as reported by pdftotext; `baseline` can be given instead.
export interface TxtProps {
  x: number;
  y?: number;
  baseline?: number;
  w?: number;
  s: number;
  lh?: number; // line pitch in pt
  weight?: number;
  color?: string;
  font?: 'poppins' | 'helv' | 'helvb';
  align?: 'left' | 'center' | 'right';
  ls?: number;
  upper?: boolean;
  rich?: boolean;
  richBold?: number;
  children?: ReactNode;
}
export function Txt({ x, y, baseline, w, s, lh, weight = 400, color = C.greenText, font = 'poppins', align, ls, upper, rich, richBold, children }: TxtProps) {
  const helv = font !== 'poppins';
  const top = baseline !== undefined ? baseline - (helv ? 0.903 : 1.04) * s : helv ? (y ?? 0) - 0.19 * s : (y ?? 0) + 0.12 * s;
  const content = typeof children === 'string' ? (upper ? children.toUpperCase() : children) : children;
  return (
    <Text
      style={{
        position: 'absolute',
        left: x,
        top,
        width: w,
        fontFamily: font === 'poppins' ? 'Poppins' : font === 'helvb' ? 'Helvetica-Bold' : 'Helvetica',
        fontSize: s,
        lineHeight: lh ? lh / s : 1.5,
        fontWeight: font === 'poppins' ? weight : undefined,
        color,
        textAlign: align,
        letterSpacing: ls,
      }}
    >
      {rich && typeof content === 'string' ? <Rich text={content} bold={richBold} /> : content}
    </Text>
  );
}

export function Box({ x, y, w, h, bg, border, bw = 1, r, children, style }: { x: number; y: number; w: number; h: number; bg?: string; border?: string; bw?: number; r?: number; children?: ReactNode; style?: object }) {
  return (
    <View
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        backgroundColor: bg,
        borderColor: border,
        borderWidth: border ? bw : undefined,
        borderRadius: r,
        ...style,
      }}
    >
      {children}
    </View>
  );
}

export function Img({ src, x, y, w, h, style }: { src: string; x: number; y: number; w: number; h?: number; style?: object }) {
  return <Image src={src} style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }} />;
}

/** Fixed A4-sized clipping box: whatever a long edit pushes past the page edge is cut off instead of spilling onto an extra page. */
export function Clip({ children }: { children: ReactNode }) {
  return <View style={{ position: 'absolute', left: 0, top: 0, width: 595.28, height: 841.5, overflow: 'hidden' }}>{children}</View>;
}

/* ---------- page shell ---------- */
// Header logo box (kept at the same spot as the reference's logo).
export const LOGO = { right: 568, top: 27, h: 40, aspect: 1000 / 513 };

export function Sheet({
  q,
  bg = C.bg,
  logo = true,
  footer,
  children,
}: {
  q: Quotation;
  bg?: string;
  logo?: boolean | 'left';
  footer?: { x: number; baseline: number } | false;
  children: ReactNode;
}) {
  const lw = LOGO.h * LOGO.aspect;
  return (
    <Page size="A4" style={{ backgroundColor: bg }}>
      <Clip>
      {children}
      {logo && (
        <Img
          src={q.images.logo}
          x={logo === 'left' ? 24 : LOGO.right - lw}
          y={LOGO.top}
          w={lw}
          h={LOGO.h}
        />
      )}
      {footer !== false && (
        <Txt x={(footer ?? { x: 40 }).x} baseline={(footer ?? { baseline: 823 }).baseline} s={9.7} weight={600} color="#929292" ls={0.05}>
          {q.company.footerText}
        </Txt>
      )}
      </Clip>
    </Page>
  );
}

export const money = (n: number) => `${Math.round(n * 100) / 100}`;

/* ---------- flowing text column (absolute container, stacked paragraphs) ---------- */
export function Col({ x, top, w, children }: { x: number; top: number; w: number; children: ReactNode }) {
  return <View style={{ position: 'absolute', left: x, top, width: w }}>{children}</View>;
}

/** Paragraph with an optional bold lead-in title. */
export function Para({
  title,
  text,
  s,
  lh,
  gap = 0,
  color = C.greenText,
  weight = 400,
  titleWeight = 600,
  align,
  ls,
  upper,
}: {
  title?: string;
  text: string;
  s: number;
  lh: number;
  gap?: number;
  color?: string;
  weight?: number;
  titleWeight?: number;
  align?: 'left' | 'center' | 'right' | 'justify';
  ls?: number;
  upper?: boolean;
}) {
  const body = upper ? text.toUpperCase() : text;
  return (
    <Text style={{ fontFamily: 'Poppins', fontSize: s, lineHeight: lh / s, fontWeight: weight, color, marginBottom: gap, textAlign: align, letterSpacing: ls }}>
      {title ? <Text style={{ fontWeight: titleWeight }}>{`${title} `}</Text> : null}
      <Rich text={body} bold={titleWeight} />
    </Text>
  );
}
