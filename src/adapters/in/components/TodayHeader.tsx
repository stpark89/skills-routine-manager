import { cn } from '@/lib/utils'

interface Props {
  completedCount: number
  totalCount: number
  progressRate: number
}

export const TodayHeader = ({ completedCount, totalCount, progressRate }: Props) => {
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'short',
  })
  const isComplete = progressRate === 100

  return (
    <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
      <p className="text-xs text-gray-400 mb-1">{today}</p>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-bold text-gray-900">오늘의 루틴</h2>
        {isComplete && (
          <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
            🎉 완료!
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-300',
              isComplete ? 'bg-emerald-500' : 'bg-[var(--color-brand)]',
            )}
            style={{ width: `${progressRate}%` }}
          />
        </div>
        <span className="text-sm text-gray-600 whitespace-nowrap font-medium">
          {completedCount}/{totalCount}
        </span>
      </div>
    </div>
  )
}
