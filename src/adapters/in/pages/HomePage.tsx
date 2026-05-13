import { useToday } from '@/adapters/in/hooks/useToday'
import { TodayHeader } from '@/adapters/in/components/TodayHeader'
import { RoutineCheckItem } from '@/adapters/in/components/RoutineCheckItem'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

export const HomePage = () => {
  const navigate = useNavigate()
  const {
    todayItems,
    isLoading,
    completedCount,
    totalCount,
    progressRate,
    totalScore,
    toggleCheck,
    difficultyLabel,
  } = useToday()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-400 text-sm">
        로딩 중...
      </div>
    )
  }

  return (
    <div>
      <TodayHeader
        completedCount={completedCount}
        totalCount={totalCount}
        progressRate={progressRate}
      />

      {todayItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <p className="text-gray-400 text-sm">등록된 루틴이 없습니다.</p>
          <Button variant="outline" size="sm" onClick={() => navigate('/routines/new')}>
            + 루틴 추가하기
          </Button>
        </div>
      ) : (
        <div>
          {todayItems.map(({ routine, log }) => (
            <RoutineCheckItem
              key={routine.id}
              routine={routine}
              log={log}
              difficultyLabel={difficultyLabel}
              onToggle={toggleCheck}
            />
          ))}
        </div>
      )}

      {totalScore > 0 && (
        <div className="px-6 py-3 text-sm text-gray-400">
          오늘 획득 점수:{' '}
          <strong className="text-[var(--color-brand)] font-bold">{totalScore}점</strong>
        </div>
      )}
    </div>
  )
}
