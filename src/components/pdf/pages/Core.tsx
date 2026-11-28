import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Col, Img, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';
import coreStrip from '../../../assets/pdf/core-strip.jpg';

// Page 10 — CORE certification + service & maintenance.
const S = 11;
const LH = 17;
const BW = 500;

function Bullets({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', marginBottom: i === items.length - 1 ? 0 : 4 }}>
          <Text style={{ width: 11.5, fontFamily: 'Poppins', fontSize: S, lineHeight: LH / S, color: C.greenText }}>{'\u2022'}</Text>
          <View style={{ width: 513 }}>
            <Para text={t} s={S} lh={LH} weight={BW} titleWeight={600} />
          </View>
        </View>
      ))}
    </>
  );
}

export default function Core({ q }: { q: Quotation }) {
  const c = q.core;
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={43} y={58} s={14.2} weight={600} color={C.green} w={520} rich>{c.heading}</Txt>
      <Col x={48} top={89.6 + 1.3} w={525}>
        <Bullets items={c.bullets} />
      </Col>
      <Img src={coreStrip} x={42} y={300} w={510} h={108} />
      <Txt x={43} y={414} s={14.2} weight={600} color={C.green} w={520} rich>{c.serviceHeading}</Txt>
      <Col x={48} top={445.6 + 1.3} w={525}>
        <Bullets items={c.serviceBullets} />
      </Col>
    </Sheet>
  );
}
