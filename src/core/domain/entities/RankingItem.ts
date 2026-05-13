export interface RankingItem {
  rank: number
  userId: string
  userName: string
  profileImageUrl?: string
  totalScore: number
  completedCount: number
  isCurrentUser: boolean
}
