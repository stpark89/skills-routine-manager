import { useEffect, useState } from 'react'
import { useRoutineStore } from '@/adapters/out/stores/routineStore'
import { MOCK_USER_ID } from '@/adapters/out/api/MockRoutineRepository'

export const useExplore = () => {
  const { publicRoutines, loadPublicRoutines, copyRoutine } = useRoutineStore()
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadPublicRoutines()
  }, [])

  const filtered = publicRoutines.filter((r) =>
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.tags.some((t) => t.includes(searchQuery)),
  )

  const otherUsersRoutines = filtered.filter((r) => r.ownerId !== MOCK_USER_ID)

  return {
    routines: otherUsersRoutines,
    searchQuery,
    setSearchQuery,
    copyRoutine,
  }
}
