import "reflect-metadata";
import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { config } from "./config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({ origin: "*" });
  app.enableShutdownHooks();

  await app.listen(config.port);
  Logger.log(
    `Market Watch backend on :${config.port} (${config.stockCount} stocks, tick every ${config.tickIntervalMs}ms)`,
    "Bootstrap",
  );
}

bootstrap();
