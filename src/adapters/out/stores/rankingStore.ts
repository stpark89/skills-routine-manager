import { create } from 'zustand'
import type { RankingItem } from '@/core/domain/entities/RankingItem'
import { GetRankingUseCase } from '@/core/use-cases/GetRankingUseCase'
import { MockRankingRepository } from '../api/MockRankingRepository'

const rankingRepo = new MockRankingRepository()
const getRankingUseCase = new GetRankingUseCase(rankingRepo)

interface RankingStore {
  rankings: RankingItem[]
  isLoading: boolean

  loadRanking: () => void
}

export const useRankingStore = create<RankingStore>((set) => ({
  rankings: [],
  isLoading: false,

  loadRanking: () => {
    set({ isLoading: true })
    const rankings = getRankingUseCase.execute()
    set({ rankings, isLoading: false })
  },
}))
