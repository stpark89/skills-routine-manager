import { describe, it, expect, beforeEach } from 'vitest'
import { CheckRoutineUseCase } from '../CheckRoutineUseCase'
import { MockRoutineLogRepository } from '@/adapters/out/api/MockRoutineLogRepository'

const TODAY = new Date().toISOString().slice(0, 10)
const YESTERDAY = new Date(Date.now() - 86400000).toISOString().slice(0, 10)

describe('CheckRoutineUseCase', () => {
  let useCase: CheckRoutineUseCase
  let logRepo: MockRoutineLogRepository

  beforeEach(() => {
    logRepo = new MockRoutineLogRepository()
    useCase = new CheckRoutineUseCase(logRepo)
  })

  it('로그가 없으면 새 로그를 생성한다', () => {
    const log = useCase.execute('user-1', 'r-1', TODAY)
    expect(log.routineId).toBe('r-1')
    expect(log.isDone).toBe(true)
  })

  it('완료된 로그를 토글하면 isDone이 false가 된다', () => {
    // r-2는 오늘 이미 완료 상태
    const log = useCase.execute('user-1', 'r-2', TODAY)
    expect(log.isDone).toBe(false)
  })

  it('미완료 로그를 토글하면 isDone이 true가 된다', () => {
    // 먼저 로그 생성 후 토글로 미완료로 만들기
    useCase.execute('user-1', 'r-3', TODAY)         // true 생성
    const log = useCase.execute('user-1', 'r-3', TODAY) // toggle → false
    expect(log.isDone).toBe(false)
    const log2 = useCase.execute('user-1', 'r-3', TODAY) // toggle → true
    expect(log2.isDone).toBe(true)
  })

  it('날짜가 다른 로그는 별개로 생성된다', () => {
    const logToday = useCase.execute('user-1', 'r-1', TODAY)
    const logYesterday = useCase.execute('user-1', 'r-1', YESTERDAY)
    expect(logToday.id).not.toBe(logYesterday.id)
  })
})
