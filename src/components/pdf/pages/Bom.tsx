import { View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Img, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 6 — Bill of Materials. The table always shows at least 26 rows.
const GREY = '#808080';
const RULE = '#A1A5B7';
const ROW_H = 20;
const MIN_ROWS = 26;
const TOP = 96.5; // top rule
const HEADER_BOTTOM = 117.6;

export default function Bom({ q }: { q: Quotation }) {
  const items = q.bom.items;
  const rows = Math.max(MIN_ROWS, items.length);
  const bottom = HEADER_BOTTOM + rows * ROW_H;
  const paras = q.bom.planetText.split(/\n\s*\n/);
  return (
    <Sheet q={q} footer={false}>
      <Txt x={26} baseline={51.2} s={24} weight={600} color={C.orange}>Bill</Txt>
      <Txt x={67.5} baseline={51.2} s={24} weight={600} color={C.green}>of Materials</Txt>
      <Txt x={26} baseline={92.7} s={10} color="#464E5F">Basic Item List*</Txt>

      {/* table frame */}
      <Box x={26} y={TOP} w={546} h={bottom - TOP} />
      <Box x={26} y={TOP} w={2.1} h={bottom - TOP} bg="#0B3B8C" />
      <Box x={570} y={TOP} w={2} h={bottom - TOP} bg="#0B3B8C" />
      <Box x={28} y={TOP} w={542} h={1} bg={RULE} />
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <Box key={i} x={28} y={HEADER_BOTTOM + i * ROW_H - 0.5} w={542} h={1} bg={RULE} />
      ))}
      <Box x={447.6} y={TOP} w={1} h={bottom - TOP} bg={RULE} />
      <Txt x={36} baseline={111.2} s={12.1} weight={600} color={C.green}>Item name</Txt>
      <Txt x={485} baseline={111.2} s={12.1} weight={600} color={C.green}>Quantity</Txt>

      {items.map((it, i) => (
        <View key={i}>
          <Txt x={50} y={123.4 + i * ROW_H} s={12} font="helv" color={GREY} w={390}>{it.name}</Txt>
          <Txt x={460} y={123.4 + i * ROW_H} s={12} font="helv" color={GREY} w={100}>{it.qty}</Txt>
        </View>
      ))}

      <Txt x={28} baseline={654.4} s={6.7} color={C.greenText} w={545}>{q.bom.note}</Txt>

      {/* save the planet card */}
      <Box x={27.2} y={675.2} w={543.8} h={152.9} bg="#0B3B8C" r={16} />
      <Col x={50} top={691.7} w={368}>
        {paras.map((t, i) => (
          <Para key={i} text={t.replace(/\n/g, ' ')} s={7} lh={10} gap={i === paras.length - 1 ? 0 : 10} color="#F1F0F1" weight={400} />
        ))}
      </Col>
      <Img src={q.images.planet} x={452} y={705} w={80} h={81} />
      <Txt x={444.4} baseline={790.9} s={10.7} weight={500} color="#F1F0F1" w={100}>SAVE THE PLANET</Txt>
    </Sheet>
  );
}
