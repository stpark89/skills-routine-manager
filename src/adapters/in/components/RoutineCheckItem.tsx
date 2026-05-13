import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { Routine } from '@/core/domain/entities/Routine'
import type { RoutineLog } from '@/core/domain/entities/RoutineLog'
import type { DIFFICULTY_LABEL } from '@/core/domain/entities/Routine'

const DIFFICULTY_CONFIG = {
  easy: { emoji: '🟢', color: 'success' as const },
  medium: { emoji: '🟡', color: 'warning' as const },
  hard: { emoji: '🔴', color: 'destructive' as const },
}

interface Props {
  routine: Routine
  log: RoutineLog | undefined
  difficultyLabel: typeof DIFFICULTY_LABEL
  onToggle: (routineId: string) => void
}

export const RoutineCheckItem = ({ routine, log, difficultyLabel, onToggle }: Props) => {
  const isDone = log?.isDone ?? false
  const config = DIFFICULTY_CONFIG[routine.difficulty]

  return (
    <div
      role="button"
      aria-label={routine.title}
      onClick={() => onToggle(routine.id)}
      className={cn(
        'flex items-center gap-3 px-6 py-4 border-b border-gray-50 cursor-pointer transition-colors',
        isDone ? 'bg-emerald-50/50' : 'bg-white hover:bg-gray-50',
      )}
    >
      {/* 체크박스 */}
      <div className={cn(
        'w-6 h-6 rounded-full flex-shrink-0 border-2 flex items-center justify-center transition-all',
        isDone
          ? 'bg-emerald-500 border-emerald-500'
          : 'border-gray-300 bg-white',
      )}>
        {isDone && <span className="text-white text-xs font-bold">✓</span>}
      </div>

      {/* 내용 */}
      <div className="flex-1 min-w-0">
        <p className={cn(
          'text-sm font-medium truncate',
          isDone ? 'text-gray-400 line-through' : 'text-gray-800',
        )}>
          {routine.title}
        </p>
        {routine.description && (
          <p className="text-xs text-gray-400 mt-0.5 truncate">{routine.description}</p>
        )}
      </div>

      {/* 난이도 배지 */}
      <Badge variant={config.color} className="flex-shrink-0 text-xs">
        {config.emoji} {difficultyLabel[routine.difficulty]}
      </Badge>
    </div>
  )
}
