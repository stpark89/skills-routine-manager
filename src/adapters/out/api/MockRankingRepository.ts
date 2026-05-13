import type { RankingItem } from '@/core/domain/entities/RankingItem'
import type { RankingRepositoryPort } from '@/core/use-cases/GetRankingUseCase'

const mockRanking: RankingItem[] = [
  {
    rank: 1,
    userId: 'user-3',
    userName: '루틴왕 지민',
    totalScore: 142,
    completedCount: 58,
    isCurrentUser: false,
  },
  {
    rank: 2,
    userId: 'user-2',
    userName: '건강러버 수연',
    totalScore: 118,
    completedCount: 47,
    isCurrentUser: false,
  },
  {
    rank: 3,
    userId: 'user-1',
    userName: '나',
    totalScore: 95,
    completedCount: 38,
    isCurrentUser: true,
  },
  {
    rank: 4,
    userId: 'user-4',
    userName: '운동마니아 태현',
    totalScore: 76,
    completedCount: 29,
    isCurrentUser: false,
  },
  {
    rank: 5,
    userId: 'user-5',
    userName: '자기계발 은지',
    totalScore: 54,
    completedCount: 21,
    isCurrentUser: false,
  },
]

export class MockRankingRepository implements RankingRepositoryPort {
  findAll(): RankingItem[] {
    return mockRanking
  }
}
