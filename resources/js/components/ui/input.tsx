import clsx from 'clsx'
import { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { FieldWrapper } from './field-wrapper'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: FieldError
  registration: Partial<UseFormRegisterReturn>
}

export const Input = ({
  label,
  error,
  registration,
  type = 'text',
  className,
  ...props
}: InputProps) => {
  return (
    <FieldWrapper label={label} error={error}>
      <input
        type={type}
        id={label}
        className={clsx(
          'mt-2 block w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-slate-900 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-400 dark:focus:border-primary-500 dark:focus:ring-primary-500',
          className,
        )}
        {...registration}
        {...props}
      />
    </FieldWrapper>
  )
}
