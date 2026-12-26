import { useCallback, useEffect, useMemo, useState } from "react";
import { Header } from "./components/Header";
import { MarketTable } from "./components/MarketTable";
import { StockSelect } from "./components/StockSelect";
import { useMarketFeed } from "./lib/useMarketFeed";

const STORAGE_KEY = "market-watch:selected";

const DEFAULT_SELECTION = [
  "RELIANCE",
  "TCS",
  "HDFCBANK",
  "INFY",
  "ICICIBANK",
  "SBIN",
  "BHARTIARTL",
  "ITC",
  "KOTAKBANK",
];

function loadSelection(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (Array.isArray(saved)) return saved.filter((s) => typeof s === "string");
  } catch {}

  return DEFAULT_SELECTION;
}

export default function App() {
  const [selected, setSelected] = useState<string[]>(loadSelection);
  const { status, stocks, refresh } = useMarketFeed(selected);

  const names = useMemo(
    () => new Map(stocks.map((s) => [s.symbol, s.name])),
    [stocks],
  );

  useEffect(
    () => localStorage.setItem(STORAGE_KEY, JSON.stringify(selected)),
    [selected],
  );

  const onChange = useCallback((next: string[]) => setSelected(next), []);

  return (
    <div className="page">
      <main className="card">
        <Header status={status} onRefresh={refresh} />
        <section className="toolbar">
          <span className="toolbar-label">Select Stocks</span>
          <StockSelect
            stocks={stocks}
            selected={selected}
            onChange={onChange}
          />
        </section>
        <MarketTable symbols={selected} names={names} />
      </main>
    </div>
  );
}
