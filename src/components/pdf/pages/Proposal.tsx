import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Sheet, Txt } from '../ui';
import { C } from '../theme';
import { getAfterSubsidy, getSystemPrice, getTotalPayable } from '../../../utils/calculations';

// Page 5 — consumer details + price breakdown.
const W = C.white;
const GREEN = '#0B3B8C';
const RULE = '#A1A5B7';
const GREY = '#808080';
const TABLE_TOP = 386.4;
const TABLE_BOTTOM = 663;

function Label({ s, label, value, color = W }: { s: number; label: string; value: string; color?: string }) {
  return (
    <Text style={{ fontSize: s, color }}>
      <Text style={{ fontFamily: 'Poppins', fontWeight: 600 }}>{label}</Text>
      <Text style={{ fontFamily: 'Helvetica' }}>{` ${value}`}</Text>
    </Text>
  );
}

export default function Proposal({ q }: { q: Quotation }) {
  const c = q.customer;
  const total = getTotalPayable(q);
  const rows = q.pricing.lineItems;
  const rowH = (desc: string) => {
    const n = desc.split('\n').length;
    return n <= 1 ? 25 : 20 * n + 15;
  };
  // fill with blank rows up to the fixed table bottom
  let used = 0;
  const heights: number[] = [];
  rows.forEach((r) => {
    const h = rowH(r.description);
    heights.push(h);
    used += h;
  });
  const blanks: number[] = [];
  while (TABLE_TOP + used + 0.01 < TABLE_BOTTOM) {
    const h = Math.min(25, TABLE_BOTTOM - (TABLE_TOP + used));
    blanks.push(h);
    used += h;
  }

  const rightRows: [string, string, number][] = [
    ['Consumer number:', c.consumerNumber, 128.4],
    ['Connected Load:', c.connectedLoad, 150.7],
    ['Section:', c.section, 172.8],
    ['Average Unit:', c.averageUnit, 195.0],
    ['Phase:', c.phase, 217.2],
    ['Average Bill Amount:', c.averageBill, 239.4],
    ['Bill Cycle:', c.billCycle, 261.6],
  ];
  const leftRows: [string, string, number][] = [
    ['District:', c.district, 194.8],
    ['Pincode:', c.pincode, 217.8],
    ['Phone:', c.phone, 240.8],
    ['Email:', c.email, 263.0],
  ];

  return (
    <Sheet q={q} footer={{ x: 27, baseline: 820 }}>
      <Txt x={29} y={26.9} s={24} weight={600} color={C.green}>Proposal</Txt>
      <Txt x={35} y={80.8} s={15.1} font="helvb" color={C.orange} w={540}>{q.project.proposalTitle}</Txt>

      {/* consumer details card */}
      <Box x={25.1} y={97} w={546} h={192} bg={GREEN} r={10} />
      <Box x={27} y={125} w={542} h={0} border={C.bg} bw={0.6} style={{ borderStyle: 'dotted', borderTopWidth: 0.6, borderLeftWidth: 0, borderRightWidth: 0, borderBottomWidth: 0 }} />
      <Txt x={36} y={101.4} s={12.3} weight={600} color={W}>Consumer Details</Txt>
      <Txt x={400} y={108} s={12.1} font="helvb" color={W} w={165}>{c.name}</Txt>

      <Txt x={49} y={131.4} s={12} weight={600} color={W}>Address:</Txt>
      <Txt x={50} y={153.4} s={12.3} font="helv" color={W} w={270} lh={20}>{`${c.address}\n${c.locality}`}</Txt>
      {leftRows.map(([l, v, y], i) => (
        <View key={i} style={{ position: 'absolute', left: 49, top: y + 0.12 * 12, width: 280 }}>
          <Label s={12} label={l} value={v} />
        </View>
      ))}
      {rightRows.map(([l, v, y], i) => (
        <View key={i} style={{ position: 'absolute', left: 337, top: y + 0.12 * 12, width: 230 }}>
          <Label s={12} label={l} value={v} />
        </View>
      ))}

      {/* investment heading */}
      <Txt x={25} y={303.6} s={19.1} weight={600} color={C.orange} w={200}>
        {'Your '}
      </Txt>
      <Txt x={74.8} y={303.6} s={19.1} weight={600} color={C.green} w={200}>Investment</Txt>
      <Txt x={300} y={313.4} s={12} font="helv" color={C.orange} w={251.7} align="right">{`Proposal Generated on "${q.generatedOn}"`}</Txt>

      {/* price table */}
      <Box x={25.1} y={334} w={546} h={329} bg={GREEN} r={10} />
      <Box x={27.2} y={362} w={542} h={TABLE_BOTTOM - 362} bg={C.bg} />
      <Txt x={32} y={338.5} s={10.2} weight={600} color={W}>Price Breakdown</Txt>
      <Txt x={32} y={365.9} s={10.2} weight={600} color="#4A4A4A">Sl No.</Txt>
      <Txt x={88} y={365.9} s={10.2} weight={600} color="#4A4A4A">Description</Txt>
      <Txt x={430} y={365.9} s={10.2} weight={600} color="#4A4A4A">Qty</Txt>
      <Txt x={479} y={365.9} s={10.2} weight={600} color="#4A4A4A">Total Amount</Txt>

      {[64.2, 416, 471].map((x, i) => (
        <Box key={i} x={x} y={362} w={1} h={TABLE_TOP - 362} bg={RULE} />
      ))}
      <View style={{ position: 'absolute', left: 27.2, top: TABLE_TOP, width: 542, height: TABLE_BOTTOM - TABLE_TOP, overflow: 'hidden' }}>
        <View style={{ position: 'absolute', left: 0, top: 0, width: 542, height: 1, backgroundColor: RULE }} />
        {[...heights, ...blanks].map((h, i, all) => {
          const top = all.slice(0, i).reduce((a, b) => a + b, 0);
          const item = rows[i];
          return (
            <View key={i} style={{ position: 'absolute', left: 0, top, width: 542, height: h }}>
              <View style={{ position: 'absolute', left: 0, bottom: 0, width: 542, height: 1, backgroundColor: RULE }} />
              {item ? (
                <>
                  <Text style={{ position: 'absolute', left: 80 - 27.2, top: h > 25 ? 17.1 : 9.9, width: 330, fontFamily: 'Helvetica-Bold', fontSize: 9.7, color: GREY, lineHeight: 20 / 9.7 }}>
                    {item.description}
                  </Text>
                  <Text style={{ position: 'absolute', left: 430 - 27.2, top: h > 25 ? 17.1 : 9.9, fontFamily: 'Helvetica-Bold', fontSize: 9.7, color: GREY }}>{item.qty}</Text>
                  <Text style={{ position: 'absolute', left: 500 - 27.2, top: h > 25 ? 17.1 : 9.9, fontFamily: 'Helvetica-Bold', fontSize: 9.7, color: GREY }}>
                    {`${item.amount.toFixed(2)} INR`}
                  </Text>
                </>
              ) : null}
            </View>
          );
        })}
        {[64.2 - 27.2, 416 - 27.2, 471 - 27.2].map((x, i) => (
          <View key={i} style={{ position: 'absolute', left: x, top: 0, width: 1, height: TABLE_BOTTOM - TABLE_TOP, backgroundColor: RULE }} />
        ))}
      </View>

      {/* summary block */}
      <Box x={25.1} y={TABLE_BOTTOM} w={546} h={102} bg={GREEN} style={{ borderBottomLeftRadius: 10, borderBottomRightRadius: 10 }} />
      {[
        [670.0, 15.8, 'System Price', `${Math.round(getSystemPrice(q))} INR`],
        [689.0, 15.8, 'Additional Price', `${Math.round(q.pricing.additionalPrice)} INR`],
        [709.1, 17.5, 'Total Payable*', `${total.toFixed(2)} INR`],
      ].map(([y, h, label, val], i) => (
        <View key={i}>
          <Box x={304.1} y={y as number} w={247} h={h as number} border={C.bg} bw={0.7} />
          <Box x={415.7} y={y as number} w={0.7} h={h as number} bg={C.bg} />
          <Txt x={318} y={(y as number) - 1.1} s={10.1} weight={600} color={W}>{label as string}</Txt>
          <Txt x={450} y={(y as number) + 3.5} s={11.6} font="helvb" color={W}>{val as string}</Txt>
        </View>
      ))}
      <Box x={304.1} y={732.2} w={247} h={24.8} border={C.bg} bw={0.7} />
      <Box x={415.7} y={732.2} w={0.7} h={24.8} bg={C.bg} />
      <Txt x={320} y={729.9} s={10.2} weight={600} color={W} w={90} lh={12}>{'After\nSubsidy*'}</Txt>
      <Txt x={450} y={741.5} s={14} font="helvb" color={C.yellow}>{`${getAfterSubsidy(q).toFixed(2)} INR`}</Txt>

      <Box x={52.1} y={704.1} w={237} h={24.7} border={C.bg} bw={0.7} />
      <Box x={113.8} y={704.1} w={0.7} h={24.7} bg={C.bg} />
      <Txt x={60} y={706.9} s={10} weight={600} color={W}>Subsidy*</Txt>
      <Txt x={130} y={713} s={11.2} font="helvb" color={W}>{`${Math.round(q.pricing.subsidy)} INR`}</Txt>
      <Box x={52.1} y={732.2} w={237} h={25.2} border={C.bg} bw={0.7} />
      <Box x={113.8} y={732.2} w={0.7} h={25.2} bg={C.bg} />
      <Txt x={61.4} y={734.9} s={10} weight={600} color={W}>Scheme</Txt>
      <Txt x={130} y={743} s={10.8} font="helvb" color={W} w={155}>{q.pricing.scheme}</Txt>

      <Txt x={29} y={769.7} s={6.1} color={C.greenText} w={545} lh={9}>{q.pricing.footnote}</Txt>
    </Sheet>
  );
}
