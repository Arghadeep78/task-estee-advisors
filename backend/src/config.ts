const positive = (value: string | undefined, fallback: number): number => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

export const config = {
  port: positive(process.env.PORT, 3000),
  stockCount: Math.floor(positive(process.env.STOCK_COUNT, 50)),
  tickIntervalMs: positive(process.env.TICK_INTERVAL_MS, 500),
  updateRatio: Math.min(1, positive(process.env.UPDATE_RATIO, 0.4)),
};
