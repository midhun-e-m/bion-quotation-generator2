import { Page } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Clip, Box, Col, Img, Para, Txt } from '../ui';
import { C } from '../theme';
import iconQuality from '../../../assets/pdf/icon-quality.png';
import iconRelax from '../../../assets/pdf/icon-relax.png';
import badgeGoogle from '../../../assets/pdf/badge-google.png';
import badgeApple from '../../../assets/pdf/badge-apple.png';

// Page 16 — services (left) and quality control (right, on the green panel).
const GREEN = '#0B3B8C';
const WHITE = '#F1F0F1';

export default function Services({ q }: { q: Quotation }) {
  const s = q.services;
  const gaps = [9.6, 13, 14, 0];
  return (
    <Page size="A4" style={{ backgroundColor: GREEN }}>
      <Clip>
      <Box x={0} y={0} w={307} h={841.5} bg={C.bg} />

      <Txt x={30} y={57.7} s={13.6} weight={500} color="#464E5F">{s.title}</Txt>
      <Box x={30} y={86.8} w={80} h={14} bg={GREEN} r={4} />
      <Txt x={30} y={89.2} s={6.4} weight={600} color={C.white} w={80} align="center" ls={0.2}>{s.pill}</Txt>

      <Col x={27} top={120.6 + 1.0} w={259.5}>
        {s.leftParagraphs.map((t, i) => (
          <Para key={i} text={t} s={8.05} lh={12} weight={400} titleWeight={700} gap={gaps[i] ?? 12} />
        ))}
      </Col>

      <Img src={iconQuality} x={328} y={45} w={36} h={35} />
      <Txt x={367} y={49.1} s={12.1} weight={600} color={C.white} w={220}>{s.qcHeading}</Txt>
      <Col x={329} top={90.2 + 1.0} w={242}>
        <Para text={s.qcIntro} s={8} lh={12} weight={400} color={WHITE} gap={8} />
        {s.qcBlocks.map((b, i) => (
          <Para key={i} title={b.title} text={b.text} s={8} lh={12} weight={400} titleWeight={700} color={WHITE} gap={i === s.qcBlocks.length - 1 ? 0 : 4} />
        ))}
      </Col>

      <Img src={iconRelax} x={328} y={541} w={29} h={28.8} />
      <Txt x={365} y={553.3} s={11.1} weight={600} color={C.white} w={220}>{s.relaxHeading}</Txt>
      <Col x={329} top={585.2 + 1.0} w={242}>
        <Para text={s.relaxText} s={8} lh={12} weight={400} color={WHITE} />
      </Col>

      <Txt x={307} y={762.8} s={8.5} weight={500} color={C.white} w={288.3} align="center">{s.availableOn}</Txt>
      <Img src={badgeGoogle} x={339.8} y={787} w={119.6} h={27.8} />
      <Img src={badgeApple} x={474} y={786.7} w={89.5} h={27.9} />
      </Clip>
    </Page>
  );
}
