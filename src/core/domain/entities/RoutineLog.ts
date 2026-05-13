export interface RoutineLog {
  id: string
  routineId: string
  userId: string
  date: string        // 'YYYY-MM-DD'
  isDone: boolean
  photoUrl?: string   // P2: 수행 인증 사진
  completedAt?: string
}

export interface CreateRoutineLogInput {
  routineId: string
  userId: string
  date: string
}
