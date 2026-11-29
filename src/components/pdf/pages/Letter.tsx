import { Text, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Col, Img, Para, Sheet, Txt } from '../ui';
import { C } from '../theme';

// Page 4 — covering letter. Everything below "Dear Sir/Madam," is one flow with 15pt paragraph spacing.
const S = 10.0;
const BW = 500;
const LH = 15;

export default function Letter({ q }: { q: Quotation }) {
  const c = q.customer;
  const p = q.project;
  return (
    <Sheet q={q} footer={{ x: 40, baseline: 823 }}>
      <Txt x={70} y={80.8} s={15.2} font="helvb" color={C.orange} w={500}>{p.letterTitle}</Txt>
      <Box x={70} y={101.5} w={455} h={1} bg="#A1A5B7" />

      {/* Compact customer block: addresses may contain embedded line breaks.
          A tighter line height prevents the final address line from colliding
          with the Project heading below. */}
      <Txt x={50} y={118.4} s={10.5} font="helv" color="#000" w={305} lh={15}>
        {`${c.name}\n${c.address}\n${c.phone}\n${c.locality}, ${c.district}\n${c.state} ${c.pincode}, India`}
      </Txt>
      <Txt x={370} y={118.4} s={12} font="helv" color="#000" w={190}>{q.generatedOn}</Txt>

      <Txt x={48} y={220} s={14.4} weight={600} color={C.green}>Project</Txt>
      <Txt x={50} y={249} s={12} font="helvb" color="#000" w={500} lh={19}>{`${p.projectHeading}\n${p.projectSubheading}`}</Txt>

      <Col x={48} top={303.9 + 0.12 * S} w={490}>
        <Para text={p.greeting} s={S} lh={LH} weight={700} gap={LH} />
        <Para text={p.letterIntro} s={S} lh={LH} gap={LH} weight={BW} />
        <Para text={p.quotationDetailsLabel} s={S} lh={LH} weight={BW} />
        {p.quotationDetails.map((b, i) => (
          <View key={i} style={{ flexDirection: 'row', marginBottom: i === p.quotationDetails.length - 1 ? LH : 0 }}>
            <Text style={{ width: 15, fontFamily: 'Poppins', fontSize: S, lineHeight: LH / S, color: C.greenText }}>{'\u2022'}</Text>
            <View style={{ width: 478 }}>
              <Para title={b.title} text={b.text} s={S} lh={LH} weight={BW} titleWeight={700} />
            </View>
          </View>
        ))}
        <Para text={p.confidentialityText} s={S} lh={LH} gap={LH} weight={BW} />
        <Para text={p.closingText1} s={S} lh={LH} gap={LH} weight={BW} />
        <Para text={p.closingText2} s={S} lh={LH} gap={LH} weight={BW} />
        <Para text={p.signOff} s={S} lh={LH} weight={BW} />
      </Col>

      {q.images.stamp ? <Img src={q.images.stamp} x={384} y={699} w={67} h={67} /> : null}
      <Txt x={309} y={763} s={13.9} weight={600} color={C.green} w={260}>{p.signatory}</Txt>
    </Sheet>
  );
}
