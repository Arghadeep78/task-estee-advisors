import { memo, useEffect, useMemo, useRef, useState } from "react";
import { useMediaQuery } from "../lib/useMediaQuery";
import type { StockInfo } from "../types";
import { ChevronDown, CloseIcon } from "./icons";

interface Props {
  stocks: StockInfo[];
  selected: string[];
  onChange: (next: string[]) => void;
}

export const StockSelect = memo(function StockSelect({
  stocks,
  selected,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const compact = useMediaQuery("(max-width: 640px)");
  const maxChips = compact ? 2 : 3;

  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stocks;
    return stocks.filter(
      (s) =>
        s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q),
    );
  }, [stocks, query]);

  useEffect(() => {
    if (!open) return;

    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (symbol: string) => {
    return onChange(
      selectedSet.has(symbol)
        ? selected.filter((s) => s !== symbol)
        : [...selected, symbol],
    );
  };

  const hidden = selected.length - maxChips;

  return (
    <div className={`select${open ? " open" : ""}`} ref={rootRef}>
      <div
        className="select-control"
        tabIndex={0}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") &&
          (e.preventDefault(), setOpen((o) => !o))
        }
      >
        <div className="chips">
          {selected.length === 0 && (
            <span className="placeholder">Choose stocks…</span>
          )}
          {selected.slice(0, maxChips).map((s) => (
            <span className="chip" key={s}>
              {s}
              <button
                type="button"
                className="chip-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(s);
                }}
              >
                <CloseIcon />
              </button>
            </span>
          ))}
          {hidden > 0 && <span className="chip chip-more">+{hidden}</span>}
        </div>
        <ChevronDown className="chevron" />
      </div>

      {open && (
        <div className="select-menu">
          <div className="select-search">
            <input
              autoFocus={!compact}
              placeholder="Search symbol or company"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              className="link-btn"
              onClick={() => onChange([])}
              disabled={!selected.length}
            >
              Clear
            </button>
          </div>
          <ul className="select-options">
            {filtered.map((s) => {
              const checked = selectedSet.has(s.symbol);
              return (
                <li
                  key={s.symbol}
                  className={checked ? "checked" : undefined}
                  onClick={() => toggle(s.symbol)}
                >
                  <span className="checkbox" />
                  <span className="opt-symbol">{s.symbol}</span>
                  <span className="opt-name">{s.name}</span>
                </li>
              );
            })}
            {filtered.length === 0 && <li className="empty">No matches</li>}
          </ul>
        </div>
      )}
    </div>
  );
});
