import type { RoutineLog, CreateRoutineLogInput } from '../../entities/RoutineLog'

export interface RoutineLogRepositoryPort {
  findByDate(userId: string, date: string): RoutineLog[]
  findByMonth(userId: string, yearMonth: string): RoutineLog[]  // 'YYYY-MM'
  findByRoutineId(routineId: string): RoutineLog[]
  save(input: CreateRoutineLogInput): RoutineLog
  toggleDone(logId: string): RoutineLog
  delete(logId: string): void
}
