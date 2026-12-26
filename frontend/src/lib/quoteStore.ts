import { useSyncExternalStore } from "react";
import type { NumericField, Quote } from "../types";

type Listener = () => void;

//kept outside react state
class QuoteStore {
  private quotes = new Map<string, Quote>();
  private active = new Set<string>();
  private symbolListeners = new Map<string, Set<Listener>>();

  setActive(symbols: string[]) {
    this.active = new Set(symbols);
    for (const s of this.quotes.keys())
      if (!this.active.has(s)) this.quotes.delete(s);
  }

  apply(quotes: Quote[]) {
    for (const q of quotes) {
      //ignore late ticks
      if (!this.active.has(q.symbol)) continue;
      this.quotes.set(q.symbol, q);
      this.symbolListeners.get(q.symbol)?.forEach((l) => l());
    }
  }

  get(symbol: string): Quote | undefined {
    return this.quotes.get(symbol);
  }

  subscribe(symbol: string, listener: Listener): () => void {
    let set = this.symbolListeners.get(symbol);
    if (!set) this.symbolListeners.set(symbol, (set = new Set()));
    set.add(listener);
    return () => {
      set!.delete(listener);
      if (!set!.size) this.symbolListeners.delete(symbol);
    };
  }
}

export const quoteStore = new QuoteStore();

//one subscription per cell
export function useQuoteField(
  symbol: string,
  field: NumericField,
): number | undefined {
  return useSyncExternalStore(
    (cb) => quoteStore.subscribe(symbol, cb),
    () => quoteStore.get(symbol)?.[field],
  );
}
