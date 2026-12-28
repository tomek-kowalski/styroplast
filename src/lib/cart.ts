import type { CartLine } from "@/types";

const KEY = "styroplast-koszyk";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const isLine = (l: unknown): l is CartLine => {
  const x = l as Partial<CartLine> | null;
  return !!x && typeof x.slug === "string" && typeof x.name === "string" && Number.isFinite(x.price) && Number.isFinite(x.quantity) && Number.isFinite(x.step);
};

function read() {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    lines = Array.isArray(parsed) ? parsed.filter(isLine) : EMPTY;
  } catch {
    lines = EMPTY;
  }
  loaded = true;
}
function commit(next: CartLine[]) {
  lines = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Private mode: the cart lives until reload. */ }
  listeners.forEach((l) => l());
}
const same = (a: Pick<CartLine, "slug" | "variant">, b: Pick<CartLine, "slug" | "variant">) => a.slug === b.slug && a.variant === b.variant;
/** Rounds up to the pack size the shop sells in. */
export const toStep = (quantity: number, step: number) => Math.min(9999, Math.max(step, Math.ceil((Number.isFinite(quantity) ? quantity : step) / step) * step));

export const cart = {
  subscribe(listener: () => void) {
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) { read(); listener(); } };
    listeners.add(listener);
    window.addEventListener("storage", onStorage);
    return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
  },
  getSnapshot() { if (!loaded) read(); return lines; },
  getServerSnapshot: () => EMPTY,
  add(line: CartLine) {
    const current = cart.getSnapshot();
    const hit = current.find((l) => same(l, line));
    commit(hit ? current.map((l) => (l === hit ? { ...l, quantity: toStep(l.quantity + line.quantity, l.step) } : l)) : [...current, line]);
  },
  setQuantity(line: CartLine, quantity: number) { commit(cart.getSnapshot().map((l) => (same(l, line) ? { ...l, quantity: toStep(quantity, l.step) } : l))); },
  remove(line: CartLine) { commit(cart.getSnapshot().filter((l) => !same(l, line))); },
  clear() { commit([]); },
};
export const subtotal = (all: CartLine[]) => all.reduce((sum, l) => sum + Math.round(l.price * l.quantity), 0);
