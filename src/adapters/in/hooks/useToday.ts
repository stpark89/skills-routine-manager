import { useEffect } from 'react'
import { useRoutineStore } from '@/adapters/out/stores/routineStore'
import { DIFFICULTY_LABEL, DIFFICULTY_SCORE } from '@/core/domain/entities/Routine'

export const useToday = () => {
  const { todayItems, isLoading, loadToday, toggleCheck } = useRoutineStore()

  useEffect(() => {
    loadToday()
  }, [])

  const completedCount = todayItems.filter((i) => i.log?.isDone).length
  const totalCount = todayItems.length
  const progressRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
  const totalScore = todayItems
    .filter((i) => i.log?.isDone)
    .reduce((sum, i) => sum + DIFFICULTY_SCORE[i.routine.difficulty], 0)

  return {
    todayItems,
    isLoading,
    completedCount,
    totalCount,
    progressRate,
    totalScore,
    toggleCheck,
    difficultyLabel: DIFFICULTY_LABEL,
  }
}
