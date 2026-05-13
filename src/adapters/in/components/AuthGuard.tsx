import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/adapters/out/stores/authStore'

export const AuthGuard = () => {
  const { isAuthenticated } = useAuthStore()
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}
