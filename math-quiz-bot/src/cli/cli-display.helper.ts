// ============================================================
// src/cli/cli-display.helper.ts
// Konsol chiqish formatlash uchun yordamchi
// ============================================================

import { RoundSummary } from '../quiz/quiz.service';
import { QuestionResult } from '../quiz/models/question.model';

export class CliDisplay {
  // -------------------------------------------------------
  // Separator chiziq
  // -------------------------------------------------------
  static separator(char = '─', length = 45): void {
    console.log(char.repeat(length));
  }

  // -------------------------------------------------------
  // Dastur sarlavhasi
  // -------------------------------------------------------
  static showBanner(): void {
    this.separator('═');
    console.log('   🧮  MATEMATIK QUIZ BOT  |  NestJS  🧮');
    this.separator('═');
    console.log();
  }

  // -------------------------------------------------------
  // Round boshlanishi xabari
  // -------------------------------------------------------
  static showRoundStart(roundNumber: number): void {
    console.log();
    this.separator();
    console.log(`  📋  ${roundNumber}-ROUND BOSHLANDI`);
    this.separator();
    console.log();
  }

  // -------------------------------------------------------
  // Savol ko'rsatish
  // -------------------------------------------------------
  static showQuestion(questionNumber: number, total: number, displayText: string): void {
    console.log(`  Savol ${questionNumber}/${total}:  ${displayText}`);
  }

  // -------------------------------------------------------
  // To'g'ri/noto'g'ri feedback
  // -------------------------------------------------------
  static showAnswerFeedback(isCorrect: boolean, correctAnswer: number): void {
    if (isCorrect) {
      console.log(`  ✅  To'g'ri!\n`);
    } else {
      console.log(`  ❌  Noto'g'ri! To'g'ri javob: ${correctAnswer}\n`);
    }
  }

  // -------------------------------------------------------
  // Round yakuniy natija
  // -------------------------------------------------------
  static showRoundSummary(summary: RoundSummary, feedbackMsg: string): void {
    console.log();
    this.separator('═');
    console.log(`  📊  ${summary.roundNumber}-ROUND NATIJASI`);
    this.separator('═');
    console.log(`  ✅  To'g'ri javoblar  : ${summary.correctAnswers} / ${summary.totalQuestions}`);
    console.log(`  ❌  Noto'g'ri javoblar: ${summary.wrongAnswers} / ${summary.totalQuestions}`);
    console.log(`  📈  Aniqlik           : ${summary.accuracyPercent}%`);
    this.separator();
    console.log(`  ${feedbackMsg}`);
    this.separator('═');
  }

  // -------------------------------------------------------
  // Savol tarixi (round ichida)
  // -------------------------------------------------------
  static showRoundHistory(results: QuestionResult[]): void {
    console.log('\n  📜  Javoblar tarixi:');
    this.separator();
    results.forEach((r) => {
      const icon = r.isCorrect ? '✅' : '❌';
      const answerInfo = r.isCorrect
        ? `Sizning: ${r.userAnswer}`
        : `Sizning: ${r.userAnswer}  |  To'g'ri: ${r.question.correctAnswer}`;
      console.log(`  ${icon}  ${r.question.displayText}  →  ${answerInfo}`);
    });
    this.separator();
  }

  // -------------------------------------------------------
  // Jami statistika (session tugaganda)
  // -------------------------------------------------------
  static showOverallStats(stats: {
    totalRounds: number;
    totalQuestions: number;
    totalCorrect: number;
    totalWrong: number;
  }): void {
    console.log();
    this.separator('═');
    console.log('  🏁  SESSION YAKUNLANDI — JAMI STATISTIKA');
    this.separator('═');
    console.log(`  🔄  Jami roundlar      : ${stats.totalRounds}`);
    console.log(`  📝  Jami savollar      : ${stats.totalQuestions}`);
    console.log(`  ✅  To'g'ri javoblar   : ${stats.totalCorrect}`);
    console.log(`  ❌  Noto'g'ri javoblar : ${stats.totalWrong}`);
    if (stats.totalQuestions > 0) {
      const pct = Math.round((stats.totalCorrect / stats.totalQuestions) * 100);
      console.log(`  📈  Umumiy aniqlik     : ${pct}%`);
    }
    this.separator('═');
    console.log('  👋  O\'yin tugadi. Qaytib keling!');
    this.separator('═');
    console.log();
  }

  // -------------------------------------------------------
  // Noto'g'ri kiritish xabari
  // -------------------------------------------------------
  static showInvalidInput(): void {
    console.log("  ⚠️   Iltimos, son kiriting (masalan: 5)");
  }

  // -------------------------------------------------------
  // Davom etish so'rovi
  // -------------------------------------------------------
  static showContinuePrompt(): void {
    console.log('\n  Yana o\'ynashni xohlaysizmi? (ha / yo\'q):');
  }
}
