import type { RankingItem } from '../domain/entities/RankingItem'

export interface RankingRepositoryPort {
  findAll(): RankingItem[]
}

export class GetRankingUseCase {
  constructor(private readonly rankingRepo: RankingRepositoryPort) {}

  execute(): RankingItem[] {
    return this.rankingRepo.findAll().sort((a, b) => a.rank - b.rank)
  }
}
