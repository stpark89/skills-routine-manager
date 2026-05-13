import type { Routine, CreateRoutineInput, UpdateRoutineInput } from '../../entities/Routine'
import type { RoutineLog } from '../../entities/RoutineLog'

export interface GetTodayRoutinesPort {
  execute(userId: string, date: string): { routine: Routine; log: RoutineLog | undefined }[]
}

export interface CheckRoutinePort {
  execute(userId: string, routineId: string, date: string): RoutineLog
}

export interface CreateRoutinePort {
  execute(userId: string, input: CreateRoutineInput): Routine
}

export interface UpdateRoutinePort {
  execute(routineId: string, input: UpdateRoutineInput): Routine
}

export interface DeleteRoutinePort {
  execute(routineId: string): void
}

export interface CopyRoutinePort {
  execute(routineId: string, targetUserId: string): Routine
}

export interface PublishRoutinePort {
  execute(routineId: string): Routine
}
