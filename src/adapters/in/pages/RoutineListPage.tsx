import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Pencil, Globe, Trash2 } from 'lucide-react'
import { useRoutineList } from '@/adapters/in/hooks/useRoutineList'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Routine } from '@/core/domain/entities/Routine'

const DIFFICULTY_CONFIG = {
  easy: { label: '쉬움', variant: 'success' as const },
  medium: { label: '보통', variant: 'warning' as const },
  hard: { label: '어려움', variant: 'destructive' as const },
}

export const RoutineListPage = () => {
  const navigate = useNavigate()
  const { routines, removeRoutine, publishRoutine } = useRoutineList()
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)

  const handleDelete = (routine: Routine) => {
    if (confirm(`"${routine.title}" 을 삭제할까요?`)) {
      removeRoutine(routine.id)
    }
    setMenuOpenId(null)
  }

  const handlePublish = (routine: Routine) => {
    publishRoutine(routine.id)
    setMenuOpenId(null)
  }

  return (
    <div>
      {/* 헤더 */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h1 className="text-lg font-bold text-gray-900">내 루틴</h1>
        <Button size="sm" onClick={() => navigate('/routines/new')}>
          + 추가
        </Button>
      </div>

      {routines.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <p className="text-gray-400 text-sm text-center">
            아직 루틴이 없습니다.<br />루틴을 추가해 보세요!
          </p>
          <Button variant="outline" size="sm" onClick={() => navigate('/routines/new')}>
            + 루틴 추가하기
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-gray-50">
          {routines.map((routine) => {
            const config = DIFFICULTY_CONFIG[routine.difficulty]
            return (
              <li key={routine.id} className="relative flex items-center gap-3 px-6 py-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-800 truncate">
                      {routine.title}
                    </span>
                    {routine.isPublic && (
                      <Badge variant="default" className="text-[10px] px-1.5 py-0 h-4 flex-shrink-0">
                        공개
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={config.variant} className="text-[10px]">
                      {config.label}
                    </Badge>
                    {routine.tags.length > 0 && (
                      <span className="text-xs text-gray-400 truncate">
                        {routine.tags.map((t) => `#${t}`).join(' ')}
                      </span>
                    )}
                  </div>
                </div>

                {/* 메뉴 버튼 */}
                <button
                  onClick={() => setMenuOpenId((p) => (p === routine.id ? null : routine.id))}
                  className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors flex-shrink-0"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {/* 드롭다운 메뉴 */}
                {menuOpenId === routine.id && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setMenuOpenId(null)}
                    />
                    <div className="absolute right-4 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg z-20 min-w-[140px] overflow-hidden">
                      <button
                        onClick={() => { navigate(`/routines/${routine.id}/edit`); setMenuOpenId(null) }}
                        className={menuItemClass}
                      >
                        <Pencil className="w-3.5 h-3.5" /> 수정
                      </button>
                      {!routine.isPublic && (
                        <button onClick={() => handlePublish(routine)} className={menuItemClass}>
                          <Globe className="w-3.5 h-3.5" /> 공개하기
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(routine)}
                        className={cn(menuItemClass, 'text-red-500')}
                      >
                        <Trash2 className="w-3.5 h-3.5" /> 삭제
                      </button>
                    </div>
                  </>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

const menuItemClass =
  'flex items-center gap-2 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left'
