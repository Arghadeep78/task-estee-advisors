import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { config } from "../config";
import { Quote, StockInfo } from "./quote.types";
import { buildUniverse } from "./stock-universe";

const MAX_MOVE = 0.004;
const MEAN_REVERSION = 0.03;

//0.05 price step
const tick = (p: number) => Math.round(p * 20) / 20;
const round2 = (n: number) => Math.round(n * 100) / 100;

@Injectable()
export class MarketSimulatorService implements OnModuleInit, OnModuleDestroy {
  private readonly listeners = new Set<(changed: Quote[]) => void>();
  private readonly quotes = new Map<string, Quote>();
  private readonly stocks: StockInfo[];
  private timer?: NodeJS.Timeout;

  constructor() {
    const universe = buildUniverse(config.stockCount);

    this.stocks = universe.map(({ symbol, name }) => ({ symbol, name }));
    for (const { symbol, name, price } of universe) {
      const prevClose = tick(price);
      const open = tick(prevClose * (1 + (Math.random() * 2 - 1) * 0.005));
      const change = round2(open - prevClose);

      this.quotes.set(symbol, {
        symbol,
        name,
        ltp: open,
        change,
        changePct: round2((change / prevClose) * 100),
        high: open,
        low: open,
        volume: Math.round(1e6 + Math.random() * 12e6),
        high52: tick(prevClose * (1.1 + Math.random() * 0.15)),
        low52: tick(prevClose * (0.8 + Math.random() * 0.06)),
        open,
        prevClose,
      });
    }
  }

  onModuleInit() {
    this.timer = setInterval(() => this.step(), config.tickIntervalMs);
  }

  onModuleDestroy() {
    clearInterval(this.timer);
    this.listeners.clear();
  }

  onTick(listener: (changed: Quote[]) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  listStocks(): StockInfo[] {
    return this.stocks;
  }

  has(symbol: string): boolean {
    return this.quotes.has(symbol);
  }

  getQuotes(symbols: Iterable<string>): Quote[] {
    const out: Quote[] = [];
    for (const s of symbols) {
      const q = this.quotes.get(s);
      if (q) out.push(q);
    }
    return out;
  }

  private step() {
    const changed: Quote[] = [];

    for (const q of this.quotes.values()) {
      if (Math.random() > config.updateRatio) continue;
      const next = this.move(q);
      if (next) {
        this.quotes.set(q.symbol, next);
        changed.push(next);
      }
    }

    if (changed.length) {
      for (const listener of this.listeners) {
        listener(changed);
      }
    }
  }

  private move(q: Quote): Quote | null {
    const close = q.prevClose;
    //drift back toward prev close
    const drift =
      (Math.random() * 2 - 1) * MAX_MOVE - (q.ltp / close - 1) * MEAN_REVERSION;
    const ltp = Math.max(0.05, tick(q.ltp * (1 + drift)));
    if (ltp === q.ltp) return null;
    const change = round2(ltp - close);
    return {
      ...q,
      ltp,
      change,
      changePct: round2((change / close) * 100),
      high: Math.max(q.high, ltp),
      low: Math.min(q.low, ltp),
      volume: q.volume + Math.round(Math.random() * 5000),
      high52: Math.max(q.high52, ltp),
      low52: Math.min(q.low52, ltp),
    };
  }
}
