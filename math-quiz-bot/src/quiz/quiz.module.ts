// ============================================================
// src/quiz/quiz.module.ts
// ============================================================

import { Module } from '@nestjs/common';
import { QuizService } from './quiz.service';
import { QuestionGenerator } from './question-generator.class';

@Module({
  providers: [QuizService, QuestionGenerator],
  exports: [QuizService],
})
export class QuizModule {}
