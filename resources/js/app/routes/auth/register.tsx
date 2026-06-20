import { useNavigate, useSearchParams } from 'react-router'

import { AuthLayout } from '@/components/layouts/auth-layout'
import { paths } from '@/config/paths'
import { RegisterForm } from '@/features/auth/register-form'

const RegisterRoute = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectTo = searchParams.get('redirectTo')

  return (
    <AuthLayout>
      <h2 className='text-2xl font-bold text-slate-900 dark:text-white'>
        Register
      </h2>
      <RegisterForm
        onSuccess={() => {
          navigate(redirectTo ? redirectTo : paths.dashboard.getHref(), {
            replace: true,
          })
        }}
      />
    </AuthLayout>
  )
}

export default RegisterRoute
