import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthGuard } from '@/adapters/in/components/AuthGuard'
import { Layout } from '@/adapters/in/components/Layout'
import { LoginPage } from '@/adapters/in/pages/LoginPage'
import { HomePage } from '@/adapters/in/pages/HomePage'
import { RoutineListPage } from '@/adapters/in/pages/RoutineListPage'
import { RoutineFormPage } from '@/adapters/in/pages/RoutineFormPage'
import { MonthlyStatsPage } from '@/adapters/in/pages/MonthlyStatsPage'
import { ExplorePage } from '@/adapters/in/pages/ExplorePage'
import { RankingPage } from '@/adapters/in/pages/RankingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 공개 라우트 */}
        <Route path="/login" element={<LoginPage />} />

        {/* 인증 필요 라우트 */}
        <Route element={<AuthGuard />}>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="/routines" element={<RoutineListPage />} />
            <Route path="/routines/new" element={<RoutineFormPage />} />
            <Route path="/routines/:id/edit" element={<RoutineFormPage />} />
            <Route path="/stats" element={<MonthlyStatsPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/ranking" element={<RankingPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
