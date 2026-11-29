// Receives the flat JSON payload sent by the BION dashboard through ?data=...
import type { Quotation } from '../types/quotation';

const PREFILL_PARAM = 'data';

export type DashboardSystemType = '3KW' | '5KW';

export interface DashboardQuotationPayload {
  customerName?: string;
  phone?: string;
  email?: string;
  address?: string;
  district?: string;
  section?: string;
  pincode?: string;
  consumerNumber?: string;
  connectedLoad?: string | number;
  averageUnit?: string | number;
  phase?: string;
  averageBill?: string | number;
  billCycle?: string;
  itemName?: string;
  tags?: string;
  amount?: number;
  systemType?: DashboardSystemType;
}

export interface QuotationPrefillPatch {
  customer?: Partial<Quotation['customer']>;
  project?: Partial<Quotation['project']>;
  firstLineAmount?: number;
}

export function readPrefillFromUrl(): DashboardQuotationPayload | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get(PREFILL_PARAM);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed as DashboardQuotationPayload;
  } catch (err) {
    console.warn('[prefill] Could not parse the "data" query param.', err);
    return null;
  }
}

export function clearPrefillFromUrl(): void {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(PREFILL_PARAM)) return;
  url.searchParams.delete(PREFILL_PARAM);
  window.history.replaceState({}, '', url.toString());
}

/** Explicit systemType wins; tags/name are a backwards-compatible fallback. */
export function detectDashboardSystemType(
  payload: DashboardQuotationPayload,
): DashboardSystemType | null {
  if (payload.systemType === '3KW' || payload.systemType === '5KW') {
    return payload.systemType;
  }

  const text = `${payload.tags ?? ''} ${payload.itemName ?? ''}`;
  const match = text.match(/(\\d+(?:\\.\\d+)?)\\s*KW/i);
  if (!match) return null;

  const kw = Number.parseFloat(match[1]);
  if (kw >= 2.5 && kw < 4.5) return '3KW';
  if (kw >= 4.5 && kw <= 5.5) return '5KW';
  return null;
}

export function fromDashboardPayload(payload: DashboardQuotationPayload): QuotationPrefillPatch {
  const patch: QuotationPrefillPatch = {};

  const customer: Partial<Quotation['customer']> = {};
  if (payload.customerName) customer.name = payload.customerName;
  if (payload.address) customer.address = payload.address;
  if (payload.district) customer.district = payload.district;
  if (payload.section) customer.section = payload.section;
  if (payload.phone) customer.phone = payload.phone;
  if (payload.email) customer.email = payload.email;
  if (payload.pincode) customer.pincode = payload.pincode;
  if (payload.consumerNumber) customer.consumerNumber = payload.consumerNumber;
  if (payload.connectedLoad != null && String(payload.connectedLoad).trim()) {
    customer.connectedLoad = String(payload.connectedLoad);
  }
  if (payload.averageUnit != null && String(payload.averageUnit).trim()) {
    customer.averageUnit = String(payload.averageUnit);
  }
  if (payload.phase) customer.phase = payload.phase;
  if (payload.averageBill != null && String(payload.averageBill).trim()) {
    customer.averageBill = String(payload.averageBill);
  }
  if (payload.billCycle) customer.billCycle = payload.billCycle;
  if (Object.keys(customer).length) patch.customer = customer;

  const project: Partial<Quotation['project']> = {};
  const capacityMatch = `${payload.tags ?? ''} ${payload.itemName ?? ''}`.match(
    /(\\d+(?:\\.\\d+)?)\\s*KW/i,
  );
  const capacity = payload.systemType
    ? (payload.systemType === '5KW' ? 5 : 3)
    : capacityMatch
      ? Number.parseFloat(capacityMatch[1])
      : undefined;

  if (capacity && Number.isFinite(capacity)) {
    project.capacityKw = capacity;
    project.projectHeading = `${capacity.toFixed(2)}KW On Grid Solar Project Under PM SuryaGhar Scheme Residential Project`;
  }
  if (payload.itemName) project.letterTitle = payload.itemName;
  if (Object.keys(project).length) patch.project = project;

  if (payload.amount != null && Number.isFinite(payload.amount) && payload.amount > 0) {
    patch.firstLineAmount = payload.amount;
  }

  return patch;
}

export function mergeQuotation(base: Quotation, patch: QuotationPrefillPatch): Quotation {
  const lineItems = base.pricing.lineItems.map((line, index) =>
    index === 0 && patch.firstLineAmount !== undefined
      ? { ...line, amount: patch.firstLineAmount }
      : line,
  );

  return {
    ...base,
    customer: { ...base.customer, ...(patch.customer ?? {}) },
    project: { ...base.project, ...(patch.project ?? {}) },
    pricing: { ...base.pricing, lineItems },
  };
}
