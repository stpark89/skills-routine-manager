import type { Routine, CreateRoutineInput, UpdateRoutineInput } from '../../entities/Routine'

export interface RoutineRepositoryPort {
  findAll(userId: string): Routine[]
  findById(id: string): Routine | undefined
  findPublic(): Routine[]
  save(userId: string, input: CreateRoutineInput): Routine
  update(id: string, input: UpdateRoutineInput): Routine
  delete(id: string): void
}
