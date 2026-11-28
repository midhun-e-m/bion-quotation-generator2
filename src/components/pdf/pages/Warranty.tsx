import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Col, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 15 — warranty and optional insurance.
const S = 10.1;
const LH = 15;
const BW = 500;

export default function Warranty({ q }: { q: Quotation }) {
  const w = q.warranty;
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={40} y={21.7} s={20.5} weight={600} color={C.green} w={420} rich>{w.heading.replace(/^(\S+ &)/, '^^$1^^')}</Txt>
      <Txt x={40} y={65.4} s={12.4} weight={600} color={C.green}>{w.detailsHeading}</Txt>
      <Col x={55} top={107.9 + 1.2} w={485}>
        {w.items.map((b, i) => (
          <View key={i}>
            <Text style={{ position: 'absolute', left: -9, fontFamily: 'Poppins', fontSize: S, lineHeight: LH / S, color: C.greenText }}>{'\u2022'}</Text>
            <Para text={`${b.title}${b.text}`} s={S} lh={LH} weight={BW} />
          </View>
        ))}
      </Col>
      <Txt x={40} y={388.6} s={11.5} weight={600} color={C.green} w={400}>{w.insuranceHeading}</Txt>
      <Col x={40} top={431.9 + 1.2} w={506}>
        <Para text={w.insuranceIntro} s={S} lh={LH} weight={BW} gap={5} />
        {w.insurancePoints.map((b, i) => (
          <Para key={i} text={`${i + 1}. ${b.title}${b.text}`} s={S} lh={LH} weight={BW} gap={5} />
        ))}
        <Para text={w.insuranceClosing} s={S} lh={LH} weight={BW} />
      </Col>
      <Col x={40} top={765.5 + 0.8} w={515}>
        <Para text={w.insuranceNote} s={7.1} lh={10} weight={400} color="#7C8586" />
      </Col>
    </Sheet>
  );
}
