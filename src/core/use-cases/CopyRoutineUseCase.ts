import type { Routine } from '../domain/entities/Routine'
import type { CopyRoutinePort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'

export class CopyRoutineUseCase implements CopyRoutinePort {
  constructor(private readonly routineRepo: RoutineRepositoryPort) {}

  execute(routineId: string, targetUserId: string): Routine {
    const original = this.routineRepo.findById(routineId)
    if (!original) throw new Error(`Routine ${routineId} not found`)
    return this.routineRepo.save(targetUserId, {
      title: `${original.title} (복사)`,
      description: original.description,
      difficulty: original.difficulty,
      isPublic: false,
      tags: [...original.tags],
    })
  }
}
