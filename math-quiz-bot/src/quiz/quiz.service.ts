// ============================================================
// src/quiz/quiz.service.ts
// Quiz o'yin logikasini boshqaruvchi service
// ============================================================

import { Injectable } from '@nestjs/common';
import { QuestionGenerator } from './question-generator.class';
import { Question, QuestionResult } from './models/question.model';

export interface RoundSummary {
  roundNumber: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracyPercent: number;
  results: QuestionResult[];
}

@Injectable()
export class QuizService {
  constructor(private readonly questionGenerator: QuestionGenerator) {}

  // -------------------------------------------------------
  // Yangi round uchun savollar to'plami
  // -------------------------------------------------------
  startNewRound(): Question[] {
    return this.questionGenerator.generateRound();
  }

  // -------------------------------------------------------
  // Foydalanuvchi javobini tekshirish
  // -------------------------------------------------------
  evaluateAnswer(question: Question, userAnswer: number): QuestionResult {
    const isCorrect = this.questionGenerator.checkAnswer(question, userAnswer);
    return {
      question,
      userAnswer,
      isCorrect,
    };
  }

  // -------------------------------------------------------
  // Round natijalarini hisoblash
  // -------------------------------------------------------
  calculateRoundSummary(
    results: QuestionResult[],
    roundNumber: number,
  ): RoundSummary {
    const totalQuestions = results.length;
    const correctAnswers = results.filter((r) => r.isCorrect).length;
    const wrongAnswers = totalQuestions - correctAnswers;
    const accuracyPercent =
      totalQuestions > 0
        ? Math.round((correctAnswers / totalQuestions) * 100)
        : 0;

    return {
      roundNumber,
      totalQuestions,
      correctAnswers,
      wrongAnswers,
      accuracyPercent,
      results,
    };
  }

  // -------------------------------------------------------
  // Feedback xabari — natijaga qarab
  // -------------------------------------------------------
  getFeedbackMessage(accuracyPercent: number): string {
    if (accuracyPercent === 100) return "🏆 Mukammal! Barcha javoblar to'g'ri!";
    if (accuracyPercent >= 80) return '🌟 Ajoyib natija! Davom eting!';
    if (accuracyPercent >= 60) return '👍 Yaxshi! Biroz ko\'proq mashq qiling.';
    if (accuracyPercent >= 40) return '💪 O\'rtacha. Ko\'proq amaliyot kerak.';
    return '📚 Matematikani ko\'proq o\'rganing. Berilmang!';
  }

  get questionsPerRound(): number {
    return this.questionGenerator.questionsPerRound;
  }
}
