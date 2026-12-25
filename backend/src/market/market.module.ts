import { Module } from "@nestjs/common";
import { MarketController } from "./market.controller";
import { MarketSimulatorService } from "./market-simulator.service";

@Module({
  controllers: [MarketController],
  providers: [MarketSimulatorService],
})
export class MarketModule {}
