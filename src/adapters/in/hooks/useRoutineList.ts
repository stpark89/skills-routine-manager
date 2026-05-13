import { useEffect } from 'react'
import { useRoutineStore } from '@/adapters/out/stores/routineStore'
import type { CreateRoutineInput, UpdateRoutineInput } from '@/core/domain/entities/Routine'

export const useRoutineList = () => {
  const {
    myRoutines,
    loadMyRoutines,
    addRoutine,
    editRoutine,
    removeRoutine,
    publishRoutine,
  } = useRoutineStore()

  useEffect(() => {
    loadMyRoutines()
  }, [])

  const difficultyLabel = (d: string) => {
    if (d === 'easy') return { emoji: '🟢', text: '쉬움' }
    if (d === 'medium') return { emoji: '🟡', text: '보통' }
    return { emoji: '🔴', text: '어려움' }
  }

  return {
    routines: myRoutines,
    difficultyLabel,
    addRoutine: (input: CreateRoutineInput) => {
      addRoutine(input)
      loadMyRoutines()
    },
    editRoutine: (id: string, input: UpdateRoutineInput) => {
      editRoutine(id, input)
    },
    removeRoutine: (id: string) => {
      removeRoutine(id)
    },
    publishRoutine: (id: string) => {
      publishRoutine(id)
    },
  }
}
