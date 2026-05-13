import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { RoutineCheckItem } from '../RoutineCheckItem'
import { DIFFICULTY_LABEL } from '@/core/domain/entities/Routine'
import type { Routine } from '@/core/domain/entities/Routine'
import type { RoutineLog } from '@/core/domain/entities/RoutineLog'

const mockRoutine: Routine = {
  id: 'r-test',
  title: '테스트 루틴',
  description: '설명',
  difficulty: 'easy',
  isPublic: false,
  ownerId: 'user-1',
  tags: ['테스트'],
  createdAt: '2026-05-01T00:00:00Z',
  updatedAt: '2026-05-01T00:00:00Z',
}

describe('RoutineCheckItem', () => {
  it('루틴 제목이 렌더링된다', () => {
    render(
      <RoutineCheckItem
        routine={mockRoutine}
        log={undefined}
        difficultyLabel={DIFFICULTY_LABEL}
        onToggle={vi.fn()}
      />,
    )
    expect(screen.getByText('테스트 루틴')).toBeTruthy()
  })

  it('log가 없으면 미완료 체크박스를 표시한다', () => {
    render(
      <RoutineCheckItem
        routine={mockRoutine}
        log={undefined}
        difficultyLabel={DIFFICULTY_LABEL}
        onToggle={vi.fn()}
      />,
    )
    expect(screen.queryByText('✓')).toBeNull()
  })

  it('클릭 시 onToggle이 routineId와 함께 호출된다', () => {
    const onToggle = vi.fn()
    render(
      <RoutineCheckItem
        routine={mockRoutine}
        log={undefined}
        difficultyLabel={DIFFICULTY_LABEL}
        onToggle={onToggle}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: '테스트 루틴' }))
    expect(onToggle).toHaveBeenCalledWith('r-test')
  })

  it('log.isDone이 true이면 체크 표시가 보인다', () => {
    const doneLog: RoutineLog = {
      id: 'log-test',
      routineId: 'r-test',
      userId: 'user-1',
      date: '2026-05-13',
      isDone: true,
      completedAt: '2026-05-13T09:00:00Z',
    }
    render(
      <RoutineCheckItem
        routine={mockRoutine}
        log={doneLog}
        difficultyLabel={DIFFICULTY_LABEL}
        onToggle={vi.fn()}
      />,
    )
    expect(screen.getByText('✓')).toBeTruthy()
  })

  it('난이도 라벨이 표시된다', () => {
    render(
      <RoutineCheckItem
        routine={mockRoutine}
        log={undefined}
        difficultyLabel={DIFFICULTY_LABEL}
        onToggle={vi.fn()}
      />,
    )
    expect(screen.getByText(/쉬움/)).toBeTruthy()
  })
})
