export interface DayStats {
  date: string           // 'YYYY-MM-DD'
  total: number
  completed: number
  completionRate: number // 0~100
  score: number
}

export interface MonthlyStats {
  yearMonth: string      // 'YYYY-MM'
  days: DayStats[]
  totalCompleted: number
  totalScore: number
  completionRate: number
  totalDays: number
  activeDays: number
}
