import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';
import { getRoi, ordinal } from '../../../utils/calculations';

// Page 9 — generation and ROI.
const GREEN = '#0B3B8C';
const RULE = '#5E6278';
const BW = 500;
const ROW_TOP = 402.4;
const FULL_H = 32.56;

export default function Roi({ q }: { q: Quotation }) {
  const r = q.roi;
  const roi = getRoi(q);
  // keep the table the same overall height however many years are shown
  const ROW_H = Math.min(FULL_H, (10 * FULL_H) / Math.max(roi.rows.length, 1));
  const cardBottom = ROW_TOP + roi.rows.length * ROW_H - 2;
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={41} y={28.7} s={20} weight={600} color={C.orange} w={200}>Solar Generations</Txt>
      <Txt x={225} y={28.7} s={20} weight={600} color={C.green} w={200}>and ROI</Txt>

      <Col x={39} top={79.9 + 1.2} w={484}>
        <Para text={r.introText} s={10.1} lh={15} weight={BW} />
      </Col>

      {/* per-month card */}
      <Box x={34.1} y={147.2} w={527.1} h={93.8} bg={GREEN} style={{ borderRadius: 9 }} />
      <Box x={36} y={193.3} w={523} h={40.5} bg={C.bg} />
      <Box x={297} y={193.3} w={1} h={40.5} bg={RULE} />
      <Txt x={130} y={202.2} s={13.4} weight={500} color="#464E5F">Per Month*</Txt>
      <Txt x={370} y={213.4} s={12} font="helv" color="#000">{`avg ${roi.perMonthUnits} Unit`}</Txt>

      <Txt x={35} y={244.6} s={16.5} weight={600} color={C.greenText}>{r.midHeading}</Txt>
      <Col x={39} top={277.9 + 1.2} w={505}>
        <Para text={r.midText} s={10.1} lh={15} weight={BW} />
      </Col>

      {/* ROI table */}
      <Box x={34.1} y={356.3} w={527.1} h={cardBottom - 356.3 + 7} bg={GREEN} style={{ borderRadius: 9 }} />
      <Box x={36} y={402.4} w={523} h={cardBottom - 402.4} bg={C.bg} />
      <Txt x={80} y={372.2} s={13.2} weight={600} color={C.white}>{`Your Project Total Cost : ${Math.round(roi.cost)} INR`}</Txt>
      {roi.rows.map((row, i) => {
        const top = ROW_TOP + i * ROW_H;
        const tt = ROW_TOP + i * ROW_H * 0.989;
        return (
          <View key={i}>
            {i < roi.rows.length - 1 ? <Box x={36} y={top + ROW_H - 0.5} w={523} h={1} bg={RULE} /> : null}
            <View style={{ position: 'absolute', left: 55, top: tt + 9.4, flexDirection: 'row' }}>
              <Text style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 12.8, lineHeight: 1.5, color: C.green }}>{row.year}</Text>
              <Text style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 8.6, lineHeight: 1.5, color: C.green, marginTop: 1.04 * (12.8 - 8.6) - 5.5 }}>{ordinal(row.year)}</Text>
              <Text style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 12.8, lineHeight: 1.5, color: C.green, marginLeft: row.year === 1 ? 7 : 1 }}>{'Year'}</Text>
            </View>
            <Txt x={140} y={tt + 8.6} s={12} font="helv" color="#000">{`${row.units} Units`}</Txt>
            <Txt x={360} y={tt + 8.6} s={12} font="helv" color="#000">{`${row.balance} INR`}</Txt>
          </View>
        );
      })}
      <Box x={124.6} y={ROW_TOP} w={1} h={cardBottom - ROW_TOP} bg={RULE} />
      <Box x={274.6} y={ROW_TOP} w={1} h={cardBottom - ROW_TOP} bg={RULE} />

      <Col x={39} top={cardBottom + 14 + 1.2} w={512}>
        <Para text={r.footnote} s={10.1} lh={15} weight={BW} />
      </Col>
    </Sheet>
  );
}
