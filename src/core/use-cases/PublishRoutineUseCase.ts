import type { Routine } from '../domain/entities/Routine'
import type { PublishRoutinePort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'

export class PublishRoutineUseCase implements PublishRoutinePort {
  constructor(private readonly routineRepo: RoutineRepositoryPort) {}

  execute(routineId: string): Routine {
    return this.routineRepo.update(routineId, { isPublic: true })
  }
}
