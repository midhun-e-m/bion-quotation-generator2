import { View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';
import { getPaymentLines, getTotalPayable } from '../../../utils/calculations';

// Page 7 — DISCOM fees + payment structure.
const GREEN = '#0B3B8C';
const RULE = '#A1A5B7';
const LABEL = '#464E5F';
const BW = 500;

export default function Fees({ q }: { q: Quotation }) {
  const f = q.fees;
  const lines = getPaymentLines(q);
  const total = getTotalPayable(q);
  const feeTotal = f.applicationFee + f.registrationFee;
  const regLines = f.registrationLabel.split('\n');
  const rowH = 31.8;
  const tableTop = 554.4;
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={35} y={43.7} s={20} weight={600} color={C.orange} w={200}>Additional Fees</Txt>
      <Txt x={196.2} y={43.7} s={20} weight={600} color={C.green} w={300}>& Payment Terms</Txt>

      {/* DISCOM card */}
      <Box x={36} y={92.2} w={527.1} h={192.7} bg={GREEN} style={{ borderRadius: 9 }} />
      <Box x={38} y={126} w={523.2} h={152.2} bg={C.bg} />
      <Box x={38} y={162} w={523.2} h={1} bg={RULE} />
      <Box x={38} y={226.6} w={523.2} h={1} bg={RULE} />
      <Box x={297.6} y={126} w={1} h={152.2} bg="#5E6278" />
      <Txt x={54} y={101} s={14} weight={600} color={C.white}>{f.heading}</Txt>
      <Txt x={54} y={135.2} s={13} color={LABEL} w={240}>{f.applicationLabel}</Txt>
      <Txt x={340} y={141.2} s={14.7} font="helv" color="#000" w={220}>{`${f.applicationFee} INR${f.taxNote}`}</Txt>
      <Txt x={54} y={174.2} s={13} color={LABEL} w={240} lh={20}>{regLines.join('\n')}</Txt>
      <Txt x={340} y={181.2} s={14.4} font="helv" color="#000" w={220}>{`${f.registrationFee}  INR${f.taxNote}`}</Txt>
      <Txt x={340} y={242.2} s={13.4} font="helvb" color="#000">{`${feeTotal} : INR`}</Txt>

      <Col x={37} top={297.9 + 1.2} w={530}>
        <Para text={f.paragraphs[0] ?? ''} s={10} lh={15} weight={BW} gap={15} />
        <Para text={f.paragraphs[1] ?? ''} s={10} lh={15} weight={BW} />
      </Col>

      <Txt x={36} y={432} s={14.2} weight={500} color={C.greenText}>{f.paymentHeading}</Txt>
      <Col x={37} top={463.9 + 1.2} w={530}>
        <Para text={f.paymentIntro} s={10} lh={15} weight={BW} />
      </Col>

      {/* payment structure card */}
      <Box x={37} y={tableTop} w={527} h={205.6} bg={GREEN} style={{ borderRadius: 9 }} />
      <Box x={38.9} y={588.2} w={523.2} h={165} bg={C.bg} />
      <Txt x={37} y={561.9} s={10.5} weight={600} color={C.white} w={527} align="center">Payment Structure</Txt>
      {lines.map((l, i) => {
        const top = 588.2 + i * rowH;
        return (
          <View key={i}>
            <Txt x={50} y={603.4 + i * 30 + (i === 0 ? 0 : 0)} s={12} font="helv" color="#000" w={265}>{l.label}</Txt>
            <Txt x={340} y={601.2 + i * 30} s={15} font="helv" color="#000" w={215}>{`${l.amount.toFixed(2)} INR`}</Txt>
            <Box x={38.9} y={top + rowH - 0.5} w={523.2} h={1} bg={RULE} />
          </View>
        );
      })}
      <Box x={318.5} y={588.2} w={1} h={165} bg={RULE} />
      <Txt x={63} y={730.4} s={13.8} font="helvb" color="#000">Total Project Cost</Txt>
      <Txt x={340} y={730.8} s={15.6} font="helvb" color="#000" w={215}>{`${total.toFixed(2)} INR`}</Txt>
    </Sheet>
  );
}
