import { useEffect } from 'react'
import { useMonthlyStore } from '@/adapters/out/stores/monthlyStore'

export const useMonthlyStats = () => {
  const { stats, currentYearMonth, loadStats, prevMonth, nextMonth } = useMonthlyStore()

  useEffect(() => {
    loadStats()
  }, [])

  const [year, month] = currentYearMonth.split('-').map(Number)

  return {
    stats,
    year,
    month,
    currentYearMonth,
    prevMonth,
    nextMonth,
  }
}
