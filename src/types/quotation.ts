// Data model for a quotation. One object drives the editor, the live
// preview and the 16-page PDF.
//
// Text fields accept a tiny inline markup:  **bold**  and  ^^orange accent^^

export interface Block {
  title: string;
  text: string;
}

export interface CustomerDetails {
  name: string;
  address: string;
  locality: string;
  district: string;
  state: string;
  pincode: string;
  phone: string;
  email: string;
  consumerNumber: string;
  connectedLoad: string;
  section: string;
  averageUnit: string;
  phase: string;
  averageBill: string;
  billCycle: string;
}

export interface ProjectDetails {
  capacityKw: number;
  coverCapacity: string; // multi-line (cover "Project Capacity")
  coverProjectType: string; // multi-line (cover "Project Type")
  letterTitle: string;
  proposalTitle: string;
  projectHeading: string;
  projectSubheading: string;
  greeting: string;
  letterIntro: string;
  quotationDetailsLabel: string;
  quotationDetails: Block[];
  confidentialityText: string;
  closingText1: string;
  closingText2: string;
  signOff: string;
  signatory: string;
}

export interface PriceLine {
  description: string;
  qty: string;
  amount: number;
}

export interface Pricing {
  lineItems: PriceLine[];
  additionalPrice: number;
  subsidy: number;
  scheme: string;
  footnote: string;
}

export interface BomItem {
  name: string;
  qty: string;
}

export interface BomPage {
  items: BomItem[];
  note: string;
  planetText: string; // paragraphs separated by a blank line
}

export interface DiscomFees {
  heading: string;
  applicationLabel: string;
  applicationFee: number;
  registrationLabel: string;
  registrationFee: number;
  taxNote: string;
  paragraphs: string[];
  paymentHeading: string;
  paymentIntro: string;
}

export interface PaymentRow {
  name: string;
  percent: number;
  basis: 'total' | 'balance';
}

export interface BankDetails {
  intro: string[];
  accountName: string;
  bankName: string;
  branch: string;
  accountNumber: string;
  ifsc: string;
  refundText: string;
  qrText: string;
  qrCaption: string;
}

export interface RoiDetails {
  introText: string;
  unitsPerKwPerDay: number;
  ratePerUnit: number;
  years: number;
  midHeading: string;
  midText: string;
  footnote: string;
}

export interface IntroContent {
  welcomeHeading: string;
  lead: string;
  whyHeading: string;
  whyIntro: string;
  whyLeft: Block[];
  whyRight: Block[];
  offices: string;
}

export interface ProjectRef {
  capacity: string;
  name: string; // second line (after \n) is the location
}

export interface AchievementsContent {
  tagline: string[];
  paragraph: string;
  completedHeading: string;
  completedBig: string;
  projects: ProjectRef[];
}

export interface CoreContent {
  heading: string;
  bullets: string[];
  serviceHeading: string;
  serviceBullets: string[];
}

export interface GridTypesContent {
  heading1: string;
  heading2: string;
  blocks: Block[];
}

export interface SldContent {
  heading: string;
  mainHeading: string;
  advantagesHeading: string;
  advantages: Block[];
  disadvantagesHeading: string;
  disadvantages: Block[];
}

export interface SchemeContent {
  heading1: string;
  heading2: string;
  paragraph: string;
  subsidyHeading: string;
  subsidyIntro: string;
  subsidyBullets: string[];
  tableIntro: string;
  tableHeaders: string[];
  tableRows: string[][];
  ghsParagraph: string;
}

export interface TermsContent {
  heading: string;
  intro: string;
  scopeHeading: string;
  scope: Block[];
  supplyHeading: string;
  supply: Block[];
}

export interface WarrantyContent {
  heading: string;
  detailsHeading: string;
  items: Block[];
  insuranceHeading: string;
  insuranceIntro: string;
  insurancePoints: Block[];
  insuranceClosing: string;
  insuranceNote: string;
}

export interface ServicesContent {
  title: string;
  pill: string;
  leftParagraphs: string[];
  qcHeading: string;
  qcIntro: string;
  qcBlocks: Block[];
  relaxHeading: string;
  relaxText: string;
  availableOn: string;
}

export interface OfficeBlock {
  title: string;
  lines: string;
}

export interface CompanyDetails {
  name: string;
  footerText: string; // bottom-left footer on each inner page
  coverContactLine: string;
  offices: OfficeBlock[]; // head, central, regional, north
}

export interface QuotationImages {
  logo: string;
  coverPhoto: string;
  stamp: string;
  planet: string;
  qr: string;
  onOffGrid: string;
  singleLine: string;
}

export interface Quotation {
  date: string; // ISO yyyy-mm-dd (cover "Quote Info")
  generatedOn: string; // "08 Jul 2026 04:08 pm"
  referenceNumber: string;
  customer: CustomerDetails;
  project: ProjectDetails;
  pricing: Pricing;
  bom: BomPage;
  fees: DiscomFees;
  paymentRows: PaymentRow[];
  bank: BankDetails;
  roi: RoiDetails;
  intro: IntroContent;
  achievements: AchievementsContent;
  core: CoreContent;
  gridTypes: GridTypesContent;
  sld: SldContent;
  scheme: SchemeContent;
  terms: TermsContent;
  warranty: WarrantyContent;
  services: ServicesContent;
  company: CompanyDetails;
  images: QuotationImages;
}
