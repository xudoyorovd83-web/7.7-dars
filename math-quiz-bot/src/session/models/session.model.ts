// ============================================================
// src/session/models/session.model.ts
// ============================================================

import { QuestionResult } from '../../quiz/models/question.model';

export enum SessionStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  TERMINATED = 'TERMINATED',
}

export interface SessionStats {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracyPercent: number;
}

export interface Session {
  id: string;
  status: SessionStatus;
  results: QuestionResult[];
  roundNumber: number;
}
