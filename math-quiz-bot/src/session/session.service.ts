// ============================================================
// src/session/session.service.ts
// Foydalanuvchi sessiyasini boshqaruvchi service
// ============================================================

import { Injectable } from '@nestjs/common';
import { Session, SessionStatus } from './models/session.model';
import { QuestionResult } from '../quiz/models/question.model';

// uuid o'rniga oddiy generator ishlatamiz (tashqi dependency siz)
function generateId(): string {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

@Injectable()
export class SessionService {
  private sessions: Map<string, Session> = new Map();

  // -------------------------------------------------------
  // Yangi session yaratish
  // -------------------------------------------------------
  createSession(): Session {
    const session: Session = {
      id: generateId(),
      status: SessionStatus.ACTIVE,
      results: [],
      roundNumber: 1,
    };
    this.sessions.set(session.id, session);
    return session;
  }

  // -------------------------------------------------------
  // Session olish
  // -------------------------------------------------------
  getSession(sessionId: string): Session | undefined {
    return this.sessions.get(sessionId);
  }

  // -------------------------------------------------------
  // Natija qo'shish
  // -------------------------------------------------------
  addResult(sessionId: string, result: QuestionResult): void {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`Session topilmadi: ${sessionId}`);
    session.results.push(result);
  }

  // -------------------------------------------------------
  // Round natijalarini olish (faqat joriy round uchun)
  // -------------------------------------------------------
  getCurrentRoundResults(
    sessionId: string,
    questionsPerRound: number,
  ): QuestionResult[] {
    const session = this.sessions.get(sessionId);
    if (!session) return [];
    // Oxirgi N ta natijani qaytaramiz
    return session.results.slice(-questionsPerRound);
  }

  // -------------------------------------------------------
  // Yangi round boshlash
  // -------------------------------------------------------
  startNewRound(sessionId: string): void {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`Session topilmadi: ${sessionId}`);
    session.roundNumber += 1;
    session.status = SessionStatus.ACTIVE;
  }

  // -------------------------------------------------------
  // Session tugatish
  // -------------------------------------------------------
  terminateSession(sessionId: string): void {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.status = SessionStatus.TERMINATED;
    }
  }

  // -------------------------------------------------------
  // Jami statistika (barcha roundlar)
  // -------------------------------------------------------
  getOverallStats(sessionId: string): {
    totalRounds: number;
    totalQuestions: number;
    totalCorrect: number;
    totalWrong: number;
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { totalRounds: 0, totalQuestions: 0, totalCorrect: 0, totalWrong: 0 };
    }
    const totalQuestions = session.results.length;
    const totalCorrect = session.results.filter((r) => r.isCorrect).length;
    return {
      totalRounds: session.roundNumber,
      totalQuestions,
      totalCorrect,
      totalWrong: totalQuestions - totalCorrect,
    };
  }
}
