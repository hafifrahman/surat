import type { FieldError } from 'react-hook-form'

export const InputError = ({ errorMessage }: { errorMessage?: FieldError }) => {
  if (!errorMessage) return null

  return (
    <p className='mt-2 text-sm text-red-600 dark:text-red-500'>
      {errorMessage.message}
    </p>
  )
}
