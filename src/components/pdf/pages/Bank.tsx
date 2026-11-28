import { View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Img, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 8 — payment & bank details.
const GREEN = '#0B3B8C';
const RULE = '#A1A5B7';
const BW = 500;

export default function Bank({ q }: { q: Quotation }) {
  const b = q.bank;
  const rows: [string, string, number][] = [
    ['Account Name', b.accountName, 286],
    ['Bank Name', b.bankName, 318],
    ['Branch', b.branch, 350],
    ['Account Number', b.accountNumber, 382],
    ['IFSC Code', b.ifsc, 418],
  ];
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={40} y={43.7} s={20} weight={600} color={C.orange} w={120}>Payment &</Txt>
      <Txt x={157} y={43.7} s={20} weight={600} color={C.green} w={300}>Bank Details</Txt>

      <Col x={40} top={107.9 + 1.2} w={500}>
        <Para text={b.intro[0] ?? ''} s={10.1} lh={15} weight={BW} gap={15} />
        <Para text={b.intro[1] ?? ''} s={10.1} lh={15} weight={BW} />
      </Col>

      {/* bank details card */}
      <Box x={37} y={250.1} w={526} h={205.7} bg={GREEN} style={{ borderRadius: 9 }} />
      <Box x={38.9} y={284.2} w={522.2} h={164.6} bg={C.bg} />
      {[314.4, 346.6, 378.5, 410.4].map((y, i) => (
        <Box key={i} x={38.9} y={y} w={522.2} h={1} bg={RULE} />
      ))}
      <Box x={270} y={284.2} w={1} h={164.6} bg={RULE} />
      <Txt x={67} y={254} s={14.2} weight={500} color={C.white}>Bank Details</Txt>
      {rows.map(([l, v, y], i) => (
  <View key={i}>
    <Txt
      x={65}
      y={y}
      s={13}
      weight={500}
      color="#000"
      w={195}
    >
      {l}
    </Txt>

    <Txt
      x={290}
      y={y}
      s={12}
      weight={500}
      color="#000"
      w={255}
    >
      {v}
    </Txt>
  </View>
))}

      <Col x={40} top={469.9 + 1.2} w={500}>
        <Para text={b.refundText} s={10.1} lh={15} weight={BW} />
      </Col>
      <Col x={40} top={533 + 1.7} w={520}>
        <Para text={b.qrText} s={14.1} lh={21} weight={500} />
      </Col>

      {/* QR */}
      <Box x={209} y={590.3} w={176.2} h={207} bg="#0B3B8C" r={13} />
      <Img src={q.images.qr} x={215.3} y={596.4} w={164.1} h={164.4} />
      <Txt x={209} y={769.7} s={10.4} weight={600} color={C.white} w={176.2} align="center">{b.qrCaption}</Txt>
    </Sheet>
  );
}
