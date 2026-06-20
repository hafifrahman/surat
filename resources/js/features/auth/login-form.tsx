import { Checkbox, Label } from 'flowbite-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { paths } from '@/config/paths'
import { loginInputSchema, useLogin } from '@/lib/auth'

type LoginFormProps = {
  onSuccess: () => void
}

export const LoginForm = ({ onSuccess }: LoginFormProps) => {
  const login = useLogin({ onSuccess })

  return (
    <Form
      onSubmit={values => login.mutate(values)}
      schema={loginInputSchema}
      options={{
        shouldUnregister: true,
      }}
    >
      {({ register, formState: { errors } }) => (
        <>
          <Input
            label='Email'
            error={errors.email}
            registration={register('email')}
            autoFocus
          />
          <Input
            type='password'
            label='Password'
            error={errors.password}
            registration={register('password')}
          />
          <div className='flex items-center gap-2'>
            <Checkbox id='remember' />
            <Label htmlFor='remember'>Remember me</Label>
          </div>
          <div className='space-x-2'>
            <Button className='mb-3 w-full px-5 py-3 sm:mb-0 sm:w-auto'>
              Login
            </Button>
            <Link to={paths.auth.register.getHref()}>
              <Button
                type='button'
                className='mb-3 w-full px-5 py-3 sm:mb-0 sm:w-auto'
                variant='secondary'
              >
                Register
              </Button>
            </Link>
          </div>
        </>
      )}
    </Form>
  )
}
