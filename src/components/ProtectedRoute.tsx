import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

export type PortalRole = 'student' | 'admin'

interface ProtectedRouteProps {
  role: PortalRole
  children: ReactNode
}

export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const location = useLocation()
  const activeRole = sessionStorage.getItem('cs-connect-role')

  if (activeRole !== role) {
    const loginPath = role === 'admin' ? '/admin-login' : '/student-login'
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />
  }

  return <>{children}</>
}
