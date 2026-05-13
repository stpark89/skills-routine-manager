import { describe, it, expect, beforeEach } from 'vitest'
import { GetMonthlyStatsUseCase } from '../GetMonthlyStatsUseCase'
import { MockRoutineRepository } from '@/adapters/out/api/MockRoutineRepository'
import { MockRoutineLogRepository } from '@/adapters/out/api/MockRoutineLogRepository'

describe('GetMonthlyStatsUseCase', () => {
  let useCase: GetMonthlyStatsUseCase

  beforeEach(() => {
    const routineRepo = new MockRoutineRepository()
    const logRepo = new MockRoutineLogRepository()
    useCase = new GetMonthlyStatsUseCase(routineRepo, logRepo)
  })

  it('2026-05 통계를 반환한다', () => {
    const stats = useCase.execute('user-1', '2026-05')
    expect(stats.yearMonth).toBe('2026-05')
    expect(stats.totalDays).toBe(31)
    expect(stats.days).toHaveLength(31)
  })

  it('activeDays는 완료 루틴이 있는 날의 수다', () => {
    const stats = useCase.execute('user-1', '2026-05')
    expect(stats.activeDays).toBeGreaterThan(0)
  })

  it('totalScore는 0보다 크다', () => {
    const stats = useCase.execute('user-1', '2026-05')
    expect(stats.totalScore).toBeGreaterThan(0)
  })

  it('completionRate는 0~100 사이다', () => {
    const stats = useCase.execute('user-1', '2026-05')
    expect(stats.completionRate).toBeGreaterThanOrEqual(0)
    expect(stats.completionRate).toBeLessThanOrEqual(100)
  })

  it('각 day의 completionRate는 0~100 사이다', () => {
    const stats = useCase.execute('user-1', '2026-05')
    stats.days.forEach((day) => {
      expect(day.completionRate).toBeGreaterThanOrEqual(0)
      expect(day.completionRate).toBeLessThanOrEqual(100)
    })
  })

  it('로그가 없는 날은 completed가 0이다', () => {
    const stats = useCase.execute('user-1', '2026-05')
    // 5월 4일은 쉬는 날
    const may4 = stats.days.find((d) => d.date === '2026-05-04')
    expect(may4?.completed).toBe(0)
  })
})
