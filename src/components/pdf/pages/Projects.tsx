import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Img, Para, Sheet, Txt } from '../ui';

// Page 3 — 25 years + completed projects.
const BIG = 31.8;
const SLOT_X = [57, 227, 378];
// Top of each capacity line in the reference, column-major (4 per column).
const SLOT_Y = [
  [497.9, 573.6, 648.6, 705.6],
  [498.6, 573.6, 647.6, 701.6],
  [498.6, 567.6, 636.6, 711.6],
];

export default function Projects({ q }: { q: Quotation }) {
  const a = q.achievements;
  const [big, ...restParts] = a.completedBig.split(' ');
  const rest = restParts.join(' ');
  const [num, kw] = big.split('+');
  return (
    <Sheet q={q} footer={{ x: 40, baseline: 823 }}>
      <Img src={q.images.logo} x={168} y={104} w={259} h={133} />

      {/* tagline strip */}
      {a.tagline.slice(0, 3).map((t, i) => {
        const [x0, x1] = [[36, 163], [166, 347], [350, 560]][i];
        return (
          <Txt key={i} x={x0} y={252} s={8.2} weight={600} color="#404042" ls={0.5} w={x1 - x0} align="center">
            {t.toUpperCase()}
          </Txt>
        );
      })}
      <Box x={164.4} y={248} w={1} h={19} bg="#404042" />
      <Box x={348} y={248} w={1} h={19} bg="#404042" />

      <Col x={43.3} top={289.3 + 2.9 + 0.12 * 11} w={508}>
        <Para text={a.paragraph} s={11.06} lh={16} align="center" ls={0.4} upper color="#000000" />
      </Col>

      <Txt x={0} y={375.4} s={20} weight={600} color="#0B3B8C" align="center" w={595.28}>
        {a.completedHeading.toUpperCase()}
      </Txt>
      {/* "16000⁺KW AND CONTINUING..." — mixed sizes, baseline aligned */}
      <View style={{ position: 'absolute', left: 0, top: 443.6 - 1.04 * BIG, width: 595.28, flexDirection: 'row', justifyContent: 'center' }}>
        <Text style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: BIG, color: '#0B3B8C', lineHeight: 1.5 }}>{num}</Text>
        {kw !== undefined ? (
          <Text style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 15, color: '#0B3B8C', lineHeight: 1.5, marginTop: 1.04 * (BIG - 15) - 11 }}>+</Text>
        ) : null}
        <Text style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: BIG, color: '#0B3B8C', lineHeight: 1.5 }}>{kw ?? ''}</Text>
        {rest ? (
          <Text style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: 23.9, color: '#0B3B8C', lineHeight: 1.5, marginTop: 1.04 * (BIG - 23.9), marginLeft: 8 }}>{rest.toUpperCase()}</Text>
        ) : null}
      </View>

      {a.projects.map((p, i) => {
        const col = Math.floor(i / 4);
        const row = i % 4;
        const x = SLOT_X[col] ?? SLOT_X[2];
        const y = ((SLOT_Y[col] ?? SLOT_Y[2])[row] ?? 700) + 1.2;
        return (
          <View key={i}>
            <Txt x={x} y={y} s={13} weight={600} color="#1B2A4A">{p.capacity}</Txt>
            <Col x={x} top={y + 25 + 0.12 * 9.2} w={[160, 150, 190][Math.min(col, 2)]}>
              <Para text={p.name} s={9.2} lh={14} weight={500} color="#1B2A4A" />
            </Col>
          </View>
        );
      })}
    </Sheet>
  );
}
