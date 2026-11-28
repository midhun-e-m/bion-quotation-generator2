// Tiny immutable path helpers used by the store and the bound form fields.
// Paths look like "customer.name" or "bom.items.2.qty".

export function getIn<T = unknown>(obj: unknown, path: string): T {
  let cur: unknown = obj;
  for (const key of path.split('.')) {
    if (cur === null || cur === undefined) return undefined as T;
    cur = (cur as Record<string, unknown>)[key];
  }
  return cur as T;
}

export function setIn<T>(obj: T, path: string, value: unknown): T {
  const keys = path.split('.');
  const walk = (node: unknown, i: number): unknown => {
    const key = keys[i];
    const clone: unknown = Array.isArray(node) ? [...node] : { ...(node as object) };
    const rec = clone as Record<string, unknown>;
    rec[key] = i === keys.length - 1 ? value : walk(rec[key], i + 1);
    return clone;
  };
  return walk(obj, 0) as T;
}
