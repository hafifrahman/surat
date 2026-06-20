export const Footer = ({
  year = new Date().getFullYear(),
}: {
  year?: number
}) => {
  return (
    <footer className='mt-4 border-t border-border/60'>
      <p className='my-6 text-center text-sm'>
        &copy; {year} All rights reserved.
      </p>
    </footer>
  )
}
