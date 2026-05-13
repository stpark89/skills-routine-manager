import { describe, it, expect, beforeEach } from 'vitest'
import { GetTodayRoutinesUseCase } from '../GetTodayRoutinesUseCase'
import { MockRoutineRepository } from '@/adapters/out/api/MockRoutineRepository'
import { MockRoutineLogRepository } from '@/adapters/out/api/MockRoutineLogRepository'

const TODAY = new Date().toISOString().slice(0, 10)

describe('GetTodayRoutinesUseCase', () => {
  let useCase: GetTodayRoutinesUseCase
  let routineRepo: MockRoutineRepository
  let logRepo: MockRoutineLogRepository

  beforeEach(() => {
    routineRepo = new MockRoutineRepository()
    logRepo = new MockRoutineLogRepository()
    useCase = new GetTodayRoutinesUseCase(routineRepo, logRepo)
  })

  it('user-1의 루틴 목록을 반환한다', () => {
    const result = useCase.execute('user-1', TODAY)
    expect(result.length).toBe(4)
  })

  it('각 항목은 routine과 log를 포함한다', () => {
    const result = useCase.execute('user-1', TODAY)
    result.forEach((item) => {
      expect(item).toHaveProperty('routine')
      expect(item).toHaveProperty('log')
    })
  })

  it('오늘 완료된 루틴은 log가 존재한다', () => {
    const result = useCase.execute('user-1', TODAY)
    const r2Item = result.find((item) => item.routine.id === 'r-2')
    expect(r2Item?.log).toBeDefined()
    expect(r2Item?.log?.isDone).toBe(true)
  })

  it('완료되지 않은 루틴은 log가 undefined이다', () => {
    const result = useCase.execute('user-1', TODAY)
    const r1Item = result.find((item) => item.routine.id === 'r-1')
    expect(r1Item?.log).toBeUndefined()
  })

  it('다른 유저의 루틴은 user-1 루틴과 분리된다', () => {
    const user2Result = useCase.execute('user-2', TODAY)
    const user1Result = useCase.execute('user-1', TODAY)
    // user-2는 r-5, r-6 두 개 보유
    expect(user2Result.length).toBe(2)
    // user-1과 user-2의 루틴이 겹치지 않는다
    const user2Ids = user2Result.map((i) => i.routine.id)
    const user1Ids = user1Result.map((i) => i.routine.id)
    expect(user2Ids.some((id) => user1Ids.includes(id))).toBe(false)
  })
})
