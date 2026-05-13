import { useEffect } from 'react'
import { useRankingStore } from '@/adapters/out/stores/rankingStore'

export const useRanking = () => {
  const { rankings, isLoading, loadRanking } = useRankingStore()

  useEffect(() => {
    loadRanking()
  }, [])

  const myRank = rankings.find((r) => r.isCurrentUser)

  return { rankings, isLoading, myRank }
}
