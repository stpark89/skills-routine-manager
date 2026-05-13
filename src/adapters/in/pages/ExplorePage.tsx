import { Copy } from 'lucide-react'
import { useExplore } from '@/adapters/in/hooks/useExplore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import type { Routine } from '@/core/domain/entities/Routine'

const USER_NAMES: Record<string, string> = {
  'user-2': '건강러버 수연',
  'user-3': '루틴왕 지민',
}

const DIFFICULTY_CONFIG = {
  easy: { label: '쉬움', variant: 'success' as const },
  medium: { label: '보통', variant: 'warning' as const },
  hard: { label: '어려움', variant: 'destructive' as const },
}

export const ExplorePage = () => {
  const { routines, searchQuery, setSearchQuery, copyRoutine } = useExplore()

  const handleCopy = (routine: Routine) => {
    copyRoutine(routine.id)
    alert(`"${routine.title}"을 내 루틴에 복사했습니다!`)
  }

  return (
    <div>
      {/* 헤더 */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h1 className="text-lg font-bold text-gray-900 mb-3">루틴 탐색</h1>
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="루틴 이름이나 태그 검색..."
          className="rounded-full"
        />
      </div>

      {routines.length === 0 ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-gray-400 text-sm text-center">
            {searchQuery ? '검색 결과가 없습니다.' : '공개된 루틴이 없습니다.'}
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-50">
          {routines.map((routine) => {
            const config = DIFFICULTY_CONFIG[routine.difficulty]
            const ownerName = USER_NAMES[routine.ownerId] ?? '알 수 없음'
            return (
              <li key={routine.id} className="px-6 py-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-800">{routine.title}</span>
                      <Badge variant={config.variant} className="text-[10px]">{config.label}</Badge>
                    </div>

                    {routine.description && (
                      <p className="text-xs text-gray-400 mb-2 line-clamp-2">{routine.description}</p>
                    )}

                    <div className="flex items-center gap-1.5 flex-wrap mb-2">
                      {routine.tags.map((tag) => (
                        <span key={tag} className="text-[11px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">by {ownerName}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopy(routine)}
                        className="h-7 text-xs gap-1"
                      >
                        <Copy className="w-3 h-3" />
                        내 루틴에 추가
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
