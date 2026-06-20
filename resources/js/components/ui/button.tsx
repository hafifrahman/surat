import clsx from 'clsx'
import { forwardRef } from 'react'

const variants = {
  primary:
    'bg-blue-700 hover:bg-blue-800 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800',
  secondary:
    'bg-slate-600 hover:bg-slate-700 focus:ring-slate-300 dark:bg-slate-500 dark:hover:bg-slate-600 dark:focus:ring-slate-700',
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      isLoading,
      variant = 'primary',
      className,
      disabled,
      type = 'submit',
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={clsx(
          'inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-white transition duration-150 ease-in-out focus:ring-4 disabled:pointer-events-none disabled:opacity-50',
          variants[variant],
          className,
        )}
        disabled={isLoading || disabled}
        {...props}
      >
        {isLoading ? 'Loading...' : children}
      </button>
    )
  },
)
Button.displayName = 'Button'
