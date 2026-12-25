import { Controller, Get } from "@nestjs/common";
import { MarketSimulatorService } from "./market-simulator.service";

@Controller("api")
export class MarketController {
  constructor(
    private readonly market: MarketSimulatorService,
  ) {}

  @Get("stocks")
  stocks() {
    return this.market.listStocks();
  }
}
