import { useNavigate, useSearchParams } from 'react-router'

import { AuthLayout } from '@/components/layouts/auth-layout'
import { paths } from '@/config/paths'
import { LoginForm } from '@/features/auth/login-form'

const LoginRoute = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get('redirectTo')

  return (
    <AuthLayout>
      <h2 className='text-2xl font-bold text-slate-900 dark:text-white'>
        Login
      </h2>
      <LoginForm
        onSuccess={() => {
          navigate(redirectTo ? redirectTo : paths.dashboard.getHref(), {
            replace: true,
          })
        }}
      />
    </AuthLayout>
  )
}

export default LoginRoute
