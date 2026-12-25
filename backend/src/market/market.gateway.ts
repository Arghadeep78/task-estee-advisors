import { OnModuleDestroy } from "@nestjs/common";
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { MarketSimulatorService } from "./market-simulator.service";
import { Quote } from "./quote.types";
import { SubscriptionRegistry } from "./subscription.registry";

@WebSocketGateway({ cors: { origin: "*" } })
export class MarketGateway
  implements
    OnGatewayInit,
    OnGatewayConnection,
    OnGatewayDisconnect,
    OnModuleDestroy
{
  @WebSocketServer() private server!: Server;

  private unsubscribeTicks?: () => void;

  constructor(
    private readonly market: MarketSimulatorService,
    private readonly registry: SubscriptionRegistry,
  ) {}

  afterInit() {
    this.unsubscribeTicks = this.market.onTick((changed) =>
      this.fanOut(changed),
    );
  }

  onModuleDestroy() {
    this.unsubscribeTicks?.();
  }

  handleConnection(client: Socket) {
    client.emit("stocks", this.market.listStocks());
  }

  handleDisconnect(client: Socket) {
    this.registry.removeClient(client.id);
  }

  @SubscribeMessage("subscribe")
  onSubscribe(
    @ConnectedSocket() client: Socket,
    @MessageBody() body: unknown,
  ): Quote[] {
    //untrusted input
    const symbols = Array.isArray(body)
      ? [
          ...new Set(
            body.filter(
              (s): s is string => typeof s === "string" && this.market.has(s),
            ),
          ),
        ]
      : [];
    //ack returns a snapshot
    this.registry.set(client.id, symbols);
    return this.market.getQuotes(symbols);
  }

  //one batch per client
  private fanOut(changed: Quote[]) {
    const ts = Date.now();
    for (const [id, symbols] of this.registry.entries()) {
      const quotes = changed.filter((q) => symbols.has(q.symbol));
      if (quotes.length) {
        this.server.to(id).emit("ticks", { ts, quotes });
      }
    }
  }
}
