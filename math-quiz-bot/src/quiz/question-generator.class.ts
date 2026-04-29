// ============================================================
// src/quiz/question-generator.class.ts
// Barcha savol generatsiya logikasi shu yerda
// ============================================================

import { Injectable } from '@nestjs/common';
import {
  MathOperator,
  Question,
} from './models/question.model';

@Injectable()
export class QuestionGenerator {
  private readonly QUESTIONS_PER_ROUND = 10;

  // Operator turlari va ularning konfiguratsiyasi
  private readonly OPERATOR_CONFIG: Record<
    MathOperator,
    { minA: number; maxA: number; minB: number; maxB: number }
  > = {
    [MathOperator.ADDITION]: {
      minA: 1, maxA: 50, minB: 1, maxB: 50,
    },
    [MathOperator.SUBTRACTION]: {
      minA: 10, maxA: 99, minB: 1, maxB: 9,
    },
    [MathOperator.MULTIPLICATION]: {
      minA: 2, maxA: 12, minB: 2, maxB: 12,
    },
  };

  // -------------------------------------------------------
  // Tasodifiy operator tanlash
  // -------------------------------------------------------
  private getRandomOperator(): MathOperator {
    const operators = Object.values(MathOperator);
    const index = Math.floor(Math.random() * operators.length);
    return operators[index];
  }

  // -------------------------------------------------------
  // Tasodifiy son generatsiya qilish
  // -------------------------------------------------------
  private getRandomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // -------------------------------------------------------
  // Bitta savol yaratish
  // -------------------------------------------------------
  generateQuestion(id: number): Question {
    const operator = this.getRandomOperator();
    const config = this.OPERATOR_CONFIG[operator];

    let operandA = this.getRandomInt(config.minA, config.maxA);
    let operandB = this.getRandomInt(config.minB, config.maxB);

    // Ayirish amalida manfiy javob bo'lmasligi uchun
    if (operator === MathOperator.SUBTRACTION && operandB > operandA) {
      [operandA, operandB] = [operandB, operandA];
    }

    const correctAnswer = this.calculate(operandA, operandB, operator);

    return {
      id,
      operandA,
      operandB,
      operator,
      correctAnswer,
      displayText: `${operandA} ${operator} ${operandB} = ?`,
    };
  }

  // -------------------------------------------------------
  // 10 ta savol to'plamini generatsiya qilish
  // -------------------------------------------------------
  generateRound(): Question[] {
    return Array.from({ length: this.QUESTIONS_PER_ROUND }, (_, i) =>
      this.generateQuestion(i + 1),
    );
  }

  // -------------------------------------------------------
  // Matematik hisoblash
  // -------------------------------------------------------
  calculate(a: number, b: number, operator: MathOperator): number {
    switch (operator) {
      case MathOperator.ADDITION:
        return a + b;
      case MathOperator.SUBTRACTION:
        return a - b;
      case MathOperator.MULTIPLICATION:
        return a * b;
      default:
        throw new Error(`Noma'lum operator: ${operator}`);
    }
  }

  // -------------------------------------------------------
  // Javobni tekshirish
  // -------------------------------------------------------
  checkAnswer(question: Question, userAnswer: number): boolean {
    return userAnswer === question.correctAnswer;
  }

  get questionsPerRound(): number {
    return this.QUESTIONS_PER_ROUND;
  }
}
