import { create } from 'zustand'
import type { MonthlyStats } from '@/core/domain/entities/MonthlyStats'
import { GetMonthlyStatsUseCase } from '@/core/use-cases/GetMonthlyStatsUseCase'
import { MockRoutineRepository, MOCK_USER_ID } from '../api/MockRoutineRepository'
import { MockRoutineLogRepository } from '../api/MockRoutineLogRepository'

const routineRepo = new MockRoutineRepository()
const logRepo = new MockRoutineLogRepository()
const getMonthlyStatsUseCase = new GetMonthlyStatsUseCase(routineRepo, logRepo)

interface MonthlyStore {
  stats: MonthlyStats | null
  currentYearMonth: string

  loadStats: (yearMonth?: string) => void
  prevMonth: () => void
  nextMonth: () => void
}

const currentYearMonth = () => new Date().toISOString().slice(0, 7)

export const useMonthlyStore = create<MonthlyStore>((set, get) => ({
  stats: null,
  currentYearMonth: currentYearMonth(),

  loadStats: (yearMonth?: string) => {
    const ym = yearMonth ?? get().currentYearMonth
    const stats = getMonthlyStatsUseCase.execute(MOCK_USER_ID, ym)
    set({ stats, currentYearMonth: ym })
  },

  prevMonth: () => {
    const [y, m] = get().currentYearMonth.split('-').map(Number)
    const prev = new Date(y, m - 2, 1)
    const ym = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`
    get().loadStats(ym)
  },

  nextMonth: () => {
    const [y, m] = get().currentYearMonth.split('-').map(Number)
    const next = new Date(y, m, 1)
    const ym = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`
    get().loadStats(ym)
  },
}))
