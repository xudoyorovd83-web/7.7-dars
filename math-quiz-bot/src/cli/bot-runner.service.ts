// ============================================================
// src/cli/bot-runner.service.ts
// Quiz o'yinini boshqaruvchi asosiy orchestrator
// ============================================================

import { Injectable } from '@nestjs/common';
import * as readline from 'readline';
import { QuizService } from '../quiz/quiz.service';
import { SessionService } from '../session/session.service';
import { CliDisplay } from './cli-display.helper';
import { Question } from '../quiz/models/question.model';

@Injectable()
export class BotRunnerService {
  private rl: readline.Interface;

  constructor(
    private readonly quizService: QuizService,
    private readonly sessionService: SessionService,
  ) {}

  // -------------------------------------------------------
  // Bot ishga tushirish
  // -------------------------------------------------------
  async run(): Promise<void> {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    CliDisplay.showBanner();

    const session = this.sessionService.createSession();
    console.log(`  Session ID: ${session.id}`);

    await this.runGameLoop(session.id);

    // Jami statistika
    const overallStats = this.sessionService.getOverallStats(session.id);
    CliDisplay.showOverallStats(overallStats);

    this.rl.close();
  }

  // -------------------------------------------------------
  // Asosiy o'yin davri (round → davom etish → yangi round)
  // -------------------------------------------------------
  private async runGameLoop(sessionId: string): Promise<void> {
    let continueGame = true;

    while (continueGame) {
      const session = this.sessionService.getSession(sessionId);
      CliDisplay.showRoundStart(session.roundNumber);

      // Round o'tkazish
      await this.runRound(sessionId);

      // Natijalarni ko'rsatish
      const results = this.sessionService.getCurrentRoundResults(
        sessionId,
        this.quizService.questionsPerRound,
      );
      const summary = this.quizService.calculateRoundSummary(
        results,
        session.roundNumber,
      );
      const feedback = this.quizService.getFeedbackMessage(summary.accuracyPercent);

      CliDisplay.showRoundSummary(summary, feedback);
      CliDisplay.showRoundHistory(results);

      // Davom etish so'rovi
      continueGame = await this.askToContinue();

      if (continueGame) {
        this.sessionService.startNewRound(sessionId);
      } else {
        this.sessionService.terminateSession(sessionId);
      }
    }
  }

  // -------------------------------------------------------
  // Bitta round (10 ta savol)
  // -------------------------------------------------------
  private async runRound(sessionId: string): Promise<void> {
    const questions = this.quizService.startNewRound();

    for (const question of questions) {
      const result = await this.askQuestion(question);
      CliDisplay.showAnswerFeedback(result.isCorrect, question.correctAnswer);
      this.sessionService.addResult(sessionId, result);
    }
  }

  // -------------------------------------------------------
  // Bitta savol berish va javob olish
  // -------------------------------------------------------
  private async askQuestion(
    question: Question,
  ): Promise<ReturnType<QuizService['evaluateAnswer']>> {
    const total = this.quizService.questionsPerRound;

    while (true) {
      CliDisplay.showQuestion(question.id, total, question.displayText);
      const rawInput = await this.readLine('  Javob: ');
      const parsed = parseInt(rawInput.trim(), 10);

      if (isNaN(parsed)) {
        CliDisplay.showInvalidInput();
        continue;
      }

      return this.quizService.evaluateAnswer(question, parsed);
    }
  }

  // -------------------------------------------------------
  // Davom etish so'rovi
  // -------------------------------------------------------
  private async askToContinue(): Promise<boolean> {
    while (true) {
      CliDisplay.showContinuePrompt();
      const input = (await this.readLine('  > ')).trim().toLowerCase();

      if (['ha', 'h', 'yes', 'y', '1'].includes(input)) return true;
      if (["yo'q", 'yoq', 'n', 'no', '0'].includes(input)) return false;

      console.log("  ⚠️   Iltimos 'ha' yoki 'yo'q' kiriting.");
    }
  }

  // -------------------------------------------------------
  // Readline promisify
  // -------------------------------------------------------
  private readLine(prompt: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(prompt, (answer) => resolve(answer));
    });
  }
}
