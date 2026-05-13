import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { useRoutineStore } from '@/adapters/out/stores/routineStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { Difficulty } from '@/core/domain/entities/Routine'

const DIFFICULTY_OPTIONS: { value: Difficulty; label: string; emoji: string; color: string }[] = [
  { value: 'easy', label: '쉬움', emoji: '🟢', color: 'border-emerald-400 bg-emerald-50 text-emerald-700' },
  { value: 'medium', label: '보통', emoji: '🟡', color: 'border-amber-400 bg-amber-50 text-amber-700' },
  { value: 'hard', label: '어려움', emoji: '🔴', color: 'border-red-400 bg-red-50 text-red-700' },
]

export const RoutineFormPage = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const isEdit = !!id

  const { addRoutine, editRoutine, myRoutines, loadMyRoutines } = useRoutineStore()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [tags, setTags] = useState('')
  const [isPublic, setIsPublic] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (isEdit) {
      loadMyRoutines()
      const routine = myRoutines.find((r) => r.id === id)
      if (routine) {
        setTitle(routine.title)
        setDescription(routine.description)
        setDifficulty(routine.difficulty)
        setTags(routine.tags.join(', '))
        setIsPublic(routine.isPublic)
      }
    }
  }, [id, myRoutines.length])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('제목을 입력해주세요.')
      return
    }
    setError('')
    setIsLoading(true)
    const tagList = tags.split(',').map((t) => t.trim()).filter(Boolean)
    await new Promise((r) => setTimeout(r, 300))
    if (isEdit && id) {
      editRoutine(id, { title: title.trim(), description, difficulty, tags: tagList, isPublic })
    } else {
      addRoutine({ title: title.trim(), description, difficulty, tags: tagList, isPublic })
    }
    setIsLoading(false)
    navigate('/routines')
  }

  return (
    <div>
      {/* 헤더 */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-gray-100">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold text-gray-900">
          {isEdit ? '루틴 수정' : '루틴 추가'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
        {/* 제목 */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">제목 *</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="루틴 제목을 입력하세요"
          />
        </div>

        {/* 설명 */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">설명</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="루틴에 대한 설명을 입력하세요"
            rows={3}
            className="w-full rounded-md border border-[var(--color-input)] bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] resize-y"
          />
        </div>

        {/* 난이도 */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">난이도</label>
          <div className="grid grid-cols-3 gap-2">
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setDifficulty(opt.value)}
                className={cn(
                  'flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-sm font-medium transition-all',
                  difficulty === opt.value
                    ? opt.color + ' border-2 shadow-sm'
                    : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300',
                )}
              >
                <span className="text-lg">{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 태그 */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700">태그 <span className="text-gray-400 font-normal">(쉼표로 구분)</span></label>
          <Input
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="예: 건강, 운동, 아침"
          />
        </div>

        {/* 공개 여부 */}
        <div className="flex items-center justify-between py-1">
          <div>
            <p className="text-sm font-semibold text-gray-700">공개 루틴으로 등록</p>
            <p className="text-xs text-gray-400 mt-0.5">다른 사용자가 탐색에서 볼 수 있어요</p>
          </div>
          <button
            type="button"
            onClick={() => setIsPublic(!isPublic)}
            className={cn(
              'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none',
              isPublic ? 'bg-[var(--color-brand)]' : 'bg-gray-200',
            )}
          >
            <span
              className={cn(
                'inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out',
                isPublic ? 'translate-x-5' : 'translate-x-0',
              )}
            />
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-500">⚠ {error}</p>
        )}

        <Button type="submit" size="full" disabled={isLoading} className="mt-2">
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              저장 중...
            </>
          ) : (
            isEdit ? '수정 완료' : '루틴 추가'
          )}
        </Button>
      </form>
    </div>
  )
}
