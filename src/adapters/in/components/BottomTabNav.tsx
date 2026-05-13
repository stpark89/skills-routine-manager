import { useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'

const TABS = [
  { path: '/', label: '오늘', icon: '☀️' },
  { path: '/routines', label: '루틴', icon: '📋' },
  { path: '/stats', label: '통계', icon: '📊' },
  { path: '/explore', label: '탐색', icon: '🔍' },
  { path: '/ranking', label: '랭킹', icon: '🏆' },
]

export const BottomTabNav = () => {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-gray-100 flex z-50 shadow-[0_-1px_8px_rgba(0,0,0,0.06)]">
      {TABS.map((tab) => {
        const isActive = location.pathname === tab.path
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className={cn(
              'flex-1 flex flex-col items-center gap-0.5 py-2 pb-3 text-[10px] font-medium transition-colors border-none bg-transparent cursor-pointer',
              isActive ? 'text-[var(--color-brand)]' : 'text-gray-400',
            )}
          >
            <span className="text-xl leading-tight">{tab.icon}</span>
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}
