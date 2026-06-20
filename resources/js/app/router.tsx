import { Navigate, Outlet, Route, Routes } from 'react-router'

import { paths } from '@/config/paths'
import { useUser } from '@/lib/auth'

import LoginRoute from './routes/auth/login'
import RegisterRoute from './routes/auth/register'
import DashboardRoute from './routes/dashboard'
import UsersRoute from './routes/users'

export const AppRouter = () => {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route
          path='/'
          element={<Navigate to={paths.dashboard.getHref()} replace />}
        />
        <Route path={paths.dashboard.getHref()} element={<DashboardRoute />} />
        <Route path={paths.users.getHref()} element={<UsersRoute />} />
      </Route>

      <Route
        element={
          <ProtectedRoute type='guest' redirect={paths.dashboard.getHref()} />
        }
      >
        <Route
          path={paths.auth.register.getHref()}
          element={<RegisterRoute />}
        />
        <Route path={paths.auth.login.getHref()} element={<LoginRoute />} />
      </Route>
    </Routes>
  )
}

type ProtectedRouteProps = {
  type?: 'auth' | 'guest'
  redirect?: string
}

const ProtectedRoute = ({
  type = 'auth',
  redirect = paths.auth.login.getHref(),
}: ProtectedRouteProps) => {
  const user = useUser()

  if (user.isPending) {
    return <p>Loading...</p>
  }

  const isUnauthorized = type === 'auth' ? !user.data : !!user.data

  if (isUnauthorized) return <Navigate to={redirect} replace />

  return <Outlet />
}
