import type { DeleteRoutinePort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'

export class DeleteRoutineUseCase implements DeleteRoutinePort {
  constructor(private readonly routineRepo: RoutineRepositoryPort) {}

  execute(routineId: string): void {
    this.routineRepo.delete(routineId)
  }
}
