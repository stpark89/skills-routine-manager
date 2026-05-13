import { v4 as uuid } from 'uuid'
import type { Routine, CreateRoutineInput, UpdateRoutineInput } from '@/core/domain/entities/Routine'
import type { RoutineRepositoryPort } from '@/core/domain/ports/out/RoutineRepositoryPort'

export const MOCK_USER_ID = 'user-1'

const initialRoutines: Routine[] = [
  // user-1 소유
  {
    id: 'r-1',
    title: '아침 스트레칭',
    description: '기상 후 10분 전신 스트레칭',
    difficulty: 'easy',
    isPublic: true,
    ownerId: 'user-1',
    tags: ['건강', '아침'],
    createdAt: '2026-05-01T00:00:00Z',
    updatedAt: '2026-05-01T00:00:00Z',
  },
  {
    id: 'r-2',
    title: '물 2L 마시기',
    description: '하루 동안 물 2리터 마시기',
    difficulty: 'easy',
    isPublic: true,
    ownerId: 'user-1',
    tags: ['건강'],
    createdAt: '2026-05-01T00:00:00Z',
    updatedAt: '2026-05-01T00:00:00Z',
  },
  {
    id: 'r-3',
    title: '30분 독서',
    description: '자기 전 30분 독서',
    difficulty: 'medium',
    isPublic: false,
    ownerId: 'user-1',
    tags: ['자기계발'],
    createdAt: '2026-05-01T00:00:00Z',
    updatedAt: '2026-05-01T00:00:00Z',
  },
  {
    id: 'r-4',
    title: '플랭크 1분',
    description: '코어 강화를 위한 플랭크 1분 유지',
    difficulty: 'hard',
    isPublic: true,
    ownerId: 'user-1',
    tags: ['운동', '건강'],
    createdAt: '2026-05-01T00:00:00Z',
    updatedAt: '2026-05-01T00:00:00Z',
  },
  // user-2 소유 (탐색 페이지에 표시)
  {
    id: 'r-5',
    title: '요가 15분',
    description: '몸의 유연성과 마음의 안정을 위한 요가',
    difficulty: 'easy',
    isPublic: true,
    ownerId: 'user-2',
    tags: ['건강', '명상'],
    createdAt: '2026-04-15T00:00:00Z',
    updatedAt: '2026-04-15T00:00:00Z',
  },
  {
    id: 'r-6',
    title: '명상 10분',
    description: '집중력 향상을 위한 마음챙김 명상',
    difficulty: 'medium',
    isPublic: true,
    ownerId: 'user-2',
    tags: ['명상', '자기계발'],
    createdAt: '2026-04-20T00:00:00Z',
    updatedAt: '2026-04-20T00:00:00Z',
  },
  // user-3 소유
  {
    id: 'r-7',
    title: '달리기 30분',
    description: '심폐 건강을 위한 유산소 운동',
    difficulty: 'hard',
    isPublic: true,
    ownerId: 'user-3',
    tags: ['운동'],
    createdAt: '2026-04-10T00:00:00Z',
    updatedAt: '2026-04-10T00:00:00Z',
  },
  {
    id: 'r-8',
    title: '영어 단어 20개',
    description: '매일 영어 단어 20개씩 암기',
    difficulty: 'medium',
    isPublic: true,
    ownerId: 'user-3',
    tags: ['공부', '자기계발'],
    createdAt: '2026-04-12T00:00:00Z',
    updatedAt: '2026-04-12T00:00:00Z',
  },
]

export class MockRoutineRepository implements RoutineRepositoryPort {
  private store = new Map<string, Routine>(
    initialRoutines.map((r) => [r.id, r]),
  )

  findAll(userId: string): Routine[] {
    return Array.from(this.store.values()).filter((r) => r.ownerId === userId)
  }

  findById(id: string): Routine | undefined {
    return this.store.get(id)
  }

  findPublic(): Routine[] {
    return Array.from(this.store.values()).filter((r) => r.isPublic)
  }

  save(userId: string, input: CreateRoutineInput): Routine {
    const routine: Routine = {
      id: uuid(),
      title: input.title,
      description: input.description ?? '',
      difficulty: input.difficulty,
      isPublic: input.isPublic ?? false,
      ownerId: userId,
      tags: input.tags ?? [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    this.store.set(routine.id, routine)
    return routine
  }

  update(id: string, input: UpdateRoutineInput): Routine {
    const existing = this.store.get(id)
    if (!existing) throw new Error(`Routine ${id} not found`)
    const updated: Routine = {
      ...existing,
      ...input,
      updatedAt: new Date().toISOString(),
    }
    this.store.set(id, updated)
    return updated
  }

  delete(id: string): void {
    this.store.delete(id)
  }
}
