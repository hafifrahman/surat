import type { FieldError } from 'react-hook-form'
import { InputError } from './input-error'

type FieldWrapperProps = {
  children: React.ReactNode
  className?: string
  error?: FieldError
  label?: string
}

export const FieldWrapper = ({ error, label, children }: FieldWrapperProps) => {
  return (
    <div>
      <label htmlFor={label}>{label}</label>
      {children}
      <InputError errorMessage={error} />
    </div>
  )
}
