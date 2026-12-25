import { Controller, Get } from "@nestjs/common";
import { MarketSimulatorService } from "./market-simulator.service";
import { SubscriptionRegistry } from "./subscription.registry";

@Controller("api")
export class MarketController {
  constructor(
    private readonly market: MarketSimulatorService,
    private readonly registry: SubscriptionRegistry,
  ) {}

  @Get("stocks")
  stocks() {
    return this.market.listStocks();
  }

  @Get("stats")
  stats() {
    return {
      ...this.registry.stats(),
      memoryMb: Math.round(process.memoryUsage().rss / 1e6),
    };
  }
}
