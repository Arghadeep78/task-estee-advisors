import { io } from "socket.io-client";

const url = process.env.URL ?? "http://localhost:3000";
const clients = Number(process.env.CLIENTS ?? 50);
const duration = Number(process.env.DURATION ?? 20);

let ready = 0;
let batches = 0;
let unexpected = 0;
let latencySum = 0;

const sockets = Array.from({ length: clients }, (_, i) => {
  const s = io(url, {
    transports: ["websocket"],
    forceNew: true,
    reconnection: false,
  });

  s.once("stocks", (stocks: { symbol: string }[]) => {
    const start = (i * 3) % stocks.length;
    const wanted = stocks.slice(start, start + 10).map((x) => x.symbol);

    s.on("ticks", (batch: { ts: number; quotes: { symbol: string }[] }) => {
      batches++;
      latencySum += Date.now() - batch.ts;
      for (const q of batch.quotes) {
        if (!wanted.includes(q.symbol)) unexpected++;
      }
    });

    s.emit("subscribe", wanted, () => ready++);
  });

  return s;
});

setTimeout(() => {
  sockets.forEach((s) => s.disconnect());
  const avgMs = batches ? Math.round(latencySum / batches) : 0;
  console.log(
    `ready=${ready}/${clients} batches=${batches} avgLatency=${avgMs}ms unexpected=${unexpected}`,
  );
  if (ready !== clients || batches === 0 || unexpected > 0) process.exit(1);
}, duration * 1000);
