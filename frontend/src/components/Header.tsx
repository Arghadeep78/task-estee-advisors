import { memo, useEffect, useRef, useState } from "react";
import { formatDate, formatTime } from "../lib/format";
import type { ConnectionStatus } from "../types";
import { LogoIcon, RefreshIcon } from "./icons";

const STATUS_LABEL: Record<ConnectionStatus, string> = {
  live: "Live",
  connecting: "Connecting",
  offline: "Offline",
};

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);

    return () => clearInterval(id);
  }, []);
  return (
    <time className="clock" dateTime={now.toISOString()}>
      <span className="clock-date">{formatDate(now)}</span>
      <span>{formatTime(now)}</span>
    </time>
  );
}

interface Props {
  status: ConnectionStatus;
  onRefresh: () => void;
}

export const Header = memo(function Header({ status, onRefresh }: Props) {
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleRefresh = () => {
    setSpinning(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSpinning(false), 600);
    onRefresh();
  };

  return (
    <header className="header">
      <div className="brand">
        <LogoIcon className="logo" />
        <h1>Market Watch</h1>
      </div>
      <div className="header-right">
        <span className={`status status-${status}`}>
          <i className="status-dot" />
          {STATUS_LABEL[status]}
        </span>
        <span className="divider" />
        <Clock />
        <button
          type="button"
          className="icon-btn"
          onClick={handleRefresh}
        >
          <RefreshIcon className={spinning ? "spin" : undefined} />
        </button>
      </div>
    </header>
  );
});
