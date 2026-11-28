import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Col, Img, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 12 — single line diagram + on-grid pros and cons.
const BW = 500;
const S = 12;
const LH = 18;

function Bullets({ items }: { items: { title: string; text: string }[] }) {
  return (
    <>
      {items.map((b, i) => (
        <View key={i} style={{ flexDirection: 'row' }}>
          <Text style={{ width: 11, fontFamily: 'Poppins', fontSize: S, lineHeight: LH / S, color: C.greenText }}>{'\u2022'}</Text>
          <View style={{ width: 494 }}>
            <Para title={b.title} text={b.text} s={S} lh={LH} weight={BW} titleWeight={500} />
          </View>
        </View>
      ))}
    </>
  );
}

export default function Sld({ q }: { q: Quotation }) {
  const s = q.sld;
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={40} y={49.7} s={20} weight={600} color={C.green} w={540} rich>{s.heading}</Txt>
      <Img src={q.images.singleLine} x={39.8} y={144.2} w={497.6} h={157.4} />
      <Txt x={40} y={322.6} s={16} weight={600} color={C.green} w={540} rich>{s.mainHeading}</Txt>

      <Col x={40} top={363.4 + 1.2} w={540}>
        <Para text={s.advantagesHeading} s={S} lh={LH} weight={600} gap={LH} />
      </Col>
      <Col x={47} top={399.4 + 1.2} w={520}>
        <Bullets items={s.advantages} />
      </Col>
      <Col x={40} top={561.4 + 1.2} w={540}>
        <Para text={s.disadvantagesHeading} s={S} lh={LH} weight={600} gap={LH} />
      </Col>
      <Col x={47} top={597.4 + 1.2} w={520}>
        <Bullets items={s.disadvantages} />
      </Col>
    </Sheet>
  );
}
