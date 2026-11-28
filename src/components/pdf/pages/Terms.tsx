import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Col, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 14 — terms & conditions.
const S = 10.1;
const LH = 15;
const BW = 500;

function Bullets({ items }: { items: { title: string; text: string }[] }) {
  return (
    <>
      {items.map((b, i) => (
        <View key={i} style={{ flexDirection: 'row' }}>
          <Text style={{ position: 'absolute', left: -9, fontFamily: 'Poppins', fontSize: S, lineHeight: LH / S, color: C.greenText }}>{'\u2022'}</Text>
          <View style={{ width: 484 }}>
            <Para title={b.title} text={b.text} s={S} lh={LH} weight={BW} titleWeight={700} />
          </View>
        </View>
      ))}
    </>
  );
}

export default function Terms({ q }: { q: Quotation }) {
  const t = q.terms;
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={40} y={39.7} s={20} weight={600} color={C.green} w={400} rich>{t.heading.replace(/^(\S+ &)/, '^^$1^^')}</Txt>
      <Col x={40} top={108.9 + 1.2} w={520}>
        <Para text={t.intro} s={S} lh={LH} weight={BW} gap={LH} />
        <Para text={t.scopeHeading} s={9.9} lh={LH} weight={700} />
      </Col>
      <Col x={55} top={153.9 + 1.2} w={500}>
        <Bullets items={t.scope} />
      </Col>
      <Col x={40} top={558.9 + 1.2} w={520}>
        <Para text={t.supplyHeading} s={9.9} lh={LH} weight={700} gap={LH} />
      </Col>
      <Col x={55} top={588.9 + 1.2} w={500}>
        <Bullets items={t.supply} />
      </Col>
    </Sheet>
  );
}
