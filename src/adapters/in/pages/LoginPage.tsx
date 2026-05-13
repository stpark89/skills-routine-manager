import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { useAuthStore } from '@/adapters/out/stores/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError('이메일과 비밀번호를 입력해주세요.')
      return
    }
    setError('')
    setIsLoading(true)
    const result = await login(email, password)
    setIsLoading(false)
    if (result.ok) {
      navigate('/')
    } else {
      setError(result.error ?? '로그인 실패')
    }
  }

  const handleDemoLogin = async () => {
    setEmail('demo@routine.app')
    setPassword('1234')
    setError('')
    setIsLoading(true)
    const result = await login('demo@routine.app', '1234')
    setIsLoading(false)
    if (result.ok) navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* 로고/헤더 */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--color-brand)] mb-4 shadow-lg shadow-blue-200">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">루틴 매니저</h1>
          <p className="mt-1 text-sm text-gray-500">매일의 루틴으로 더 나은 내가 되세요</p>
        </div>

        {/* 로그인 카드 */}
        <Card className="shadow-xl shadow-gray-100 border-gray-100">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">로그인</CardTitle>
            <CardDescription>계정에 로그인하여 루틴을 시작하세요</CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700" htmlFor="email">
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700" htmlFor="password">
                  비밀번호
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  disabled={isLoading}
                />
              </div>

              {error && (
                <p className="text-sm text-red-500 flex items-center gap-1.5">
                  <span className="text-red-400">⚠</span>
                  {error}
                </p>
              )}
            </CardContent>

            <CardFooter className="flex flex-col gap-3">
              <Button type="submit" size="full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    로그인 중...
                  </>
                ) : (
                  '로그인'
                )}
              </Button>

              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-2 text-gray-400">또는</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="full"
                onClick={handleDemoLogin}
                disabled={isLoading}
              >
                🎯 데모 계정으로 시작하기
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* 데모 안내 */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-xs text-blue-600 text-center font-medium">데모 계정</p>
          <p className="text-xs text-blue-500 text-center mt-0.5">
            demo@routine.app / 1234
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          계정이 없으신가요?{' '}
          <button className="text-[var(--color-brand)] font-medium hover:underline">
            회원가입
          </button>
        </p>
      </div>
    </div>
  )
}
