// ============================================================
// src/main.ts
// Dastur kirish nuqtasi
// ============================================================

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BotRunnerService } from './cli/bot-runner.service';

async function bootstrap(): Promise<void> {
  // NestJS context (HTTP server o'chirilgan — faqat DI uchun)
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false, // Konsol loglarini tozaroq ko'rish uchun
  });

  const botRunner = app.get(BotRunnerService);
  await botRunner.run();

  await app.close();
  process.exit(0);
}

bootstrap().catch((err) => {
  console.error('Xatolik yuz berdi:', err);
  process.exit(1);
});
