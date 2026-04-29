// ============================================================
// src/app.module.ts
// ============================================================

import { Module } from '@nestjs/common';
import { QuizModule } from './quiz/quiz.module';
import { SessionModule } from './session/session.module';
import { BotRunnerService } from './cli/bot-runner.service';

@Module({
  imports: [QuizModule, SessionModule],
  providers: [BotRunnerService],
  exports: [BotRunnerService],
})
export class AppModule {}
