import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useMonthlyStats } from '@/adapters/in/hooks/useMonthlyStats'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { DayStats } from '@/core/domain/entities/MonthlyStats'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

const getDayStyle = (day: DayStats | null) => {
  if (!day || day.completed === 0) return 'bg-gray-100 text-gray-400'
  const rate = day.completionRate
  if (rate >= 100) return 'bg-emerald-500 text-white'
  if (rate >= 75) return 'bg-emerald-400 text-white'
  if (rate >= 50) return 'bg-emerald-300 text-emerald-900'
  return 'bg-emerald-100 text-emerald-800'
}

export const MonthlyStatsPage = () => {
  const { stats, year, month, prevMonth, nextMonth } = useMonthlyStats()

  if (!stats) {
    return <div className="flex items-center justify-center py-20 text-gray-400 text-sm">로딩 중...</div>
  }

  const firstDayOfWeek = new Date(year, month - 1, 1).getDay()
  const calendarCells: (DayStats | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...stats.days,
  ]
  while (calendarCells.length % 7 !== 0) calendarCells.push(null)
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div>
      {/* 헤더 */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h1 className="text-lg font-bold text-gray-900 mb-4">월별 통계</h1>

        {/* 월 이동 */}
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="icon" onClick={prevMonth}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-base font-bold text-gray-800">
            {year}년 {month}월
          </span>
          <Button variant="ghost" size="icon" onClick={nextMonth}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* 요약 카드 */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="활동일" value={`${stats.activeDays}일`} color="text-blue-600" bg="bg-blue-50" />
          <StatCard label="완료율" value={`${stats.completionRate}%`} color="text-emerald-600" bg="bg-emerald-50" />
          <StatCard label="총 점수" value={`${stats.totalScore}점`} color="text-amber-600" bg="bg-amber-50" />
        </div>
      </div>

      {/* 달력 */}
      <div className="px-6 py-4">
        {/* 요일 헤더 */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-center text-[11px] font-semibold text-gray-400 py-1">
              {d}
            </div>
          ))}
        </div>

        {/* 날짜 셀 */}
        <div className="grid grid-cols-7 gap-1">
          {calendarCells.map((day, i) => {
            if (!day) return <div key={i} />
            const isToday = day.date === today
            return (
              <div
                key={day.date}
                title={`${day.date}: ${day.completed}/${day.total} (${day.completionRate}%)`}
                className={cn(
                  'aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all cursor-default',
                  getDayStyle(day),
                  isToday && 'ring-2 ring-[var(--color-brand)] ring-offset-1',
                )}
              >
                {new Date(day.date + 'T00:00:00').getDate()}
              </div>
            )
          })}
        </div>

        {/* 범례 */}
        <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
          {[
            { cls: 'bg-gray-100', label: '없음' },
            { cls: 'bg-emerald-100', label: '25%+' },
            { cls: 'bg-emerald-300', label: '50%+' },
            { cls: 'bg-emerald-400', label: '75%+' },
            { cls: 'bg-emerald-500', label: '100%' },
          ].map(({ cls, label }) => (
            <div key={label} className="flex items-center gap-1 text-xs text-gray-500">
              <div className={cn('w-3 h-3 rounded-sm', cls)} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* 일별 상세 기록 */}
      <div className="px-6 pb-4">
        <h2 className="text-sm font-bold text-gray-600 mb-3">최근 기록</h2>
        <div className="space-y-1">
          {stats.days.filter((d) => d.completed > 0).reverse().slice(0, 7).map((day) => (
            <div key={day.date} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-600 font-medium">
                {day.date.slice(5).replace('-', '/')}
              </span>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">{day.completed}/{day.total} 완료</span>
                <span className="text-amber-600 font-bold">+{day.score}점</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const StatCard = ({ label, value, color, bg }: { label: string; value: string; color: string; bg: string }) => (
  <div className={cn('rounded-xl p-3 text-center', bg)}>
    <div className={cn('text-xl font-extrabold', color)}>{value}</div>
    <div className="text-xs text-gray-500 mt-0.5">{label}</div>
  </div>
)
