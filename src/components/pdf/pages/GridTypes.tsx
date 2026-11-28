import type { Quotation } from '../../../types/quotation';
import { Col, Img, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 11 — on-grid / off-grid / hybrid (this page's background is a slightly different grey).
const BG = '#E8E8E8';
const BW = 500;

export default function GridTypes({ q }: { q: Quotation }) {
  const g = q.gridTypes;
  return (
    <Sheet q={q} bg={BG} footer={{ x: 52, baseline: 818.9 }}>
      <Txt x={51} y={32.1} s={18.6} weight={600} color={C.orange} w={400}>{g.heading1}</Txt>
      <Txt x={51} y={59.1} s={18.6} weight={600} color={C.green} w={400}>{g.heading2}</Txt>
      <Col x={50} top={118.9 + 1.2} w={526}>
        {g.blocks.map((b, i) => (
          <Para key={i} title={b.title} text={`\n${b.text}`} s={10} lh={15} weight={BW} titleWeight={600} gap={15} />
        ))}
      </Col>
      <Img src={q.images.onOffGrid} x={118.7} y={423.3} w={355} h={355} />
    </Sheet>
  );
}
