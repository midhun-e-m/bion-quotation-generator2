import { create } from 'zustand';
import type { Quotation } from '../types/quotation';
import { createDefaultQuotation } from '../data/defaultQuotation';
import { generateReferenceNumber } from '../utils/calculations';
import { getIn, setIn } from '../utils/path';

interface QuotationState {
  quotation: Quotation;
  /** Set any field by dotted path, e.g. set('customer.name', 'Mr. X'). */
  set: (path: string, value: unknown) => void;
  /** Append an item to the array at `path`. */
  push: (path: string, item: unknown) => void;
  /** Remove the item at `index` from the array at `path`. */
  removeAt: (path: string, index: number) => void;
  /** Move an item within the array at `path`. */
  move: (path: string, from: number, to: number) => void;
  regenerateReferenceNumber: () => void;
  resetQuotation: () => void;
  loadQuotation: (q: Quotation) => void;
}

export const useQuotationStore = create<QuotationState>((setState) => ({
  quotation: createDefaultQuotation(),

  set: (path, value) => setState((s) => ({ quotation: setIn(s.quotation, path, value) })),

  push: (path, item) =>
    setState((s) => ({ quotation: setIn(s.quotation, path, [...getIn<unknown[]>(s.quotation, path), item]) })),

  removeAt: (path, index) =>
    setState((s) => ({
      quotation: setIn(
        s.quotation,
        path,
        getIn<unknown[]>(s.quotation, path).filter((_, i) => i !== index),
      ),
    })),

  move: (path, from, to) =>
    setState((s) => {
      const arr = [...getIn<unknown[]>(s.quotation, path)];
      if (to < 0 || to >= arr.length) return s;
      const [item] = arr.splice(from, 1);
      arr.splice(to, 0, item);
      return { quotation: setIn(s.quotation, path, arr) };
    }),

  regenerateReferenceNumber: () =>
    setState((s) => ({ quotation: { ...s.quotation, referenceNumber: generateReferenceNumber() } })),

  resetQuotation: () => setState({ quotation: createDefaultQuotation() }),
  loadQuotation: (quotation) => setState({ quotation }),
}));
