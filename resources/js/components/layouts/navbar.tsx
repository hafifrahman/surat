import clsx from 'clsx'

import { ModeToggle } from '../ui/theme'

import { useSidebar } from './sidebar'

export const Navbar = () => {
  const { open, toggle } = useSidebar()
  return (
    <nav className='fixed z-30 w-full border-b border-border/60 bg-sidebar shadow-sm'>
      <div className='p-3 lg:px-5 lg:pl-3'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center justify-start'>
            <button
              aria-expanded='true'
              aria-controls='sidebar'
              className='cursor-pointer rounded-sm p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:ring-2 focus:ring-ring/30 lg:hidden'
              onClick={toggle}
            >
              <svg
                className={clsx('size-6', { hidden: open })}
                fill='currentColor'
                viewBox='0 0 20 20'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  d='M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z'
                  clipRule='evenodd'
                />
              </svg>
              <svg
                className={clsx('size-6', { hidden: !open })}
                fill='currentColor'
                viewBox='0 0 20 20'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z'
                  clipRule='evenodd'
                />
              </svg>
            </button>
            <div className='ml-2 flex items-center'>
              {/* <i className='fa-solid fa-envelope-open-text me-3 text-3xl text-slate-700 dark:text-slate-300' /> */}
              <span className='self-center text-xl font-semibold whitespace-nowrap text-foreground uppercase sm:text-2xl'>
                Manajemen Surat
              </span>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            {/* Search mobile */}
            <button id='toggleSidebarMobileSearch'></button>

            <ModeToggle />

            <div
              id='tooltip-toggle'
              role='tooltip'
              className='tooltip invisible absolute z-10 inline-block rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground opacity-0 shadow-sm transition-opacity duration-300'
            >
              Toggle dark mode
              <div className='tooltip-arrow' data-popper-arrow></div>
            </div>
            {/* Profile */}
            <div className='ml-2 flex items-center'>
              <div>
                <button
                  type='button'
                  className='flex rounded-full bg-muted text-sm transition-colors'
                  id='user-menu-button-2'
                  aria-expanded='false'
                  data-dropdown-toggle='dropdown-2'
                >
                  <span className='sr-only'>Open user menu</span>
                  <svg
                    className='size-8'
                    aria-hidden='true'
                    xmlns='http://www.w3.org/2000/svg'
                    width={24}
                    height={24}
                    fill='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      fillRule='evenodd'
                      d='M12 20a7.966 7.966 0 0 1-5.002-1.756l.002.001v-.683c0-1.794 1.492-3.25 3.333-3.25h3.334c1.84 0 3.333 1.456 3.333 3.25v.683A7.966 7.966 0 0 1 12 20ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10c0 5.5-4.44 9.963-9.932 10h-.138C6.438 21.962 2 17.5 2 12Zm10-5c-1.84 0-3.333 1.455-3.333 3.25S10.159 13.5 12 13.5c1.84 0 3.333-1.455 3.333-3.25S13.841 7 12 7Z'
                      clipRule='evenodd'
                    />
                  </svg>
                </button>
              </div>
              {/* Dropdown menu */}
              <div
                className='z-50 my-4 hidden list-none divide-y divide-border rounded-sm border-border/60 bg-popover text-base text-popover-foreground shadow-sm'
                id='dropdown-2'
              >
                <div className='px-4 py-3' role='none'>
                  <p className='text-sm font-medium' role='none'>
                    Percobaan
                  </p>
                  <p
                    className='truncate text-sm font-medium text-muted-foreground'
                    role='none'
                  >
                    percobaan@example.com
                  </p>
                </div>
                <ul className='py-1' role='none'>
                  <li>
                    <a
                      href='/profile'
                      className='block px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
                      role='menuitem'
                    >
                      Profile
                    </a>
                  </li>
                  <li>
                    <a
                      href='/logout'
                      className='block px-4 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground'
                      role='menuitem'
                    >
                      Sign out
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
