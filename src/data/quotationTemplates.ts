import type { Quotation } from '../types/quotation';
import { createDefaultQuotation } from './defaultQuotation';
import { create5KwQuotation } from './quotation5kw';

export type SystemType = '3KW' | '5KW';

/** Always returns a fresh template so edits from a previous quotation cannot leak. */
export function createQuotationTemplate(systemType: SystemType): Quotation {
  switch (systemType) {
    case '3KW':
      return createDefaultQuotation();
    case '5KW':
      return create5KwQuotation();
  }
}
