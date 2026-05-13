import type { Routine, CreateRoutineInput } from '../domain/entities/Routine'
import type { CreateRoutinePort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'

export class CreateRoutineUseCase implements CreateRoutinePort {
  constructor(private readonly routineRepo: RoutineRepositoryPort) {}

  execute(userId: string, input: CreateRoutineInput): Routine {
    if (!input.title.trim()) throw new Error('루틴 제목은 필수입니다.')
    return this.routineRepo.save(userId, input)
  }
}
