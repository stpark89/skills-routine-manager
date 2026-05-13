import { useRanking } from '@/adapters/in/hooks/useRanking'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const MEDALS = ['🥇', '🥈', '🥉']

export const RankingPage = () => {
  const { rankings, isLoading, myRank } = useRanking()

  if (isLoading) {
    return <div className="flex items-center justify-center py-20 text-gray-400 text-sm">로딩 중...</div>
  }

  return (
    <div>
      {/* 헤더 */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h1 className="text-lg font-bold text-gray-900">이번 달 랭킹</h1>
        <p className="text-xs text-gray-400 mt-0.5">루틴 점수 기준 전체 순위</p>
      </div>

      {/* 내 순위 카드 */}
      {myRank && (
        <div className="mx-6 my-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white shadow-lg shadow-blue-200">
          <p className="text-xs text-blue-100 mb-2 font-medium">내 순위</p>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-black">{myRank.rank}위</span>
            <div>
              <div className="font-bold text-base">{myRank.userName}</div>
              <div className="text-blue-100 text-sm mt-0.5">
                <span className="font-bold text-white">{myRank.totalScore}점</span>
                {' · '}{myRank.completedCount}회 완료
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 전체 랭킹 */}
      <ul className="divide-y divide-gray-50">
        {rankings.map((item) => (
          <li
            key={item.userId}
            className={cn(
              'flex items-center gap-4 px-6 py-4 transition-colors',
              item.isCurrentUser ? 'bg-blue-50' : '',
            )}
          >
            {/* 순위 */}
            <div className="w-8 text-center flex-shrink-0">
              {item.rank <= 3 ? (
                <span className="text-2xl">{MEDALS[item.rank - 1]}</span>
              ) : (
                <span className="text-sm font-bold text-gray-400">{item.rank}</span>
              )}
            </div>

            {/* 유저 정보 */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={cn(
                  'text-sm font-semibold',
                  item.isCurrentUser ? 'text-blue-700' : 'text-gray-800',
                )}>
                  {item.userName}
                </span>
                {item.isCurrentUser && (
                  <Badge variant="default" className="text-[10px] px-1.5 py-0 h-4">나</Badge>
                )}
              </div>
              <span className="text-xs text-gray-400">{item.completedCount}회 완료</span>
            </div>

            {/* 점수 */}
            <div className="text-right flex-shrink-0">
              <span className="text-base font-extrabold text-amber-500">{item.totalScore}</span>
              <span className="text-xs text-gray-400 ml-0.5">점</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
