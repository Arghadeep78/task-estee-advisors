import { useCallback, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import type { ConnectionStatus, Quote, StockInfo, TickBatch } from "../types";
import { quoteStore } from "./quoteStore";

const WS_URL = import.meta.env.VITE_WS_URL ?? "http://localhost:3000";

//one shared connection
const socket = io(WS_URL, { transports: ["websocket"], autoConnect: false });

export function useMarketFeed(selected: string[]) {
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [stocks, setStocks] = useState<StockInfo[]>([]);
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const sync = useCallback(() => {
    if (!socket.connected) return;
    socket.emit("subscribe", selectedRef.current, (snapshot: Quote[]) => {
      quoteStore.apply(snapshot);
    });
  }, []);

  useEffect(() => {
    //resubscribe on reconnect
    const onConnect = () => {
      setStatus("live");
      sync();
    };
    const onDisconnect = () => {
      setStatus("offline");
    };
    const onTicks = (batch: TickBatch) => {
      quoteStore.apply(batch.quotes);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onDisconnect);
    socket.on("stocks", setStocks);
    socket.on("ticks", onTicks);
    socket.connect();
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onDisconnect);
      socket.off("stocks", setStocks);
      socket.off("ticks", onTicks);
      socket.disconnect();
    };
  }, [sync]);

  useEffect(() => {
    quoteStore.setActive(selected);
    sync();
  }, [selected, sync]);

  const refresh = useCallback(() => {
    if (socket.connected) sync();
    else socket.connect();
  }, [sync]);

  return { status, stocks, refresh };
}
