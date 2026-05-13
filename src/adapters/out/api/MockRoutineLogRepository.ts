import { v4 as uuid } from 'uuid'
import type { RoutineLog, CreateRoutineLogInput } from '@/core/domain/entities/RoutineLog'
import type { RoutineLogRepositoryPort } from '@/core/domain/ports/out/RoutineLogRepositoryPort'

const today = new Date().toISOString().slice(0, 10)

// 2026-05 월별 통계용 과거 데이터 (days 1~12)
function makeLog(id: string, routineId: string, userId: string, date: string, isDone = true): RoutineLog {
  return { id, routineId, userId, date, isDone, completedAt: isDone ? `${date}T09:00:00Z` : undefined }
}

const historicalLogs: RoutineLog[] = [
  // 5/1 - r1,r2 완료
  makeLog('log-h-01', 'r-1', 'user-1', '2026-05-01'),
  makeLog('log-h-02', 'r-2', 'user-1', '2026-05-01'),
  // 5/2 - r1,r2,r3 완료
  makeLog('log-h-03', 'r-1', 'user-1', '2026-05-02'),
  makeLog('log-h-04', 'r-2', 'user-1', '2026-05-02'),
  makeLog('log-h-05', 'r-3', 'user-1', '2026-05-02'),
  // 5/3 - 전부 완료
  makeLog('log-h-06', 'r-1', 'user-1', '2026-05-03'),
  makeLog('log-h-07', 'r-2', 'user-1', '2026-05-03'),
  makeLog('log-h-08', 'r-3', 'user-1', '2026-05-03'),
  makeLog('log-h-09', 'r-4', 'user-1', '2026-05-03'),
  // 5/4 - 쉬는 날 (없음)
  // 5/5 - r1,r2
  makeLog('log-h-10', 'r-1', 'user-1', '2026-05-05'),
  makeLog('log-h-11', 'r-2', 'user-1', '2026-05-05'),
  // 5/6 - r1,r4
  makeLog('log-h-12', 'r-1', 'user-1', '2026-05-06'),
  makeLog('log-h-13', 'r-4', 'user-1', '2026-05-06'),
  // 5/7 - r1,r2,r3,r4 전부
  makeLog('log-h-14', 'r-1', 'user-1', '2026-05-07'),
  makeLog('log-h-15', 'r-2', 'user-1', '2026-05-07'),
  makeLog('log-h-16', 'r-3', 'user-1', '2026-05-07'),
  makeLog('log-h-17', 'r-4', 'user-1', '2026-05-07'),
  // 5/8 - r1
  makeLog('log-h-18', 'r-1', 'user-1', '2026-05-08'),
  // 5/9 - r1,r2,r3
  makeLog('log-h-19', 'r-1', 'user-1', '2026-05-09'),
  makeLog('log-h-20', 'r-2', 'user-1', '2026-05-09'),
  makeLog('log-h-21', 'r-3', 'user-1', '2026-05-09'),
  // 5/10 - r1,r2,r4
  makeLog('log-h-22', 'r-1', 'user-1', '2026-05-10'),
  makeLog('log-h-23', 'r-2', 'user-1', '2026-05-10'),
  makeLog('log-h-24', 'r-4', 'user-1', '2026-05-10'),
  // 5/11 - 전부
  makeLog('log-h-25', 'r-1', 'user-1', '2026-05-11'),
  makeLog('log-h-26', 'r-2', 'user-1', '2026-05-11'),
  makeLog('log-h-27', 'r-3', 'user-1', '2026-05-11'),
  makeLog('log-h-28', 'r-4', 'user-1', '2026-05-11'),
  // 5/12 - r1,r2
  makeLog('log-h-29', 'r-1', 'user-1', '2026-05-12'),
  makeLog('log-h-30', 'r-2', 'user-1', '2026-05-12'),
  // 5/13 (오늘) - r2 완료
  {
    id: 'log-1',
    routineId: 'r-2',
    userId: 'user-1',
    date: today,
    isDone: true,
    completedAt: new Date().toISOString(),
  },
]

export class MockRoutineLogRepository implements RoutineLogRepositoryPort {
  private store = new Map<string, RoutineLog>(
    historicalLogs.map((l) => [l.id, l]),
  )

  findByDate(userId: string, date: string): RoutineLog[] {
    return Array.from(this.store.values()).filter(
      (l) => l.userId === userId && l.date === date,
    )
  }

  findByMonth(userId: string, yearMonth: string): RoutineLog[] {
    return Array.from(this.store.values()).filter(
      (l) => l.userId === userId && l.date.startsWith(yearMonth),
    )
  }

  findByRoutineId(routineId: string): RoutineLog[] {
    return Array.from(this.store.values()).filter(
      (l) => l.routineId === routineId,
    )
  }

  save(input: CreateRoutineLogInput): RoutineLog {
    const log: RoutineLog = {
      id: uuid(),
      routineId: input.routineId,
      userId: input.userId,
      date: input.date,
      isDone: true,
      completedAt: new Date().toISOString(),
    }
    this.store.set(log.id, log)
    return log
  }

  toggleDone(logId: string): RoutineLog {
    const log = this.store.get(logId)
    if (!log) throw new Error(`Log ${logId} not found`)
    const updated: RoutineLog = {
      ...log,
      isDone: !log.isDone,
      completedAt: !log.isDone ? new Date().toISOString() : undefined,
    }
    this.store.set(logId, updated)
    return updated
  }

  delete(logId: string): void {
    this.store.delete(logId)
  }
}
