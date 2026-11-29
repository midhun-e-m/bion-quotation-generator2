import type { Quotation } from '../types/quotation';
import { createDefaultQuotation } from './defaultQuotation';

/**
 * 5 kW BION quotation defaults transcribed from the supplied 27 Nov 2026
 * reference quotation (pages 1, 4–7 and 9).
 *
 * Customer-specific fields intentionally remain generic; the dashboard
 * payload should provide the actual customer details.
 */
export const create5KwQuotation = (): Quotation => {
  const base = createDefaultQuotation();

  return {
    ...base,

    project: {
      ...base.project,
      capacityKw: 5,
      coverCapacity: '5.00 KW ,HAVELS,\nTopcon,\nHAVELS/Equivalent',
      coverProjectType: 'Pm-Suryaghar\nflat-roof',
      letterTitle: 'PS-TOPCON /HAVELS 570-610WATT,Topcon,5.00KW',
      proposalTitle: 'HAVELS Topcon,5.00 KW, On Grid,Pm-Suryaghar project Proposal',
      projectHeading: '5.00KW On Grid Solar Project Under PM SuryaGhar Scheme Residential Project',
      projectSubheading: 'Includes design,supply,installation,testing and commissioning',
    },

    pricing: {
      ...base.pricing,
      lineItems: [
        {
          description:
            'Supply and installation of 5.00KW of On Grid System\\n 600x8 panels,5000 watts AC OnGrid Inverter\\n (HAVELS/Equivalent) and Installation Kit',
          qty: '1',
          amount: 330000,
        },
        { description: 'flat-roof Roof for 5.00 KW (Appolo GP Guage 16)', qty: '1', amount: 0 },
      ],
      additionalPrice: 0,
      subsidy: 78000,
      scheme: 'Pm-Suryaghar',
    },

    bom: {
      ...base.bom,
      items: [
        { name: 'PS-TOPCON /HAVELS/ADANI 570-610WATT', qty: '8 qty' },
        { name: 'HAVELS/LIVGUARD/Equivalent 5000S-S2', qty: '1 qty' },
        { name: 'Copper Bonded Earth Rod 14mm - 100 Microns (3 Feet )', qty: '3 qty' },
        { name: 'Isolator 1Ph', qty: '1 qty' },
        { name: 'Saddle 50mm', qty: 'As required' },
        { name: 'Earthing Compound1kW-5kW "5KG', qty: '1 qty' },
        { name: 'HAVELLS-ACDB-SP-1KW-5KW', qty: '1 qty' },
        { name: 'LIGHTNING ARRESTOR SINGLE SPIKE', qty: '1 qty' },
        { name: 'SS Terminal Strip', qty: '1 qty' },
        { name: 'HAVELLS-DCDB-SP-1KW-5KW', qty: '1 qty' },
        { name: 'Meter Board 1Ph', qty: '1 qty' },
        { name: 'Solar Meter 1Ph', qty: '1 qty' },
        { name: 'Earth Pit Chambers-SP', qty: '3 qty' },
        { name: 'End Clamp 40mm', qty: '16 qty' },
        { name: 'MC4 Connector Pair', qty: '2 qty' },
        { name: 'CRANBERRY/Equivalent - acCable', qty: 'As required' },
        { name: 'CRANBERRY/Equivalent - dcCable', qty: 'As required' },
        { name: 'MISCELLANEOUS/Equivalent - aluminumCableEarthing 50 sqm', qty: 'As Required' },
        { name: 'MISCELLANEOUS/Equivalent - aluminumCableEarthing 20 sqm', qty: 'As Required' },
      ],
    },

    fees: {
      ...base.fees,
      registrationFee: 5900,
    },

    // The reference quotation uses 10%, then 80%, 15% and 5% of the
    // remaining balance. The base template already has this exact structure.
    paymentRows: base.paymentRows.map((row) => ({ ...row })),

    // Page 9's ROI table uses 4 units/kW/day and ₹10.50/unit:
    // 7,300 units × ₹10.50 = ₹76,650 annual savings, matching its balances.
    // The same page's footnote says ₹10.10/unit, which conflicts with the
    // displayed ROI figures. The table arithmetic is retained here.
    roi: {
      ...base.roi,
      unitsPerKwPerDay: 4,
      ratePerUnit: 10.5,
      years: 10,
    },

    bank: {
      ...base.bank,
      accountName: 'BION RENEWABLE ENERGY',
      bankName: 'SBI BANK',
      branch: 'PAINAVU',
      accountNumber: '67359957055',
      ifsc: 'SBIN0070027',
      refundText:
        'For a refund request, customers should send an email to bionrenewableenergykerala@gmail.com or call +91 94964 44207. Please include the reason for cancellation and your full bank account details. The refund will be processed and reflected in your account within 7 business days.',
    },
  };
};
