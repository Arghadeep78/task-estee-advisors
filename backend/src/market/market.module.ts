import { Module } from "@nestjs/common";
import { MarketController } from "./market.controller";
import { MarketGateway } from "./market.gateway";
import { MarketSimulatorService } from "./market-simulator.service";
import { SubscriptionRegistry } from "./subscription.registry";

@Module({
  controllers: [MarketController],
  providers: [MarketSimulatorService, SubscriptionRegistry, MarketGateway],
})
export class MarketModule {}
