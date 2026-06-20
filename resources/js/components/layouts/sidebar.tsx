import clsx from 'clsx'
import { createContext, useContext, useMemo, useState } from 'react'
import type { IconType } from 'react-icons'
import { LuLayoutDashboard, LuUsers } from 'react-icons/lu'
import { NavLink } from 'react-router'

import { paths } from '@/config/paths'

type SidebarContextType = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  toggle: () => void
}

const SidebarContext = createContext<SidebarContextType | null>(null)

export const SidebarProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [open, setOpen] = useState(false)

  const value = useMemo(
    () => ({
      open,
      setOpen,
      toggle: () => setOpen(prev => !prev),
    }),
    [open],
  )

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

export const useSidebar = () => {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error('useSidebar must be within SidebarProvider')
  return ctx
}

type SidebarMenuItemProps = {
  url?: string
  title: string
  icon: IconType
}

type SidebarMenuLinkProps = React.ComponentProps<typeof NavLink> &
  SidebarMenuItemProps

export const SidebarMenuLink = ({
  title,
  icon: NavLinkIcon,
  className,
  ...props
}: SidebarMenuLinkProps) => {
  return (
    <NavLink
      className={({ isActive }) =>
        clsx(
          'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-150',
          isActive ? 'bg-sidebar-accent' : 'hover:bg-sidebar-accent',
          className,
        )
      }
      {...props}
    >
      <NavLinkIcon className='size-4 text-muted-foreground transition duration-75' />
      <span className='truncate'>{title}</span>
    </NavLink>
  )
}

const SidebarMenuItem = ({ items }: { items: SidebarMenuItemProps[] }) => {
  return (
    <ul className='space-y-2 pb-2'>
      {items.map(item => (
        <SidebarMenuLink
          key={item.title}
          to={item.url as string}
          title={item.title}
          icon={item.icon}
        />
      ))}
    </ul>
  )
}

export const Sidebar = () => {
  const { open, toggle } = useSidebar()

  const items: SidebarMenuItemProps[] = [
    {
      title: 'Dashbard',
      url: paths.dashboard.getHref(),
      icon: LuLayoutDashboard,
    },
    {
      title: 'Pengguna',
      url: paths.users.getHref(),
      icon: LuUsers,
    },
  ]

  return (
    <>
      <aside
        className={clsx(
          'fixed top-0 left-0 z-20 h-full w-64 shrink-0 flex-col bg-sidebar pt-16 shadow-sm lg:flex',
          { hidden: !open },
        )}
        aria-label='Sidebar'
      >
        <div className='relative flex min-h-screen flex-1 flex-col border-r border-border/60 pt-0'>
          <div className='flex flex-1 flex-col overflow-y-auto pt-5 pb-4'>
            <div className='flex-1 space-y-1 divide-y divide-border px-3'>
              <SidebarMenuItem items={items} />
            </div>
          </div>
        </div>
      </aside>
      <div
        className={clsx(
          'fixed inset-0 z-10 bg-foreground/10 backdrop-blur-sm',
          { hidden: !open },
        )}
        onClick={toggle}
      />
    </>
  )
}
