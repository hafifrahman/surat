import { Footer } from './footer'
import { Head } from './head'
import { Navbar } from './navbar'
import { Sidebar, SidebarProvider } from './sidebar'

type AppLayoutProps = {
  title?: string
  description?: string
  children: React.ReactNode
}

export const AppLayout = ({ title, description, children }: AppLayoutProps) => {
  return (
    <SidebarProvider>
      <Head title={title} description={description} />

      <Navbar />

      <Sidebar />

      <div className='flex'>
        <div
          id='main-content'
          className='relative size-full overflow-y-auto pt-16 lg:ml-64'
        >
          <div className='px-4 pt-6'>{children}</div>
          <Footer />
        </div>
      </div>
    </SidebarProvider>
  )
}
