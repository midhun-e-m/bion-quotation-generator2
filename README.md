# BION Quotation Generator

A frontend-only quotation editor and PDF generator for **BION Renewable Energy**, built with React, Vite, TypeScript, Tailwind CSS, Zustand and `@react-pdf/renderer`.

The generated quotation is a **16-page A4 proposal** that is a fixed 16-page design themed in the BION logo colours (navy `#0B3B8C`, light blue `#1E9AD6`, yellow `#F9D900`): cover, introduction, project history, covering letter, price breakdown, bill of materials, KSEB fees & payment terms, bank details & QR, generation/ROI, CORE & service, grid types, single-line diagram, PM Surya Ghar subsidy, terms, warranty/insurance, services). Defaults are BION details and sample project data, and every piece of text, number and image is editable.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle
```

Everything runs client-side; no data leaves the browser except the PDF you download.

## How it works

- **Editor (left):** collapsible sections — Customer & Quote Info, Project & Cover Letter, Pricing, Bill of Materials, KSEB Fees & Payment Terms, Bank & QR, Generation & ROI, Page Content (pages 2, 3, 10–16) and Branding & Offices.
- **Live preview (right):** the real PDF, rendered with the same code as the download (debounced ~1 s after you stop typing) and shown in the browser's PDF viewer.
- **Generate PDF:** downloads the same document. Required: customer name, date, reference number, capacity > 0.
- **Calculated values:** system price, total, subsidy, after-subsidy price, payment schedule (advance is a % of the total; the other stages are % of the balance) and the ROI table (capacity x units/kW/day x 365, valued at the rate per unit) all update automatically. A button sets the PM Surya Ghar subsidy from the capacity.
- **Text markup:** in text fields, `**bold**` and `^^orange^^` work (e.g. the "₹5,000" amounts on the fees page).
- **Images:** logo, cover photo, stamp, payment QR, diagrams and the planet icon can be uploaded; "Use default" restores the built-in image. The cover photo is cropped to fill the grey panel on the cover, so the cover keeps the same design with any photo.

## Project layout

```
src/
  types/quotation.ts            data model (one object drives editor, preview and PDF)
  data/defaultQuotation.ts      defaults prefilled from the reference PDF
  store/quotationStore.ts       Zustand store; set/push/removeAt/move by dotted path
  utils/                        calculations, currency, path helpers, dashboard prefill
  components/quotation/         editor UI (sections/, shared/Bound.tsx fields) + PdfPreview
  components/pdf/               QuotationPDF + pages/ (one file per page) + ui.tsx helpers
  assets/pdf/                   images used by the PDF pages
  assets/fonts/                 Poppins (latin + devanagari merged so the rupee sign renders)
```

Each PDF page lives in `components/pdf/pages/`. Positions follow the reference PDF; most long text flows inside fixed regions, so very long edits can run into neighbouring elements (content is clipped at the page edge, so the document stays 16 pages).

## Notes on extensibility

The data model, Zustand store, and PDF renderer are intentionally decoupled from the editor UI so the following can be layered on later without a rewrite:

- Backend persistence (Firebase/Supabase/Postgres) — swap `resetQuotation`/`loadQuotation` for API calls
- Authentication and roles
- A saved-quotations list, search, and duplication
- A customer/product database to autofill BOM items
- Multiple quotation templates
- Cloud image storage instead of base64 data URLs

## Known limitations

- Positions follow the reference PDF, so the template is fixed-layout: the bill of materials page holds 26 rows, and very long names/addresses in the cover card or consumer-details card can overlap neighbouring text.
- The cover's header badges (MSME, ISO, PM Surya Ghar, KSEB) and the "SINCE 1999" / "Project Proposal" lettering are part of the design; the CORE strip on page 10 and the "Hello!" and 25-year graphics are fixed images.
- The preview uses the browser's built-in PDF viewer; some mobile browsers cannot show embedded PDFs, in which case use Generate PDF.
- No persistence: editing state lives in memory (reload resets it, other than a dashboard prefill via `?data=`).
