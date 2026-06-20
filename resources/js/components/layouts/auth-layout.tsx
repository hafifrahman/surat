export const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='mx-auto flex flex-col items-center justify-center px-6 pt-8 md:h-screen'>
      <div className='w-full max-w-xl space-y-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800'>
        {children}
      </div>
    </div>
  )
}
