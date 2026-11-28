import { Document } from '@react-pdf/renderer';
import './theme';
import type { Quotation } from '../../types/quotation';
import Cover from './pages/Cover';
import Intro from './pages/Intro';
import Projects from './pages/Projects';
import Letter from './pages/Letter';
import Proposal from './pages/Proposal';
import Bom from './pages/Bom';
import Fees from './pages/Fees';
import Bank from './pages/Bank';
import Roi from './pages/Roi';
import Core from './pages/Core';
import GridTypes from './pages/GridTypes';
import Sld from './pages/Sld';
import Scheme from './pages/Scheme';
import Terms from './pages/Terms';
import Warranty from './pages/Warranty';
import Services from './pages/Services';

export default function QuotationPDF({ quotation }: { quotation: Quotation }) {
  return (
    <Document title={`Quotation ${quotation.referenceNumber}`} author={quotation.company.name}>
      <Cover q={quotation} />
      <Intro q={quotation} />
      <Projects q={quotation} />
      <Letter q={quotation} />
      <Proposal q={quotation} />
      <Bom q={quotation} />
      <Fees q={quotation} />
      <Bank q={quotation} />
      <Roi q={quotation} />
      <Core q={quotation} />
      <GridTypes q={quotation} />
      <Sld q={quotation} />
      <Scheme q={quotation} />
      <Terms q={quotation} />
      <Warranty q={quotation} />
      <Services q={quotation} />
    </Document>
  );
}
