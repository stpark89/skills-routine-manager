import type { Routine, UpdateRoutineInput } from '../domain/entities/Routine'
import type { UpdateRoutinePort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'

export class UpdateRoutineUseCase implements UpdateRoutinePort {
  constructor(private readonly routineRepo: RoutineRepositoryPort) {}

  execute(routineId: string, input: UpdateRoutineInput): Routine {
    if (input.title !== undefined && !input.title.trim())
      throw new Error('루틴 제목은 필수입니다.')
    return this.routineRepo.update(routineId, input)
  }
}
