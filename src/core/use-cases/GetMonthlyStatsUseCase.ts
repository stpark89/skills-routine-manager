import { DIFFICULTY_SCORE } from '../domain/entities/Routine'
import type { MonthlyStats, DayStats } from '../domain/entities/MonthlyStats'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'
import type { RoutineLogRepositoryPort } from '../domain/ports/out/RoutineLogRepositoryPort'

export class GetMonthlyStatsUseCase {
  constructor(
    private readonly routineRepo: RoutineRepositoryPort,
    private readonly logRepo: RoutineLogRepositoryPort,
  ) {}

  execute(userId: string, yearMonth: string): MonthlyStats {
    const routines = this.routineRepo.findAll(userId)
    const logs = this.logRepo.findByMonth(userId, yearMonth)
    const [year, month] = yearMonth.split('-').map(Number)
    const daysInMonth = new Date(year, month, 0).getDate()

    let totalCompleted = 0
    let totalScore = 0
    let activeDays = 0
    const days: DayStats[] = []

    for (let d = 1; d <= daysInMonth; d++) {
      const date = `${yearMonth}-${String(d).padStart(2, '0')}`
      const dayLogs = logs.filter((l) => l.date === date && l.isDone)
      const completed = dayLogs.length
      const total = routines.length
      const score = dayLogs.reduce((sum, l) => {
        const routine = routines.find((r) => r.id === l.routineId)
        return sum + (routine ? DIFFICULTY_SCORE[routine.difficulty] : 0)
      }, 0)

      totalCompleted += completed
      totalScore += score
      if (completed > 0) activeDays++

      days.push({
        date,
        total,
        completed,
        completionRate: total === 0 ? 0 : Math.round((completed / total) * 100),
        score,
      })
    }

    return {
      yearMonth,
      days,
      totalCompleted,
      totalScore,
      completionRate: daysInMonth === 0 ? 0 : Math.round((activeDays / daysInMonth) * 100),
      totalDays: daysInMonth,
      activeDays,
    }
  }
}
