import { RefreshCw, Sparkles } from 'lucide-react';
import { useQuotationStore } from '../../../store/quotationStore';
import { formatGeneratedOn, getAfterSubsidy, getPaymentLines, getRoi, getSystemPrice, getTotalPayable, pmSuryaGharSubsidy } from '../../../utils/calculations';
import { inr0, inr2 } from '../../../utils/currency';
import FormSection from '../shared/FormSection';
import { BArea, BBlocks, BImage, BNumber, BStringList, BTable, BText, Row2 } from '../shared/Bound';

const MARKUP = 'Tip: **bold** and ^^orange^^ markup works in text fields.';

/* ------------------------------------------------------------------ */
export function CustomerSection() {
  const regen = useQuotationStore((s) => s.regenerateReferenceNumber);
  const set = useQuotationStore((s) => s.set);
  return (
    <FormSection title="Customer & Quote Info" description="Cover page, letter address and the Consumer Details card." defaultOpen>
      <Row2>
        <BText path="customer.name" label="Customer name" />
        <BText path="customer.phone" label="Phone" />
      </Row2>
      <BText path="customer.address" label="Address" />
      <Row2>
        <BText path="customer.locality" label="Locality / post office" />
        <BText path="customer.district" label="District" />
        <BText path="customer.state" label="State" />
        <BText path="customer.pincode" label="Pincode" />
      </Row2>
      <BText path="customer.email" label="Email" />
      <Row2>
        <BText path="customer.consumerNumber" label="Consumer number" />
        <BText path="customer.connectedLoad" label="Connected load" />
        <BText path="customer.section" label="Section" />
        <BText path="customer.averageUnit" label="Average unit" />
        <BText path="customer.phase" label="Phase" />
        <BText path="customer.averageBill" label="Average bill amount" />
        <BText path="customer.billCycle" label="Bill cycle" />
      </Row2>
      <div className="border-t border-slate-100 pt-4 space-y-3">
        <Row2>
          <BText path="date" label="Quote date (cover)" type="date" />
          <div>
            <BText path="generatedOn" label="Generated on (letter & proposal)" />
            <button type="button" onClick={() => set('generatedOn', formatGeneratedOn())} className="mt-1 text-[11px] text-blue-600 hover:underline">
              Use current date &amp; time
            </button>
          </div>
        </Row2>
        <div className="flex items-end gap-2">
          <div className="flex-1"><BText path="referenceNumber" label="Reference number" /></div>
          <button type="button" onClick={regen} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50">
            <RefreshCw size={13} /> New
          </button>
        </div>
      </div>
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function ProjectSection() {
  return (
    <FormSection title="Project & Cover Letter" description="Cover capacity/type, titles, and the letter on page 4.">
      <BNumber path="project.capacityKw" label="System capacity (kW) — drives ROI & generation" step={0.01} />
      <BArea path="project.coverCapacity" label="Cover: Project Capacity (one line per row)" rows={3} />
      <BArea path="project.coverProjectType" label="Cover: Project Type (one line per row)" rows={2} />
      <BText path="project.letterTitle" label="Letter title (orange)" />
      <BText path="project.proposalTitle" label="Proposal page title (orange)" />
      <BText path="project.projectHeading" label="Project heading" />
      <BText path="project.projectSubheading" label="Project sub-heading" />
      <BText path="project.greeting" label="Greeting" />
      <BArea path="project.letterIntro" label="Introduction paragraph" rows={4} />
      <BText path="project.quotationDetailsLabel" label="Details label" />
      <BBlocks path="project.quotationDetails" label="Quotation details (bullets)" />
      <BArea path="project.confidentialityText" label="Paragraph 2" rows={4} />
      <BArea path="project.closingText1" label="Paragraph 3" rows={4} />
      <BArea path="project.closingText2" label="Paragraph 4" rows={3} />
      <BText path="project.signOff" label="Sign-off line" />
      <BText path="project.signatory" label="Signatory name (under stamp)" />
      <BImage path="images.stamp" label="Company stamp (optional)" aspect="h-24" hint="Transparent PNG works best. Leave empty for no stamp." />
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function PricingSection() {
  const q = useQuotationStore((s) => s.quotation);
  const set = useQuotationStore((s) => s.set);
  return (
    <FormSection title="Pricing" description="Price breakdown table (page 5) and payment amounts.">
      <BTable
        path="pricing.lineItems"
        label="Line items"
        columns={[
          { key: 'description', label: 'Description (new line = new row of text)', type: 'area', width: '2fr' },
          { key: 'qty', label: 'Qty', width: '60px' },
          { key: 'amount', label: 'Amount', type: 'number', width: '110px' },
        ]}
        blank={{ description: '', qty: '1', amount: 0 }}
        addLabel="Add line item"
      />
      <Row2>
        <BNumber path="pricing.additionalPrice" label="Additional price (₹)" />
        <BNumber path="pricing.subsidy" label="Subsidy (₹)" />
      </Row2>
      <button
        type="button"
        onClick={() => set('pricing.subsidy', pmSuryaGharSubsidy(q.project.capacityKw))}
        className="inline-flex items-center gap-1.5 text-xs text-blue-600 hover:underline"
      >
        <Sparkles size={12} /> Set PM Surya Ghar subsidy for {q.project.capacityKw} kW ({pmSuryaGharSubsidy(q.project.capacityKw).toLocaleString('en-IN')})
      </button>
      <BText path="pricing.scheme" label="Scheme" />
      <BArea path="pricing.footnote" label="Footnote" rows={4} />
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 grid grid-cols-2 gap-y-1">
        <span>System price</span><span className="text-right font-medium">{inr0(getSystemPrice(q))}</span>
        <span>Total payable</span><span className="text-right font-medium">{inr2(getTotalPayable(q))}</span>
        <span>After subsidy</span><span className="text-right font-medium">{inr2(getAfterSubsidy(q))}</span>
      </div>
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function BomSection() {
  const count = useQuotationStore((s) => s.quotation.bom.items.length);
  return (
    <FormSection title="Bill of Materials" description="Page 6. The table always shows at least 26 rows.">
      <BTable
        path="bom.items"
        label="Items"
        columns={[
          { key: 'name', label: 'Item name', width: '2fr' },
          { key: 'qty', label: 'Qty', width: '90px' },
        ]}
        blank={{ name: '', qty: '1 qty' }}
        addLabel="Add item"
      />
      {count > 26 && (
        <p className="rounded-lg bg-amber-50 border border-amber-200 p-2 text-xs text-amber-700">
          The page fits 26 rows — rows beyond that will run into the footnote. Remove a few items or shorten the list.
        </p>
      )}
      <BArea path="bom.note" label="Footnote" rows={2} />
      <BArea path="bom.planetText" label="“Save the planet” text (blank line between paragraphs)" rows={8} />
      <BImage path="images.planet" label="Save-the-planet icon" aspect="h-24" />
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function FeesSection() {
  const q = useQuotationStore((s) => s.quotation);
  const lines = getPaymentLines(q);
  return (
    <FormSection title="KSEB Fees & Payment Terms" description="Page 7.">
      <BText path="fees.heading" label="Card heading" />
      <Row2>
        <BText path="fees.applicationLabel" label="Application fee label" />
        <BNumber path="fees.applicationFee" label="Application fee (₹)" />
        <BArea path="fees.registrationLabel" label="Registration fee label (3 lines)" rows={3} />
        <BNumber path="fees.registrationFee" label="Registration fee (₹)" />
      </Row2>
      <BText path="fees.taxNote" label="Tax note" />
      <BStringList path="fees.paragraphs" label="Paragraphs under the card" rows={4} addLabel="Add paragraph" />
      <BText path="fees.paymentHeading" label="Payment heading" />
      <BArea path="fees.paymentIntro" label="Payment terms text" rows={5} />
      <BTable
        path="paymentRows"
        label="Payment schedule"
        columns={[
          { key: 'name', label: 'Stage', width: '2fr' },
          { key: 'percent', label: '%', type: 'number', width: '70px' },
          { key: 'basis', label: 'Of', type: 'select', options: [{ value: 'total', label: 'Total' }, { value: 'balance', label: 'Balance' }], width: '100px' },
        ]}
        blank={{ name: 'Stage', percent: 0, basis: 'balance' }}
        addLabel="Add stage"
      />
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 space-y-1">
        {lines.map((l, i) => (
          <div key={i} className="flex justify-between gap-2"><span>{l.label}</span><span className="font-medium">{inr2(l.amount)}</span></div>
        ))}
        <div className="flex justify-between border-t border-slate-200 pt-1"><span>Total Project Cost</span><span className="font-semibold">{inr2(getTotalPayable(q))}</span></div>
      </div>
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function BankSection() {
  return (
    <FormSection title="Bank & Payment QR" description="Page 8.">
      <BStringList path="bank.intro" label="Intro paragraphs" rows={4} addLabel="Add paragraph" />
      <Row2>
        <BText path="bank.accountName" label="Account name" />
        <BText path="bank.bankName" label="Bank name" />
        <BText path="bank.branch" label="Branch" />
        <BText path="bank.accountNumber" label="Account number" />
        <BText path="bank.ifsc" label="IFSC code" />
        <BText path="bank.qrCaption" label="QR caption" />
      </Row2>
      <BArea path="bank.refundText" label="Refund text" rows={3} />
      <BArea path="bank.qrText" label="QR heading text" rows={2} />
      <BImage path="images.qr" label="Payment QR code" aspect="h-28" hint="Square image, ideally on a white background." />
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function RoiSection() {
  const q = useQuotationStore((s) => s.quotation);
  const roi = getRoi(q);
  return (
    <FormSection title="Generation & ROI" description="Page 9. Calculated from capacity, units/day and rate.">
      <Row2>
        <BNumber path="roi.unitsPerKwPerDay" label="Units per kW per day" step={0.1} />
        <BNumber path="roi.ratePerUnit" label="Value per unit (₹)" step={0.1} />
        <BNumber path="roi.years" label="Years in table" />
      </Row2>
      <BArea path="roi.introText" label="Intro text" rows={4} />
      <BText path="roi.midHeading" label="Section heading" />
      <BArea path="roi.midText" label="Section text" rows={4} />
      <BArea path="roi.footnote" label="Footnote" rows={4} />
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
        {roi.yearlyUnits} units/year · {roi.perMonthUnits} units/month · project cost {inr0(roi.cost)} · saving {inr0(roi.yearlyUnits * q.roi.ratePerUnit)}/year
      </div>
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function ContentSection() {
  return (
    <FormSection title="Page Content" description={`Text on pages 2, 3, 10–16. ${MARKUP}`}>
      <FormSection nested title="Page 2 — Hello / Why choose us">
        <BText path="intro.welcomeHeading" label="Heading" />
        <BArea path="intro.lead" label="Lead paragraph" rows={3} />
        <BText path="intro.whyHeading" label="“Why choose” heading" />
        <BArea path="intro.whyIntro" label="Intro" rows={4} />
        <BBlocks path="intro.whyLeft" label="Left column" rows={4} />
        <BBlocks path="intro.whyRight" label="Right column" rows={4} />
        <BArea path="intro.offices" label="Offices paragraph" rows={4} />
      </FormSection>
      <FormSection nested title="Page 3 — Experience & projects">
        <BStringList path="achievements.tagline" label="Tagline strip (3 items)" rows={1} />
        <BArea path="achievements.paragraph" label="Paragraph" rows={4} />
        <BText path="achievements.completedHeading" label="Heading" />
        <BText path="achievements.completedBig" label="Big line (first word large, e.g. 16000+KW and continuing...)" />
        <BTable
          path="achievements.projects"
          label="Projects (3 columns × 4 rows, column by column)"
          columns={[
            { key: 'capacity', label: 'Capacity', width: '90px' },
            { key: 'name', label: 'Name (new line = location)', type: 'area', width: '2fr' },
          ]}
          blank={{ capacity: '', name: '' }}
          addLabel="Add project"
        />
      </FormSection>
      <FormSection nested title="Page 10 — CORE & service">
        <BText path="core.heading" label="CORE heading" />
        <BStringList path="core.bullets" label="CORE bullets" rows={4} />
        <BText path="core.serviceHeading" label="Service heading" />
        <BStringList path="core.serviceBullets" label="Service bullets" rows={5} />
      </FormSection>
      <FormSection nested title="Page 11 — On-grid / Off-grid / Hybrid">
        <BText path="gridTypes.heading1" label="Heading line 1" />
        <BText path="gridTypes.heading2" label="Heading line 2" />
        <BBlocks path="gridTypes.blocks" label="Descriptions" rows={5} />
        <BImage path="images.onOffGrid" label="Diagram" aspect="h-32" />
      </FormSection>
      <FormSection nested title="Page 12 — Single line diagram">
        <BText path="sld.heading" label="Heading" />
        <BImage path="images.singleLine" label="Single line diagram" aspect="h-20" />
        <BText path="sld.mainHeading" label="Second heading" />
        <BText path="sld.advantagesHeading" label="Advantages heading" />
        <BBlocks path="sld.advantages" label="Advantages" />
        <BText path="sld.disadvantagesHeading" label="Disadvantages heading" />
        <BBlocks path="sld.disadvantages" label="Disadvantages" />
      </FormSection>
      <FormSection nested title="Page 13 — PM Surya Ghar">
        <Row2>
          <BText path="scheme.heading1" label="Heading (orange)" />
          <BText path="scheme.heading2" label="Heading (green)" />
        </Row2>
        <BArea path="scheme.paragraph" label="Paragraph" rows={6} />
        <BText path="scheme.subsidyHeading" label="Subsidy heading" />
        <BArea path="scheme.subsidyIntro" label="Subsidy intro" rows={2} />
        <BStringList path="scheme.subsidyBullets" label="Subsidy bullets" rows={1} />
        <BText path="scheme.tableIntro" label="Table heading" />
        <BStringList path="scheme.tableHeaders" label="Table headers (3)" rows={1} />
        <BTable
          path="scheme.tableRows"
          label="Table rows"
          columns={[{ key: '0', label: 'Consumption' }, { key: '1', label: 'Capacity' }, { key: '2', label: 'Subsidy' }]}
          blank={{ 0: '', 1: '', 2: '' }}
        />
        <BArea path="scheme.ghsParagraph" label="Closing paragraph" rows={5} />
      </FormSection>
      <FormSection nested title="Page 14 — Terms & conditions">
        <BText path="terms.heading" label="Heading" />
        <BText path="terms.intro" label="Intro line" />
        <BText path="terms.scopeHeading" label="Scope heading" />
        <BBlocks path="terms.scope" label="Scope of work" rows={4} />
        <BText path="terms.supplyHeading" label="Supply heading" />
        <BBlocks path="terms.supply" label="Terms of supply" rows={4} />
      </FormSection>
      <FormSection nested title="Page 15 — Warranty & insurance">
        <BText path="warranty.heading" label="Heading" />
        <BText path="warranty.detailsHeading" label="Warranty heading" />
        <BBlocks path="warranty.items" label="Warranty items" rows={4} />
        <BText path="warranty.insuranceHeading" label="Insurance heading" />
        <BArea path="warranty.insuranceIntro" label="Insurance intro" rows={3} />
        <BBlocks path="warranty.insurancePoints" label="Insurance points (auto-numbered)" rows={3} />
        <BArea path="warranty.insuranceClosing" label="Closing line" rows={2} />
        <BArea path="warranty.insuranceNote" label="Footnote" rows={4} />
      </FormSection>
      <FormSection nested title="Page 16 — Services & quality control">
        <BText path="services.title" label="Title" />
        <BText path="services.pill" label="Label pill" />
        <BStringList path="services.leftParagraphs" label="Left column paragraphs" rows={6} />
        <BText path="services.qcHeading" label="Quality control heading" />
        <BArea path="services.qcIntro" label="Quality control intro" rows={4} />
        <BBlocks path="services.qcBlocks" label="Quality control steps" rows={5} />
        <BText path="services.relaxHeading" label="Relax heading" />
        <BArea path="services.relaxText" label="Relax text" rows={7} />
        <BText path="services.availableOn" label="“Available on” label" />
      </FormSection>
    </FormSection>
  );
}

/* ------------------------------------------------------------------ */
export function CompanySection() {
  return (
    <FormSection title="Branding & Offices" description="Logo, cover photo, footer and office addresses.">
      <BText path="company.name" label="Company name (PDF metadata)" />
      <BImage path="images.logo" label="Logo (every page header & cover)" aspect="h-20" hint="Transparent PNG, roughly 2:1." />
      <BImage path="images.coverPhoto" label="Cover photo" aspect="h-28" hint="Shown in the grey panel on the cover; it is cropped to fit, so keep the subject near the centre." />
      <BText path="company.footerText" label="Footer text (bottom of each page)" />
      <BText path="company.coverContactLine" label="Cover: contact line" />
      <BTable
        path="company.offices"
        label="Cover offices (order: head, central, regional, north)"
        columns={[
          { key: 'title', label: 'Title', width: '110px' },
          { key: 'lines', label: 'Address lines', type: 'area', width: '2fr' },
        ]}
        blank={{ title: '', lines: '' }}
      />
    </FormSection>
  );
}
