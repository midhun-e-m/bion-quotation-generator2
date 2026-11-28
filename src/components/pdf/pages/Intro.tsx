import type { Quotation } from '../../../types/quotation';
import { Col, Para, Sheet, Txt, Img } from '../ui';
import { C } from '../theme';
import hello from '../../../assets/pdf/hello.png';

// Page 2 — "Hello!" + Why choose us.
// (This page's reference text boxes report baseline = bbox bottom, so Txt uses `baseline`.)
const topOf = (yMax: number, s: number) => yMax - 1.04 * s;

export default function Intro({ q }: { q: Quotation }) {
  const t = q.intro;
  return (
    <Sheet q={q} logo="left" footer={{ x: 34, baseline: 800.6 }}>
      <Img src={hello} x={135} y={92.4} w={323.8} h={90.2} />
      <Txt x={33} baseline={238.9} s={18.8} weight={600} color={C.green} w={540}>{t.welcomeHeading}</Txt>
      <Col x={33} top={topOf(274.8, 14.1)} w={535}>
        <Para text={t.lead} s={14.1} lh={21.4} weight={400} titleWeight={600} />
      </Col>
      <Txt x={34} baseline={356} s={16.2} weight={600} color={C.green} w={400}>{t.whyHeading}</Txt>

      <Col x={39} top={topOf(379.1, 9.1)} w={235}>
        <Para text={t.whyIntro} s={9.1} lh={14} gap={10} />
        {t.whyLeft.map((b, i) => (
          <Para key={i} title={b.title} text={b.text} s={9.1} lh={14} gap={i === 0 ? 10 : 18} />
        ))}
      </Col>
      <Col x={317} top={topOf(379.1, 9.1)} w={227}>
        {t.whyRight.map((b, i) => (
          <Para key={i} title={b.title} text={b.text} s={9.1} lh={14} gap={29} />
        ))}
      </Col>

      <Col x={39} top={topOf(736, 9.1)} w={512}>
        <Para text={t.offices} s={9.1} lh={14} />
      </Col>
    </Sheet>
  );
}
