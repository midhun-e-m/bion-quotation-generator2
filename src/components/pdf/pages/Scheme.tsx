import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';
import { Fragment } from 'react';

// Page 13 — PM Surya Ghar scheme + subsidy table.
const GREEN = '#0B3B8C';
const RULE = '#5E6278';
const BW = 500;
const COLS: [number, number][] = [[42, 199.4], [200.4, 390.5], [391.4, 565]];

export default function Scheme({ q }: { q: Quotation }) {
  const s = q.scheme;
  const rowTops = [477.2, 524.4, 577.5];
  const rowYs = [490.2, 540.2, 592.2];
  return (
    <Sheet q={q} footer={{ x: 40.4, baseline: 822.8 }}>
      <Txt x={40} y={65.6} s={16} weight={600} color={C.green} w={520} rich>{`^^${s.heading1}^^ ${s.heading2}`}</Txt>
      <Col x={36} top={118.9 + 1.2} w={528}>
        <Para text={s.paragraph} s={10} lh={15} weight={BW} titleWeight={700} />
      </Col>
      <Txt x={36} y={241} s={14} weight={600} color={C.green}>{s.subsidyHeading}</Txt>
      <Txt x={37} y={280.9} s={9.9} weight={BW} color={C.greenText} w={525}>{s.subsidyIntro}</Txt>
      <Col x={52} top={305.9 + 1.2} w={500}>
        {s.subsidyBullets.map((b, i) => (
          <View key={i} style={{ flexDirection: 'row' }}>
            <Text style={{ position: 'absolute', left: -10, fontFamily: 'Poppins', fontSize: 10, lineHeight: 1.5, color: C.greenText }}>{'\u2022'}</Text>
            <Para text={b} s={10} lh={15} weight={BW} />
          </View>
        ))}
      </Col>
      <Txt x={36} y={394.4} s={12} weight={600} color={C.green} w={530}>{s.tableIntro}</Txt>

      {/* subsidy table */}
      <Box x={40.1} y={431.1} w={526.9} h={204.9} bg={GREEN} style={{ borderRadius: 9 }} />
      <Box x={42} y={477.2} w={523} h={151.9} bg={C.bg} />
      <Box x={42} y={523.5} w={523} h={1} bg={RULE} />
      <Box x={42} y={576.5} w={523} h={1} bg={RULE} />
      <Box x={199.4} y={477.2} w={1} h={151.9} bg={RULE} />
      <Box x={390.5} y={477.2} w={1} h={151.9} bg={RULE} />
      <Txt x={54} y={437.9} s={10.2} weight={600} color={C.white} w={148} lh={15}>{s.tableHeaders[0] ?? ''}</Txt>
      <Txt x={232} y={437.9} s={10.2} weight={600} color={C.white} w={150} lh={15}>{s.tableHeaders[1] ?? ''}</Txt>
      <Txt x={391.4} y={444.9} s={10.2} weight={600} color={C.white} w={173.6} align="center">{s.tableHeaders[2] ?? ''}</Txt>
      {s.tableRows.slice(0, 3).map((row, ri) => (
        <Fragment key={ri}>
          {COLS.map(([a, b], ci) => (
            <Txt key={ci} x={a} y={(rowYs[ri] ?? rowTops[ri]) - (rowTops[ri] === undefined ? 0 : 0)} s={13} weight={400} color="#0B3B8C" w={b - a} align="center">
              {row[ci] ?? ''}
            </Txt>
          ))}
        </Fragment>
      ))}

      <Col x={36} top={668.9 + 1.2} w={528}>
        <Para text={s.ghsParagraph} s={10} lh={15} weight={BW} titleWeight={700} />
      </Col>
    </Sheet>
  );
}
