# Market Watch

Live stock price table. Pick your stocks and watch the prices move. React with Vite in front, NestJS behind, prices over WebSockets.

## How to run

Node.js 20 or newer. Two terminals.

```bash
cd backend && npm install && npm run start:dev
```

```bash
cd frontend && npm install && npm run dev
```

Open http://localhost:5173

To change the number of stocks or how often prices update, see backend/src/config.ts.

## Architecture choices

- WebSockets (Socket.IO) over polling: the server sends prices to each client over one long-lived connection. When someone subscribes, we check the symbols are valid and send back the snapshot through an ack.
- A simple subscription map: SubscriptionRegistry holds a client -> symbols Map. That makes updates and cleanup on disconnect simple, and fan-out stays quick at this size.
- Batching per client: on every tick, each client gets one ticks event with the stocks they follow that changed.
- Prices kept outside React: quotes live in quoteStore, read through useSyncExternalStore, so a tick only re-renders the cells that changed.
- Hand-built table: no table library. The first three columns are sticky with CSS and rows only sort when you click, so they do not jump around while prices move.
- Feed kept separate: MarketSimulatorService offers a simple onTick listener. The gateway does not depend on where prices come from.

## Assumptions

- made up prices, in rupees
- no login, no database, restart resets prices
- selected stocks saved in the browser
- one backend server is enough

## Load test

With backend running:

```bash
cd backend && npm run loadtest
```

Runs 50 users for 20 seconds and checks nobody gets a stock they did not pick. On my Apple M2, average delay about 4 milliseconds (9 with 200 users).

## Limitations

- stock data types written twice, backend and frontend
- more than one server needs extra work
- mobile checked at 320 and 390 pixels wide
