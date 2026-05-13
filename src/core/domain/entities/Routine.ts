export type Difficulty = 'easy' | 'medium' | 'hard'

export const DIFFICULTY_SCORE: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: '쉬움',
  medium: '보통',
  hard: '어려움',
}

export interface Routine {
  id: string
  title: string
  description: string
  difficulty: Difficulty
  isPublic: boolean
  ownerId: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface CreateRoutineInput {
  title: string
  description?: string
  difficulty: Difficulty
  isPublic?: boolean
  tags?: string[]
}

export interface UpdateRoutineInput {
  title?: string
  description?: string
  difficulty?: Difficulty
  isPublic?: boolean
  tags?: string[]
}
