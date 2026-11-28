// Form fields that read/write the quotation store by dotted path.
import { useRef, type ChangeEvent } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useQuotationStore } from '../../../store/quotationStore';
import { createDefaultQuotation } from '../../../data/defaultQuotation';
import { getIn } from '../../../utils/path';

const inputCls =
  'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/40';

function useVal<T>(path: string): T {
  return useQuotationStore((s) => getIn<T>(s.quotation, path));
}
function useSet() {
  return useQuotationStore((s) => s.set);
}

export function BText({ path, label, type = 'text', placeholder }: { path: string; label: string; type?: string; placeholder?: string }) {
  const value = useVal<string>(path) ?? '';
  const set = useSet();
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => set(path, e.target.value)} className={inputCls} />
    </label>
  );
}

export function BNumber({ path, label, step }: { path: string; label: string; step?: number }) {
  const value = useVal<number>(path);
  const set = useSet();
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <input
        type="number"
        step={step}
        value={Number.isNaN(value) || value === undefined ? '' : value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => set(path, parseFloat(e.target.value) || 0)}
        className={inputCls}
      />
    </label>
  );
}

export function BArea({ path, label, rows = 3, hint }: { path: string; label: string; rows?: number; hint?: string }) {
  const value = useVal<string>(path) ?? '';
  const set = useSet();
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <textarea value={value} rows={rows} onChange={(e) => set(path, e.target.value)} className={`${inputCls} resize-y`} />
      {hint && <span className="text-[11px] text-slate-400 mt-0.5 block">{hint}</span>}
    </label>
  );
}

function RowActions({ path, index, count }: { path: string; index: number; count: number }) {
  const { move, removeAt } = useQuotationStore.getState();
  return (
    <div className="flex flex-col gap-1 shrink-0">
      <button type="button" disabled={index === 0} onClick={() => move(path, index, index - 1)} className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-30" aria-label="Move up">
        <ArrowUp size={13} />
      </button>
      <button type="button" disabled={index === count - 1} onClick={() => move(path, index, index + 1)} className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-30" aria-label="Move down">
        <ArrowDown size={13} />
      </button>
      <button type="button" onClick={() => removeAt(path, index)} className="p-1 rounded text-slate-400 hover:text-red-600" aria-label="Remove">
        <Trash2 size={13} />
      </button>
    </div>
  );
}

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50">
      <Plus size={13} /> {label}
    </button>
  );
}

/** List of plain strings (each one a paragraph / bullet). */
export function BStringList({ path, label, addLabel = 'Add item', rows = 3 }: { path: string; label: string; addLabel?: string; rows?: number }) {
  const items = useVal<string[]>(path) ?? [];
  const set = useSet();
  const push = useQuotationStore((s) => s.push);
  return (
    <div className="space-y-2">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      {items.map((t, i) => (
        <div key={i} className="flex gap-2 items-start">
          <textarea value={t} rows={rows} onChange={(e) => set(`${path}.${i}`, e.target.value)} className={`${inputCls} mt-0 resize-y`} />
          <RowActions path={path} index={i} count={items.length} />
        </div>
      ))}
      <AddButton label={addLabel} onClick={() => push(path, '')} />
    </div>
  );
}

/** List of { title, text } blocks. */
export function BBlocks({ path, label, addLabel = 'Add item', rows = 3 }: { path: string; label: string; addLabel?: string; rows?: number }) {
  const items = useVal<{ title: string; text: string }[]>(path) ?? [];
  const set = useSet();
  const push = useQuotationStore((s) => s.push);
  return (
    <div className="space-y-3">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      {items.map((b, i) => (
        <div key={i} className="flex gap-2 items-start rounded-lg border border-slate-200 bg-white p-3">
          <div className="flex-1 space-y-2">
            <input value={b.title} placeholder="Title" onChange={(e) => set(`${path}.${i}.title`, e.target.value)} className={`${inputCls} mt-0 font-medium`} />
            <textarea value={b.text} rows={rows} placeholder="Text" onChange={(e) => set(`${path}.${i}.text`, e.target.value)} className={`${inputCls} mt-0 resize-y`} />
          </div>
          <RowActions path={path} index={i} count={items.length} />
        </div>
      ))}
      <AddButton label={addLabel} onClick={() => push(path, { title: '', text: '' })} />
    </div>
  );
}

export interface Column {
  key: string;
  label: string;
  type?: 'text' | 'number' | 'area' | 'select';
  options?: { value: string; label: string }[];
  width?: string;
}

/** List of flat objects edited as a grid of inputs. */
export function BTable({ path, label, columns, blank, addLabel = 'Add row' }: { path: string; label: string; columns: Column[]; blank: Record<string, unknown>; addLabel?: string }) {
  const rows = useVal<Record<string, unknown>[]>(path) ?? [];
  const set = useSet();
  const push = useQuotationStore((s) => s.push);
  return (
    <div className="space-y-2">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      {rows.map((r, i) => (
        <div key={i} className="flex gap-2 items-start">
          <div className="flex-1 grid gap-2" style={{ gridTemplateColumns: columns.map((c) => c.width ?? '1fr').join(' ') }}>
            {columns.map((c) => {
              const v = r[c.key];
              if (c.type === 'area')
                return <textarea key={c.key} rows={2} value={String(v ?? '')} placeholder={c.label} onChange={(e) => set(`${path}.${i}.${c.key}`, e.target.value)} className={`${inputCls} mt-0 resize-y`} />;
              if (c.type === 'select')
                return (
                  <select key={c.key} value={String(v ?? '')} onChange={(e) => set(`${path}.${i}.${c.key}`, e.target.value)} className={`${inputCls} mt-0`}>
                    {c.options?.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                );
              if (c.type === 'number')
                return <input key={c.key} type="number" value={Number.isNaN(v as number) ? '' : (v as number)} placeholder={c.label} onChange={(e) => set(`${path}.${i}.${c.key}`, parseFloat(e.target.value) || 0)} className={`${inputCls} mt-0`} />;
              return <input key={c.key} value={String(v ?? '')} placeholder={c.label} onChange={(e) => set(`${path}.${i}.${c.key}`, e.target.value)} className={`${inputCls} mt-0`} />;
            })}
          </div>
          <RowActions path={path} index={i} count={rows.length} />
        </div>
      ))}
      <AddButton label={addLabel} onClick={() => push(path, { ...blank })} />
    </div>
  );
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Image upload bound to a string path (data URL). "Reset" restores the built-in default image. */
export function BImage({ path, label, hint, aspect = 'h-32' }: { path: string; label: string; hint?: string; aspect?: string }) {
  const value = useVal<string>(path);
  const set = useSet();
  const ref = useRef<HTMLInputElement>(null);
  async function onFile(file?: File) {
    if (!file || !file.type.startsWith('image/')) return;
    set(path, await fileToDataUrl(file));
  }
  return (
    <div>
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <div className="mt-1 flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-2">
        <div className={`${aspect} w-40 rounded bg-slate-100 flex items-center justify-center overflow-hidden`}>
          {value ? <img src={value} alt={label} className="max-h-full max-w-full object-contain" /> : <ImagePlus size={20} className="text-slate-300" />}
        </div>
        <div className="flex flex-col gap-2">
          <button type="button" onClick={() => ref.current?.click()} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
            Upload image
          </button>
          <button type="button" onClick={() => set(path, getIn(createDefaultQuotation(), path))} className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-slate-500 hover:text-slate-800">
            <RotateCcw size={12} /> Use default
          </button>
        </div>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ''; }} />
      </div>
      {hint && <span className="text-[11px] text-slate-400 mt-0.5 block">{hint}</span>}
    </div>
  );
}

export function Row2({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>;
}
