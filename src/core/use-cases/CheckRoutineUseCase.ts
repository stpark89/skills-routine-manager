import type { RoutineLog } from '../domain/entities/RoutineLog'
import type { CheckRoutinePort } from '../domain/ports/in/RoutineUseCasePort'
import type { RoutineLogRepositoryPort } from '../domain/ports/out/RoutineLogRepositoryPort'

export class CheckRoutineUseCase implements CheckRoutinePort {
  constructor(private readonly logRepo: RoutineLogRepositoryPort) {}

  execute(userId: string, routineId: string, date: string): RoutineLog {
    const logs = this.logRepo.findByDate(userId, date)
    const existing = logs.find((log) => log.routineId === routineId)

    if (existing) {
      // 이미 로그가 있으면 토글
      return this.logRepo.toggleDone(existing.id)
    }

    // 첫 체크 → 새 로그 생성 (isDone: true)
    return this.logRepo.save({ routineId, userId, date })
  }
}
