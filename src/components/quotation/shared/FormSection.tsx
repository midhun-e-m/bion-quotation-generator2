import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  defaultOpen?: boolean;
  /** Smaller, nested variant used inside a section. */
  nested?: boolean;
}

export default function FormSection({ title, description, children, defaultOpen = false, nested = false }: FormSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={nested ? 'rounded-lg border border-slate-200 bg-slate-50/60' : 'bg-white rounded-xl border border-slate-200 shadow-sm'}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between text-left ${nested ? 'px-4 py-3' : 'px-5 py-4'} ${open ? 'border-b border-slate-100' : ''}`}
      >
        <span>
          <h3 className={`${nested ? 'text-xs' : 'text-sm'} font-semibold tracking-wide text-slate-800 uppercase`}>{title}</h3>
          {description && <p className="text-xs text-slate-500 mt-1 normal-case font-normal">{description}</p>}
        </span>
        <ChevronDown size={16} className={`text-slate-400 transition-transform shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className={`${nested ? 'p-4' : 'p-5'} space-y-4`}>{children}</div>}
    </section>
  );
}
