import type { Quotation } from '../types/quotation';
import logo from '../assets/pdf/bion-logo-pdf.png';
import coverPhoto from '../assets/pdf/cover-photo.jpg';
import planet from '../assets/pdf/save-planet.png';
import qr from '../assets/pdf/qr.png';
import onOffGrid from '../assets/pdf/onoffgrid.jpg';
import singleLine from '../assets/pdf/sld.png';

/** Default quotation: every field is prefilled from the reference proposal PDF. */
export const createDefaultQuotation = (): Quotation => ({
  date: '2026-07-01',
  generatedOn: '08 Jul 2026 04:08 pm',
  referenceNumber: '',

  customer: {
    name: 'Mr. JOHN',
    address: '',
    locality: '',
    district: 'Idukki',
    state: 'KERALA',
    pincode: '685602',
    phone: '',
    email: '',
    consumerNumber: '',
    connectedLoad: '',
    section: 'Painavu',
    averageUnit: '243',
    phase: 'Single Phase',
    averageBill: '1500',
    billCycle: 'Bi-Monthly',
  },

  project: {
    capacityKw: 3,
    coverCapacity: '3.00 KW ,HAVELS,\nTopcon,\nHAVELS/Equivalent',
    coverProjectType: 'Pm-Suryaghar\nflat-roof',
    letterTitle: 'PS-TOPCON /HAVELS 570-610WATT,Topcon,3.00KW',
    proposalTitle: 'PAHAL Topcon,3.00 KW, On Grid,Pm-Suryaghar project Proposal',
    projectHeading: '3.00KW On Grid Solar Project Under PM SuryaGhar Scheme Residential Project',
    projectSubheading: 'Includes design,supply,installation,testing and commissioning',
    greeting: 'Dear Sir/Madam,',
    letterIntro:
      'As per our recent discussion, we are pleased to submit our detailed quotation. Our proposal includes comprehensive services for the design, supply, installation, testing, and commissioning of the aforementioned project to meet your needs.',
    quotationDetailsLabel: 'Quotation Details:',
    quotationDetails: [
      { title: 'Design:', text: 'Custom design of the solar PV system to suit your rooftop and energy requirements.' },
      { title: 'Supply:', text: 'Provision of high-quality solar panels, inverters, mounting structures, and other necessary components.' },
      { title: 'Installation:', text: 'Professional installation of the solar power system by our skilled technicians.' },
      { title: 'Testing:', text: 'Thorough testing to ensure the system operates efficiently and safely.' },
      { title: 'Commissioning:', text: 'Final commissioning and activation of the solar PV power plant, ensuring it is ready for use.' },
    ],
    confidentialityText:
      'We believe that our proposal aligns with your specifications and expectations for this project. Please review the enclosed offer carefully. This proposal is intended to be confidential and should not be shared outside the designated parties.',
    closingText1:
      'We eagerly await your order confirmation and are excited about the opportunity to contribute to your goal of creating eco-friendly and cost-effective buildings through our advanced solar technology solutions. If you have any questions or need further clarifications, please feel free to contact us at your convenience.',
    closingText2:
      'Thank you for considering our proposal. We are committed to providing you with the highest level of service and attention throughout this project.',
    signOff: 'For BION RENEWABLE ENERGY',
    signatory: 'BION RENEWABLE ENERGY',
  },

  pricing: {
    lineItems: [
      {
        description:
          'Supply and installation of 3.00KW of On Grid System\n 600x5 panels,3000 watts AC OnGrid Inverter\n (HAVELS/Equivalent) and Installation Kit',
        qty: '1',
        amount: 209000,
      },
      { description: 'flat-roof Roof for 3.00 KW (Appolo GP Guage 16)', qty: '1', amount: 0 },
    ],
    additionalPrice: 0,
    subsidy: 78000,
    scheme: 'Pm-Suryaghar',
    footnote:
      '*This quoted price includes GST. Please note that the quote is valid for only 7 days from the date of generation. This is a computer-generated quotation, and in case of any errors in pricing, the company reserves the right to revise the quote."Subsidy will be credited after the project is commissioned and will be directly transferred to the consumer\'s account. The subsidy is provided by MNRE, and all related subsidy documents will be assisted by BION. In case of any disputes, please contact the Ministry of New and Renewable Energy."',
  },

  bom: {
    items: [
      { name: 'PS-TOPCON /HAVELS/ADANI 570-610WATT', qty: '5 qty' },
      { name: 'HAVELS/LIVGUARD/Equivalent 3000S-S2', qty: '1 qty' },
      { name: 'Copper Bonded Earth Rod 14mm - 100 Microns (3 Feet )', qty: '3 qty' },
      { name: 'Isolator 1Ph', qty: '1 qty' },
      { name: 'Saddle 50mm', qty: 'As Required' },
      { name: 'Earthing Compound1kW-5kW "5KG', qty: '1 qty' },
      { name: 'HAVELLS-ACDB-SP-1KW-3KW', qty: '1 qty' },
      { name: 'LIGHTNING ARRESTOR SINGLE SPIKE', qty: '1 qty' },
      { name: 'SS Terminal Strip', qty: '1 qty' },
      { name: 'HAVELLS-DCDB-SP-1KW-4KW', qty: '1 qty' },
      { name: 'Meter Board 1Ph', qty: '1 qty' },
      { name: 'Solar Meter 1Ph', qty: '1 qty' },
      { name: 'Earth Pit Chambers-SP', qty: '3 qty' },
      { name: 'End Clamp 40mm', qty: 'As Required' },
      { name: 'MC4 Connector Pair', qty: 'As Required' },
      { name: 'CRANBERRY/Equivalent - acCable', qty: 'As Required' },
      { name: 'CRANBERRY/Equivalent - dcCable', qty: 'As Required' },
      { name: 'MISCELLANEOUS/Equivalent - aluminumCableEarthing 50 sqm', qty: 'As Required' },
      { name: 'MISCELLANEOUS/Equivalent - aluminumCableEarthing 20 sqm', qty: 'As Required' },
    ],
    note: '*The above list of items is for reference purposes only. The products, brands, or items may change depending on stock availability and installation site conditions.',
    planetText:
      "By choosing renewable energy, you're making a significant contribution to saving the planet. Solar power reduces greenhouse gas emissions, decreases reliance on fossil fuels, and combats climate change. When you install solar panels, you join BION’s Save the Planet initiative.\n\nBION is committed to promoting sustainable energy solutions, providing environmentally friendly and cost-effective alternatives. Solar energy not only lowers your electricity bills and increases property value but also offers energy independence with low maintenance and long-lasting efficiency.\n\nJoin BION’s initiative to support a greener future and protect our planet. Embrace renewable energy and make a lasting, positive impact on the environment while enjoying the benefits of clean, sustainable power.",
  },

  fees: {
    heading: 'DISCOM KSEB',
    applicationLabel: 'KSEB Application Fees (AF)',
    applicationFee: 1180,
    registrationLabel: 'KSEB Registration Fees (RF)*\n*80% of the application fee will be refunded by KSEB after 6 months.',
    registrationFee: 3540,
    taxNote: '(Including 18% tax)',
    paragraphs: [
      'For net meter installation, if the stock is not available with the DISCOM, the customer can purchase a bi-directional meter. The charges will be ^^₹5,000^^ for a single-phase meter and ^^₹10,000^^ for a three-phase meter. If customers opt for their own meter, DISCOM will waive the meter rent.',
      'For documentation purposes, the customer can obtain a power purchase agreement from DISCOM. There is a tripartite agreement between the customer, vendor, and DISCOM, with an additional charge for stamp paper/stamp duty for the agreement document. These charges may vary between ^^₹200^^ and ^^₹500^^.',
    ],
    paymentHeading: 'Payment Terms',
    paymentIntro:
      'Customers can cancel the project before delivery without any cost, but payments made to DISCOM are non-refundable. If canceled upon delivery by the customer, transportation charges will be deducted from the advance. Cancellations by the vendor or failure to deliver as per the Proposal/MOU entitle the customer to a full refund. Post-installation cancellations require the customer to pay labor, installation costs, GST, and handling charges. The following payment schedule is provided below.',
  },

  paymentRows: [
    { name: 'Advance', percent: 10, basis: 'total' },
    { name: 'Material on Delivery', percent: 80, basis: 'balance' },
    { name: 'After Installation', percent: 15, basis: 'balance' },
    { name: 'After Commissioning', percent: 5, basis: 'balance' },
  ],

  bank: {
    intro: [
      'Please make all payments in the form of Cheque, Demand Draft (DD), NEFT, or RTGS, in favor of M/s BION RENEWABLE ENERGY. We also support UPI payments, net banking, credit cards, debit cards, and digital wallets. Please note that additional transaction charges may apply for credit/debit card payments from the payment gateways. We accept international cards as well, with slightly higher transaction charges than domestic transactions.',
      'Ensure that all payments are accompanied by the relevant invoice or reference number for smooth processing.',
    ],
    accountName: 'BION RENEWABLE ENERGY SOLAR SERVICES',
    bankName: 'SBI BANK',
    branch: 'PAINAVU',
    accountNumber: '',
    ifsc: 'SBIN0070027',
    refundText:
      'For a refund request, customers should send an email to bionenergykerala@gmail.com or call +91 94964 44207. Please include the reason for cancellation and your full bank account details. The refund will be processed and reflected in your account within 7 business days.',
    qrText: 'For online payments, please scan the QR code to make your payment for the project',
    qrCaption: 'BION RENEWABLE ENERGY SOLAR SERVICES',
  },

  roi: {
    introText:
      'In your calculations, the average solar plant generation is estimated at 4 units per day on a yearly average for one kilowatt in a shade-free area. However, this may vary depending on site conditions,climate changes and geographical location. On average, most sites can expect around 4 units per day on a yearly average',
    unitsPerKwPerDay: 4,
    ratePerUnit: 10.5,
    years: 10,
    midHeading: 'Return Of Investment*',
    midText:
      'As per market studies, energy consumption in homes is increasing each year, and energy costs are rising significantly. Over the past 5 years, energy charges have increased by up to 15% per year. We are providing calculations for energy charges over the next 10 years for ROI analysis, including plant generation data used in these calculations.',
    footnote:
      '*According to DISCOM KSEB’s 2024 rates, using the KSEB bill calculator and including all charges such as fixed charge, surcharge, fuel charge, and duty, the cost for 1,000 units of electricity will be Rs. 10.10 per unit. Please note that this calculation is for representation purposes only, and actual results may vary due to multiple conditions.',
  },

  intro: {
    welcomeHeading: "Let's work together for a better and sustainable future.",
    lead: '**We** encourage everyone to use renewable energy and reduce usage of fossil fuels as fossil fuels are the main cause for global warming and climate change.',
    whyHeading: 'Why choose BION?',
    whyIntro:
      "Well, it's crucial for combatting global warming and climate change, which are largely fueled by the use of fossil fuels. By opting for renewable sources like solar power, we can work towards a sustainable future. Here's why you might consider us:",
    whyLeft: [
      { title: 'Technical Expertise:', text: 'With 26+ years of combined technical experience across water and energy solutions, we bring a wealth of knowledge to the table.' },
      { title: 'Proven Track Record:', text: "We've installed over 19MW of rooftop solar installations across Kerala, catering to various needs such as on-grid, off-grid, and hybrid solar power plants." },
      { title: 'Prompt Assistance:', text: 'In the context of a call center means providing immediate and efficient support to customers when they reach out for help or information. This involves minimizing wait times, quickly connecting customers with knowledgeable representatives, and resolving their inquiries or issues in a timely manner. By ensuring prompt assistance, call centers contribute to customer satisfaction and retention while maintaining high service standards.' },
    ],
    whyRight: [
      { title: 'Customer Satisfaction:', text: 'Serving over 700 customers across Kerala, we prioritize delivering satisfaction and reliability' },
      { title: 'Government Approvals:', text: "We're empaneled with MNRE (PM SURYA GHAR), KSEB, and ANERT subsidy schemes, ensuring compliance and credibility" },
      { title: 'Customer Application:', text: "We monitor your plant to ensure it's functioning correctly and check alarms through our exclusive mobile app. Using the app, you can raise support tickets, request additional services, extend warranties, and order cleaning services. With our app, we guarantee that your solar plant operates smoothly. If any issues arise, our head office is promptly notified, and we resolve the problem. Relax and enjoy our services by choosing BION" },
    ],
    offices:
      "We conveniently provide services in  **Trivandrum,Ernakulam,Kollam,Alapuzha,Kottayam,Palakkad,Malapuram and Kannur**, we're accessible and ready to assist you in your renewable energy journey. Let's work together towards a greener, sustainable future.",
  },

  achievements: {
    tagline: ['26+ YEARS EXPERIENCE', 'MOST TRUSTED SOLAR BRAND', '700+ HAPPY CUSTOMERS'],
    paragraph:
      'For over 26 years, we have been delivering high-quality solar and water solutions, backed by our extensive experience and commitment to excellence. Our long-standing presence in the renewable energy sector further reinforces our reliability and dedication to customer satisfaction.',
    completedHeading: 'We have successfully completed',
    completedBig: '2000+KW and continuing...',
    projects: [
      { capacity: '3.5MW', name: 'Soura Rooftop Project(KSEB)\nAll over Kerala' },
      { capacity: '500KW', name: 'NIMS Medicity\nTrivandrum,Kerala' },
      { capacity: '1500KW', name: 'ANERT BUYMYSUN Scheme' },
      { capacity: '150KW', name: 'JBL Plywood\nFactory' },
      { capacity: '150KW', name: 'Goldline Plywood\nPalakkad' },
      { capacity: '50KW', name: 'Varkala Taluk Hospital &\nMunicipality Trivandrum' },
      { capacity: '36KW', name: 'Pothanikkad, Ernakulam' },
      { capacity: '36KW', name: 'Pilicode Schools\nKasaragod, Kerala' },
      { capacity: '2.5MW', name: 'PM SURYAGHAR Project(MNRE)\nAll over Kerala' },
      { capacity: '30KW', name: 'Sreedhanya Apartments\nTrivandrum' },
      { capacity: '30KW', name: 'Rama Rao Hospital\nKollam' },
      { capacity: '30KW', name: 'Anchuthengu Gramapanchayath\n& Fisheries\nTrivandrum' },
    ],
  },

  core: {
    heading: '^^CONFEDERATION OF RENEWABLE ENERGY^^ (CORE)',
    bullets: [
      "The 'Core' certification is granted only to companies that are ICRA rated, have completed a minimum of ^^1,000 solar projects^^, and possess at least ^^10 years of experience^^ in the renewable energy sector. Being part of the Core-certified group, we are recognized for our commitment to quality, expertise, and customer satisfaction.",
      'Choosing a Core-certified company ensures that you receive top-tier service, professional installation, and access to a highly experienced technical team. This certification is a mark of reliability, offering customers peace of mind through long-term warranties and ongoing support. Our participation in the Core community is a testament to our dedication to delivering excellent service and ensuring customer satisfaction.',
      'Our goal is to provide not just a solar solution, but a partnership you can trust, ensuring that you have made the right choice for your project, both now and in the future.',
    ],
    serviceHeading: '^^SERVICE AND^^ ANNUAL MAINTAINANCE',
    serviceBullets: [
      'BION provides a comprehensive 5-year service warranty for our solar systems. During this period, we manage and process all warranty claims directly with the manufacturer on behalf of our customers, ensuring that any issues with the system are handled efficiently and without hassle.',
      "In addition, we offer periodic maintenance and cleaning services twice a year. These scheduled visits include thorough inspections, performance assessments, cleaning of the solar panels, and any necessary repairs or adjustments. Regular cleaning is essential for maintaining the system's efficiency by removing dust, debris, and other particles that can obstruct solar absorption. This routine care ensures your solar system operates at peak performance, helping to extend its lifespan and maximize energy output.",
      "Additionally, for products that come with a 10-year manufacturing warranty, BION will continue to assist you by coordinating with the manufacturer to process claims. This extended warranty coverage, combined with our dedicated support, ensures that you receive the full benefits of your product's protection, even beyond our 5-year service warranty period.",
      'Furthermore, customers have the option to purchase an annual maintenance contract with BION for their solar plant after the initial warranty period. This contract will cover regular inspections, cleaning, and maintenance services, with terms and conditions to be mutually agreed upon by both parties. This flexible option ensures continued care and optimal performance of your solar system with additional payments as per the contract.',
    ],
  },

  gridTypes: {
    heading1: 'The Difference Between',
    heading2: 'On Grid,Off Grid And Hybrid',
    blocks: [
      { title: 'On-Grid Solar Systems:', text: 'Description: These systems are connected to the public electricity grid. They use solar panels to generate electricity and feed any excess power back into the grid. When solar production is insufficient (e.g., at night or during cloudy days), electricity is drawn from the grid. On-grid systems typically benefit from net metering, which credits the user for the electricity they contribute to the grid.' },
      { title: 'Off-Grid Solar Systems:', text: 'Description: Off-grid systems operate independently of the public electricity grid. They are self-sufficient, relying entirely on solar energy and battery storage to provide power. These systems are ideal for remote locations where grid connection is not feasible. The setup requires a larger battery storage capacity to ensure a consistent power supply even when solar generation is low.' },
      { title: 'Hybrid Solar Systems:', text: 'Description: Hybrid systems combine features of both on-grid and off-grid systems. They are connected to the grid but also include battery storage. This allows users to store excess energy generated during sunny periods and use it when solar production is low or during power outages. Hybrid systems offer greater flexibility and reliability, as they can switch between grid and battery power as needed.' },
    ],
  },

  sld: {
    heading: '^^Single Line Diagram for^^ OnGrid',
    mainHeading: '^^Advantage and Disadvantage of^^ On-Grid System',
    advantagesHeading: 'Advantages of On-Grid Solar Systems:',
    advantages: [
      { title: 'Cost-Effective:', text: "Generally less expensive to install than off-grid systems because they don't require battery storage." },
      { title: 'Net Metering:', text: 'Allows users to earn credits or get paid for excess electricity they contribute to the grid, potentially reducing energy bills.' },
      { title: 'Low Maintenance:', text: 'Fewer components mean less maintenance compared to systems with batteries.' },
      { title: 'Reliability:', text: 'Benefit from grid electricity when solar production is insufficient (e.g., at night or during cloudy periods).' },
    ],
    disadvantagesHeading: 'Disadvantages of On-Grid Solar Systems:',
    disadvantages: [
      { title: 'Dependence on Grid:', text: "They won't provide power during grid outages unless paired with backup solutions like batteries or generators." },
      { title: 'Less Energy Independence:', text: 'Reliance on the grid means users are still affected by grid outages or fluctuations.' },
      { title: 'Regulations and Incentives:', text: 'Availability and terms for net metering and incentives can vary by location.' },
    ],
  },

  scheme: {
    heading1: 'About',
    heading2: 'PM SuryaGhar Muft Bijli Yojana',
    paragraph:
      '**The PM Surya Ghar Muft Bijli Yojana** is a government initiative launched on February 15, 2024, aimed at installing rooftop solar panels in 1 crore households across India. Beneficiaries will receive 300 units of free electricity and can save up to Rs. 18,000 annually through solar power and surplus sales. The scheme offers up to 40% installation subsidies and bank loans to reduce financial burdens. Required documents include proof of identity, address, and electricity bill. The program is expected to save the government around Rs. 75,000 crore annually.',
    subsidyHeading: 'Know Your Subsidy',
    subsidyIntro: 'Under this Rooftop Solar Scheme, the government will provide the subsidies for installing solar panels:',
    subsidyBullets: ['For 2 kW – Rs. 30,000 per kW', 'For 3 kW – Rs. 18,000 per kW', 'For systems larger than 3 kW – Maximum Rs. 78,000'],
    tableIntro: 'The suitable rooftop solar plant capacity for households is as follows:',
    tableHeaders: ['Average monthly electricity Consumption (units)', 'Suitable Rooftop Solar Plant Capacity', 'Subsidy'],
    tableRows: [
      ['0-150', '1-2 kW', 'Rs. 30,000 to Rs. 60,000'],
      ['150-300', '2-3 kW', 'Rs. 60,000 to Rs. 78,000'],
      ['>300', 'Above 3 kW', 'Rs. 78,000'],
    ],
    ghsParagraph:
      '**Group Housing Societies (GHS) and Resident Welfare Associations (RWA)** can get a subsidy of Rs. 18,000 per kW for shared facilities, including ^^EV charging stations^^, up to 500 kW capacity, and the cost is Rs. 3 per kW for each house. This subsidy also covers individual rooftop solar plants installed by residents.',
  },

  terms: {
    heading: 'Terms & Conditions',
    intro: 'Subject to the following terms and conditions:',
    scopeHeading: 'SCOPE OF WORK',
    scope: [
      { title: 'Design, Supply, and Installation:', text: 'BION will undertake the complete design, supply, and installation of the Grid-Tied Rooftop Solar PV Power Plant. The system will be installed in accordance with the specifications and guidelines set forth by KSEB (Kerala State Electricity Board) and ANERT (Agency for New and Renewable Energy Research and Technology).' },
      { title: 'Energization and Handover:', text: 'Upon successful installation, BION will energize the solar power plant and formally hand it over to the customer. This process will ensure the system is operational and ready for use.' },
      { title: 'Training and Documentation:', text: "After commissioning, BION will provide basic training to the customer on the operation and maintenance (O&M) of the solar power plant. The customer will also receive a user manual and warranty card detailing the system’s operations and warranty coverage." },
      { title: 'Site Requirements:', text: 'The customer must provide a clear, shadow-free area for the mounting of solar modules and suitable space for installing the inverter and junction boxes. The site should be prepared and accessible to facilitate the smooth installation of the system.' },
      { title: 'Electrical System Modifications:', text: 'If modifications to the existing electrical system are required to meet Electrical Inspectorate/KSEB standards, these will need to be carried out by the customer. BION will not be responsible for these modifications.' },
      { title: 'Panel Cleaning:', text: 'To ensure optimal energy generation, the customer is responsible for the periodic cleaning of the solar panels. Regular cleaning helps maintain system efficiency and performance.' },
      { title: 'Additional Work:', text: 'Any additional work that arises beyond the initial scope of the proposal will be charged separately to the customer. This includes any unforeseen requirements or changes that were not part of the original agreement.' },
      { title: 'Net Metering:', text: 'The provision and installation of the net meter, which measures the amount of electricity generated by the solar system and fed back into the grid, will be the responsibility of the customer.' },
    ],
    supplyHeading: 'TERMS OF SUPPLY & INSTALLATION',
    supply: [
      { title: 'Cost and Payment:', text: 'The total cost of the solar system includes the complete installation and is inclusive of all applicable GST. This cost is a comprehensive amount covering all aspects of the project from design to commissioning.' },
      { title: 'Delivery Schedule:', text: 'All materials required for the installation will be delivered within 10-20 working days following the signing of the agreement and receipt of the advance payment. This timeline ensures that all components are ready for prompt installation.' },
      { title: 'Installation Timeline:', text: 'The installation of the solar power plant will commence within 7 working days from the date of receipt of materials at the site. Installation will be completed upon receiving all necessary clearances from the customer. The site must be fully prepared and accessible to avoid any delays and ensure a smooth installation process.' },
    ],
  },

  warranty: {
    heading: 'Warranty & Optional Insurance Policy',
    detailsHeading: 'Warranty Details',
    items: [
      { title: 'Total System Warranty:', text: 'The entire solar system is covered by a 10-year warranty for Havells solar plants (Other non related Havells equipment covers only 1 to 5 years such as solar meter and other small equipment), and a 5-year warranty for other brands. This includes all components, such as solar panels, inverters, and related equipment, ensuring they are free from defects and function as expected.' },
      { title: 'Solar Panels Performance Warranty:', text: 'The solar panels come with a 25-year performance warranty, guaranteeing that they will maintain at least 80% of their original power output. If the panels fall below this performance threshold, the manufacturer will address the issue.' },
      { title: 'Solar Power Conditioning Unit Warranty:', text: 'The solar power conditioning unit, including the inverter and control equipment, has a 10-year warranty for Havells solar plants, 15 years for Micro Inverters and a 5-year warranty for other brands covering defects and performance issues.' },
      { title: 'Exclusions from Warranty:', text: 'The warranty does not cover damage resulting from physical impacts (e.g., accidental breakage or vandalism) or from natural disasters (e.g., fire, flooding, or earthquakes) and there is no warranty for consumables such as the SPD or the fuse.' },
      { title: 'Post-Warranty Maintenance:', text: 'After the warranty period, you can opt for an Annual Maintenance Contract (AMC) for continued maintenance and support. Terms and conditions of the AMC will be mutually agreed upon and detailed in a separate agreement.' },
    ],
    insuranceHeading: 'Solar Plant Insurance(Optional)*',
    insuranceIntro: 'In addition to the standard warranty, you have the option to secure insurance for your solar plant at a minimal cost. BION can assist you in obtaining solar insurance, which offers several advantages:',
    insurancePoints: [
      { title: 'Protection Against Physical Damage:', text: 'Coverage for damage caused by events like storms, hail, vandalism, or accidents, ensuring financial protection for your equipment.' },
      { title: 'Coverage for Natural Disasters:', text: 'Insurance can cover costs associated with repairs or replacements due to natural calamities, which may not be covered by the standard warranty.' },
      { title: 'Financial Security:', text: 'Reduces the financial burden of unexpected repairs or replacements, preventing out-of-pocket expenses for significant damages.' },
      { title: 'Loss of Income Coverage:', text: 'Compensates for lost income due to downtime when the solar plant is out of operation, mitigating financial losses.' },
      { title: 'Comprehensive Coverage Options:', text: 'Offers a range of policies tailored to the specific needs of your solar installation, including both equipment and performance issues.' },
      { title: 'Enhanced Investment Protection:', text: 'Provides additional protection for your investment, especially valuable for larger systems or in areas with severe weather conditions.' },
      { title: 'Expert Assistance:', text: 'BION’s expertise can help you select the most suitable insurance policy for your system, ensuring comprehensive protection.' },
    ],
    insuranceClosing: 'By opting for solar plant insurance, you further safeguard your investment and gain added financial security and peace of mind',
    insuranceNote: "*Please note that insurance terms may vary depending on the insurance company's policies. The details provided above are for informational purposes only. BION will not support or be responsible for insurance-related terms. However, BION will assist you in the process of claiming insurance or in obtaining insurance from the insurance company.",
  },

  services: {
    title: 'Our Services',
    pill: 'Empowering Growth',
    leftParagraphs: [
      '**For solar Engineering,** Procurement & Construction (EPC), it involves managing the entire process of designing, procuring materials, and constructing solar energy systems. This includes engineering the solar array layout, selecting and procuring solar panels, inverters, mounting structures, and other necessary equipment, and overseeing the construction and installation process. Additionally, it encompasses ensuring compliance with regulatory requirements, conducting site assessments, and commissioning the solar energy system. Annual Maintenance Contracts would involve providing ongoing maintenance and monitoring services to ensure optimal performance and longevity of the solar installations. Infrastructure Development in the context of solar could involve developing solar parks or utility-scale solar projects, including land acquisition, permitting, and grid interconnection. Consultancy services would offer expert advice on various aspects of solar energy projects, such as feasibility studies, technical design, or regulatory compliance. Training programs would focus on educating individuals or teams on solar technology, installation techniques, and safety protocols. Financial Assistance may include financing options or incentives to support the development and deployment of solar energy projects, making them more accessible and financially viable.',
      '**E V Charging Station** We have now entered the field of EV Charging and empanelled in ANERT',
      'Electric vehicles (EVs) use electric motors powered by electrical energy stored in a battery for propulsion. These vehicles are available in a variety of models with varying ranges and capabilities and are plugged in to a source of electrical power to recharge. There are a variety of options available for EV charging equipment installations. Specialized charging equipment is available with higher power flows to reduce the amount of time it takes to charge EVs. Higher powered “fast charging” units are available which can reduce charging times from several hours to 30 minutes or less.',
      'Recharging EVs is accomplished through connections to electric vehicle charging equipment, also referred to as Electric Vehicle Supply Equipment (EVSE). This protective system communicates with the vehicle and monitors electrical activity to ensure safe charging. While the actual "charger" is contained within the vehicle, the appliance commonly referred to as a charging station or EVSE acts as the conduit, control, and monitoring device connecting the vehicle to the electric grid. With alternating current (AC) EVSE, charger electronics within the vehicle invert the AC power supplied by the EVSE into direct current (DC) for storage in the battery. Fast charging DC EVSE delivers high voltage (typically over 400 V) direct current straight to an electric vehicle’s battery system.',
    ],
    qcHeading: 'Quality Control in Solar Installations',
    qcIntro: 'Quality site inspection for solar installation involves a comprehensive assessment of the site to ensure optimal performance and longevity of the solar energy system. This process includes several key steps:',
    qcBlocks: [
      { title: 'Site Assessment:', text: "Evaluate the site's geographical location, orientation, and shading to determine the suitability for solar installation. Consider factors such as solar access, potential obstructions, and local climate conditions. Structural Analysis: Assess the structural integrity of buildings or support structures where solar panels will be mounted. Ensure that the structures can safely support the weight of the solar array and withstand wind and snow loads." },
      { title: 'Electrical Inspection:', text: 'Evaluate the electrical infrastructure to ensure compatibility with the solar energy system. Check the capacity of the electrical panel, wiring, and grounding systems to accommodate the additional load from the solar installation.' },
      { title: 'Roof Inspection:', text: 'If installing solar panels on a roof, conduct a thorough inspection to assess its condition and suitability. Look for signs of damage, leaks, or structural weaknesses that may need to be addressed before installation.' },
      { title: 'Permitting and Regulatory Compliance:', text: 'Ensure that the proposed solar installation complies with local building codes, zoning regulations, and utility interconnection requirements. Obtain necessary permits and approvals before proceeding with the installation.' },
      { title: 'Safety Considerations:', text: 'Evaluate safety hazards and implement measures to mitigate risks during installation and maintenance. This includes proper equipment handling, fall protection, and adherence to safety protocols. By conducting a thorough site inspection, solar installers can identify and address potential challenges or limitations upfront, ensuring a successful and trouble-free installation process and maximizing the performance and longevity of the solar energy system.' },
    ],
    relaxHeading: 'Relax! Let Us Take Care of Your Plant',
    relaxText: "BION offers services for solar plant maintenance and monitoring, emphasizing their dedication to ensuring the health of customers' solar installations. Their inspection and monitoring services are carried out by a specialized team, aiming to proactively identify and resolve any issues before they become apparent to customers. Additionally, they provide periodic services for five years, with the option to extend support through an annual maintenance contract (AMC). Even non-BION customers can access their services and join their community. Moreover, BION provides an exclusive mobile app available for both iOS and Android, allowing users to manage their plants, file complaints, monitor their systems, and purchase additional packages or products seamlessly.",
    availableOn: 'Available On',
  },

  company: {
    name: 'BION RENEWABLE ENERGY',
    footerText: 'bion.org.in',
    coverContactLine: 'www.bion.org.in | bionenergykerala@gmail.com',
    offices: [
      { title: 'Head Office', lines: 'Bion Renewable Energy Solar Service Mullassery Building Vanjikavala , Ayyappa Temple Rd. \nCheruthoni kerala 685602 - Idukki - All over south india contact: 9496444207, 9961811502  sales@bion.combv https://bion.org.in' },
      { title: 'Registered Office', lines: ' Ecomateenergy XIX/544B, Peniel Building, Near Reliance Pump, M.C. Road, Perumbavoor, Ernakulam Dist., Kerala, India- 683 542 Contact: 8590934736,701214216' },
      { title: '' ,lines:''},
      { title: '' ,lines:''},
    ],
  },

  images: { logo, coverPhoto, stamp: '', planet, qr, onOffGrid, singleLine },
});

export const defaultQuotation = createDefaultQuotation();
