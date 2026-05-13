import type { Routine } from '../domain/entities/Routine'
import type { RoutineLog } from '../domain/entities/RoutineLog'
import type { GetTodayRoutinesPort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineRepositoryPort } from '../domain/ports/out/RoutineRepositoryPort'
import type { RoutineLogRepositoryPort } from '../domain/ports/out/RoutineLogRepositoryPort'

export interface TodayRoutineItem {
  routine: Routine
  log: RoutineLog | undefined
}

export class GetTodayRoutinesUseCase implements GetTodayRoutinesPort {
  constructor(
    private readonly routineRepo: RoutineRepositoryPort,
    private readonly logRepo: RoutineLogRepositoryPort,
  ) {}

  execute(userId: string, date: string): TodayRoutineItem[] {
    const routines = this.routineRepo.findAll(userId)
    const logs = this.logRepo.findByDate(userId, date)

    return routines.map((routine) => ({
      routine,
      log: logs.find((log) => log.routineId === routine.id),
    }))
  }
}
