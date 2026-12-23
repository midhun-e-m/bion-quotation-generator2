import type { Quotation } from '../types/quotation';
import { createDefaultQuotation } from './defaultQuotation';
import { create5KwQuotation, createSolarQuotation } from './quotation5kw';

export const SYSTEM_CAPACITIES = {
  '2KW': 2,
  '3KW': 3,
  '4KW': 4,
  '5KW': 5,
  '6KW': 6,
  '7KW': 7,
  '8KW': 8,
  '9KW': 9,
  '10KW': 10,
} as const;

export type SystemType = keyof typeof SYSTEM_CAPACITIES;

export function isSystemType(value: unknown): value is SystemType {
  return typeof value === 'string' && Object.hasOwn(SYSTEM_CAPACITIES, value);
}

/** Always returns a fresh template so edits from a previous quotation cannot leak. */
export function createQuotationTemplate(systemType: SystemType): Quotation {
  switch (systemType) {
    case '3KW':
      return createDefaultQuotation();
    case '5KW':
      return create5KwQuotation();
    default:
      return createSolarQuotation(SYSTEM_CAPACITIES[systemType]);
  }
}
