import { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  formatChange,
  formatPct,
  formatPrice,
  formatVolume,
} from "../lib/format";
import { quoteStore, useQuoteField } from "../lib/quoteStore";
import type { NumericField } from "../types";
import { SortIcon } from "./icons";

type SortKey = "symbol" | "ltp" | "changePct";
type Sort = { key: SortKey; dir: 1 | -1 } | null;

const COLUMNS: { id: string; label: string; sort?: SortKey }[] = [
  { id: "symbol", label: "Symbol", sort: "symbol" },
  { id: "company", label: "Company" },
  { id: "ltp", label: "LTP", sort: "ltp" },
  { id: "change", label: "Change %", sort: "changePct" },
  { id: "chg", label: "Change" },
  { id: "high", label: "Day High" },
  { id: "low", label: "Day Low" },
  { id: "volume", label: "Volume" },
  { id: "high52", label: "52W High" },
  { id: "low52", label: "52W Low" },
  { id: "open", label: "Open" },
  { id: "prevClose", label: "Prev Close" },
];

interface LiveCellProps {
  symbol: string;
  field: NumericField;
  format: (n: number) => string;
  className?: string;
  flash?: boolean;
}

function LiveCell({ symbol, field, format, className, flash }: LiveCellProps) {
  const value = useQuoteField(symbol, field);
  const ref = useRef<HTMLTableCellElement>(null);
  const prev = useRef(value);

  useEffect(() => {
    const before = prev.current;
    prev.current = value;
    if (
      !flash ||
      before === undefined ||
      value === undefined ||
      before === value
    )
      return;

    const el = ref.current;
    if (!el) return;
    const cls = value > before ? "flash-up" : "flash-down";
    el.classList.remove("flash-up", "flash-down");
    void el.offsetWidth;
    el.classList.add(cls);
  }, [value, flash]);

  return (
    <td ref={ref} className={className}>
      {value === undefined ? "—" : format(value)}
    </td>
  );
}

function SignedCell({
  symbol,
  field,
  format,
  arrow,
}: {
  symbol: string;
  field: "change" | "changePct";
  format: (n: number) => string;
  arrow?: boolean;
}) {
  const value = useQuoteField(symbol, field);
  if (value === undefined) return <td className="c-signed">—</td>;
  const dir = value > 0 ? "up" : value < 0 ? "down" : "flat";
  return (
    <td className={`c-signed ${dir}`}>
      {arrow && dir !== "flat" && (
        <span className="arrow">{dir === "up" ? "▲" : "▼"}</span>
      )}
      {format(value)}
    </td>
  );
}

const QuoteRow = memo(function QuoteRow({
  symbol,
  name,
}: {
  symbol: string;
  name: string;
}) {
  return (
    <tr>
      <td className="c-symbol sticky s1">{symbol}</td>
      <td className="c-company sticky s2">{name}</td>
      <LiveCell
        symbol={symbol}
        field="ltp"
        format={formatPrice}
        className="c-ltp sticky s3"
        flash
      />
      <SignedCell symbol={symbol} field="changePct" format={formatPct} arrow />
      <SignedCell symbol={symbol} field="change" format={formatChange} />
      <LiveCell symbol={symbol} field="high" format={formatPrice} />
      <LiveCell symbol={symbol} field="low" format={formatPrice} />
      <LiveCell symbol={symbol} field="volume" format={formatVolume} />
      <LiveCell symbol={symbol} field="high52" format={formatPrice} />
      <LiveCell symbol={symbol} field="low52" format={formatPrice} />
      <LiveCell symbol={symbol} field="open" format={formatPrice} />
      <LiveCell symbol={symbol} field="prevClose" format={formatPrice} />
    </tr>
  );
});

function sortSymbols(symbols: string[], sort: NonNullable<Sort>): string[] {
  const value = (s: string) =>
    sort.key === "symbol"
      ? s
      : (quoteStore.get(s)?.[sort.key] ?? Number.NEGATIVE_INFINITY);
  return [...symbols].sort((a, b) => {
    const va = value(a);
    const vb = value(b);
    return (va < vb ? -1 : va > vb ? 1 : 0) * sort.dir;
  });
}

interface Props {
  symbols: string[];
  names: ReadonlyMap<string, string>;
}

export const MarketTable = memo(function MarketTable({
  symbols,
  names,
}: Props) {
  const [sort, setSort] = useState<Sort>(null);
  //keep rows still during ticks
  const ordered = useMemo(
    () => (sort ? sortSymbols(symbols, sort) : symbols),
    [symbols, sort],
  );

  const cycleSort = (key: SortKey) =>
    setSort((s) => ({ key, dir: s?.key === key && s.dir === 1 ? -1 : 1 }));

  return (
    <div className="table-scroll">
      <table className="market-table">
        <colgroup>
          {COLUMNS.map((c) => (
            <col key={c.id} className={`w-${c.id}`} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {COLUMNS.map((c, i) => (
              <th
                key={c.id}
                className={`${i < 3 ? `sticky s${i + 1}` : ""}${c.sort ? " sortable" : ""}`}
                onClick={c.sort ? () => cycleSort(c.sort!) : undefined}
              >
                <span className="th-inner">
                  {c.label}
                  {c.sort && (
                    <SortIcon
                      dir={sort && sort.key === c.sort ? sort.dir : 0}
                    />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordered.map((s) => (
            <QuoteRow key={s} symbol={s} name={names.get(s) ?? ""} />
          ))}
          {ordered.length === 0 && (
            <tr>
              <td className="empty-row" colSpan={COLUMNS.length}>
                <span>Select one or more stocks to start watching.</span>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
});
