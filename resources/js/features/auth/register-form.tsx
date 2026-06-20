import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { paths } from '@/config/paths'
import { registerInputSchema, useRegister } from '@/lib/auth'

type RegisterFormProps = {
  onSuccess: () => void
}

export const RegisterForm = ({ onSuccess }: RegisterFormProps) => {
  const registering = useRegister({ onSuccess })

  return (
    <Form
      onSubmit={values => registering.mutate(values)}
      schema={registerInputSchema}
      options={{
        shouldUnregister: true,
      }}
    >
      {({ register, formState: { errors } }) => (
        <>
          <Input
            label='Name'
            error={errors.name}
            registration={register('name')}
            autoFocus
          />
          <Input
            type='email'
            label='Email'
            error={errors.email}
            registration={register('email')}
          />
          <Input
            type='password'
            label='Password'
            error={errors.password}
            registration={register('password')}
          />
          <div className='space-x-2'>
            <Button
              className='mb-3 w-full px-5 py-3 sm:mb-0 sm:w-auto'
              isLoading={registering.isPaused}
            >
              Register
            </Button>
            <Link to={paths.auth.login.getHref()}>
              <Button
                type='button'
                className='mb-3 w-full px-5 py-3 sm:mb-0 sm:w-auto'
                variant='secondary'
              >
                Login
              </Button>
            </Link>
          </div>
        </>
      )}
    </Form>
  )
}
