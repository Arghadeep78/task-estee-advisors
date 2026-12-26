export interface StockInfo {
  symbol: string;
  name: string;
}

export interface Quote extends StockInfo {
  ltp: number;
  change: number;
  changePct: number;
  high: number;
  low: number;
  volume: number;
  high52: number;
  low52: number;
  open: number;
  prevClose: number;
}

export interface TickBatch {
  ts: number;
  quotes: Quote[];
}

export type NumericField = Exclude<keyof Quote, "symbol" | "name">;
export type ConnectionStatus = "connecting" | "live" | "offline";
