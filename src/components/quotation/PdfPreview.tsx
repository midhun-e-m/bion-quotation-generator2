import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useQuotationStore } from '../../store/quotationStore';

// The preview IS the real PDF: the document is rendered with the same code
// that produces the download, debounced so typing stays smooth, and shown in
// the browser's built-in PDF viewer.
export default function PdfPreview() {
  const quotation = useQuotationStore((s) => s.quotation);
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const run = useRef(0);
  const current = useRef<string | null>(null);

  useEffect(() => {
    const id = ++run.current;
    setBusy(true);
    const timer = setTimeout(async () => {
      try {
        const [{ pdf }, { default: QuotationPDF }] = await Promise.all([import('@react-pdf/renderer'), import('../pdf/QuotationPDF')]);
        const blob = await pdf(<QuotationPDF quotation={quotation} />).toBlob();
        if (id !== run.current) return; // a newer render superseded this one
        const next = URL.createObjectURL(blob);
        const prev = current.current;
        current.current = next;
        setUrl(next);
        setError(null);
        if (prev) setTimeout(() => URL.revokeObjectURL(prev), 2000);
      } catch (e) {
        if (id === run.current) setError(e instanceof Error ? e.message : 'Could not render the preview');
      } finally {
        if (id === run.current) setBusy(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [quotation]);

  useEffect(() => () => { if (current.current) URL.revokeObjectURL(current.current); }, []);

  return (
    <div className="relative h-full min-h-[500px] rounded-xl border border-slate-200 bg-slate-200 overflow-hidden">
      {url && <iframe title="Quotation preview" src={`${url}#view=FitH`} className="absolute inset-0 w-full h-full bg-white" />}
      {busy && (
        <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs text-slate-600 shadow">
          <Loader2 size={13} className="animate-spin" /> {url ? 'Updating preview…' : 'Building preview…'}
        </div>
      )}
      {error && <div className="absolute inset-x-4 bottom-4 z-10 rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-700">Preview failed: {error}</div>}
      {!url && !busy && !error && <div className="p-6 text-sm text-slate-500">Preview will appear here.</div>}
    </div>
  );
}
