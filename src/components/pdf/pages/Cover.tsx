import { Image } from '@react-pdf/renderer';
import { Page, View } from '@react-pdf/renderer';
import type { Quotation } from '../../../types/quotation';
import { Box, Clip, Img, Txt, LOGO } from '../ui';
import { C } from '../theme';
import badges from '../../../assets/pdf/cover-badges.png';


const GREEN = '#0B3B8C';

export default function Cover({ q }: { q: Quotation }) {
  const c = q.customer;
  const p = q.project;
  const o = q.company.offices;
  const lw = 84 * LOGO.aspect;
  const capLines = p.coverCapacity.split('\n');
  const typeLines = p.coverProjectType.split('\n');
  return (
    <Page size="A4" style={{ backgroundColor: GREEN }}>
      <Clip>
      {/* photo panel (uploadable) */}
      <View style={{ position: 'absolute', left: 0, top: 0, width: 304.1, height: 461.8, overflow: 'hidden', backgroundColor: '#D5D5D5' }}>
        <Image src={q.images.coverPhoto} style={{ width: 304.1, height: 461.8, objectFit: 'cover', objectPositionX: '48.7%' }} />
      </View>
      <Img src={q.images.logo} x={30} y={20} w={lw} h={84} />
      <Img src={badges} x={312} y={8} w={233} h={40} />
      <Txt x={4.9} baseline={294} s={16.5} weight={700} color="#383838" ls={2.2} w={200}>{(q.achievements.tagline[0] ?? '').split(' ').slice(0, 2).join(' ')}</Txt>

      <Txt x={206.4} baseline={290.9} s={55.2} weight={700} color={C.white} w={380} lh={74.5}>{'Project\nProposal'}</Txt>

      {/* info card */}
      <Box x={136.7} y={414} w={420.3} h={212} bg={C.bg} />
      <Txt x={154} y={425.4} s={16} weight={600} color="#000">Prepared For</Txt>
      <Txt x={369} y={425.4} s={16} weight={600} color="#000">Project Capacity</Txt>
      <Txt x={158} y={452.4} s={13} font="helvb" color="#000" w={205}>{c.name}</Txt>
      <Txt x={158} y={473.3} s={12} font="helv" color="#000" w={150} lh={20}>{[c.address, c.phone].filter(Boolean).join('\n')}</Txt>
      <Txt x={370} y={463.0} s={12} font="helvb" color="#000" w={175} lh={20}>{capLines.join('\n')}</Txt>
      <Txt x={154} y={539.4} s={16} weight={600} color="#000">Quote Info</Txt>
      <Txt x={158} y={563.3} s={12} font="helv" color="#000" w={200} lh={20}>{`${q.date}\n${q.referenceNumber}`}</Txt>
      <Txt x={369} y={533.4} s={16} weight={600} color="#000">Project Type</Txt>
      <Txt x={370} y={563.3} s={12} font="helv" color="#000" w={175} lh={20}>{typeLines.join('\n')}</Txt>

      {/* offices */}
      <Txt x={83} y={636.4} s={13.8} weight={600} color={C.white}>{o[0].title}</Txt>
      <Txt x={83} y={662.9} s={10.9} lh={14} color={C.white} w={260}>{o[0].lines}</Txt>
      <Txt x={377.1} y={636.4} s={13.8} weight={600} color={C.white}>{o[1].title}</Txt>
      <Txt x={378.4} y={657.4} s={10.9} lh={14} color={C.white} w={200}>{o[1].lines}</Txt>
      <Txt x={83} y={716.4} s={13.8} weight={600} color={C.white}>{o[2].title}</Txt>
      <Txt x={84.3} y={737.4} s={10.9} lh={14} color={C.white} w={260}>{o[2].lines}</Txt>
      <Txt x={377.1} y={720.4} s={13.8} weight={600} color={C.white}>{o[3].title}</Txt>
      <Txt x={378.4} y={741.4} s={10.9} lh={14} color={C.white} w={200}>{o[3].lines}</Txt>

      <Txt x={0} baseline={820} w={595.28} s={9.4} weight={600} color={C.white} align="center">{q.company.coverContactLine}</Txt>
      </Clip>
    </Page>
  );
}
