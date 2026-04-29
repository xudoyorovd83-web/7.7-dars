// ============================================================
// src/quiz/models/question.model.ts
// ============================================================

export enum MathOperator {
  ADDITION = '+',
  SUBTRACTION = '-',
  MULTIPLICATION = '*',
}

export interface Question {
  id: number;
  operandA: number;
  operandB: number;
  operator: MathOperator;
  correctAnswer: number;
  displayText: string;
}

export interface QuestionResult {
  question: Question;
  userAnswer: number;
  isCorrect: boolean;
}
