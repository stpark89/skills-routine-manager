import { create } from 'zustand'

interface AuthUser {
  id: string
  name: string
  email: string
}

interface AuthStore {
  user: AuthUser | null
  isAuthenticated: boolean

  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
}

// 목업 계정
const MOCK_ACCOUNTS: { email: string; password: string; user: AuthUser }[] = [
  {
    email: 'demo@routine.app',
    password: '1234',
    user: { id: 'user-1', name: '나', email: 'demo@routine.app' },
  },
]

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,

  login: async (email, password) => {
    // 실제 API 연동 시 여기서 fetch
    await new Promise((r) => setTimeout(r, 600))
    const match = MOCK_ACCOUNTS.find(
      (a) => a.email === email && a.password === password,
    )
    if (!match) {
      return { ok: false, error: '이메일 또는 비밀번호가 올바르지 않습니다.' }
    }
    set({ user: match.user, isAuthenticated: true })
    return { ok: true }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
  },
}))
