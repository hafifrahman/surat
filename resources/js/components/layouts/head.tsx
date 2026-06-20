import { Helmet, HelmetData } from 'react-helmet-async'

type HeadProps = {
  title?: string
  description?: string
  children?: React.ReactNode
}

const helmetData = new HelmetData({})

export const Head = ({ title, description, children }: HeadProps) => {
  return (
    <Helmet
      helmetData={helmetData}
      title={title ? `${title} | Manajemen Surat` : undefined}
      defaultTitle='Manajemen Surat'
    >
      <meta name='description' content={description} />
      {children}
    </Helmet>
  )
}
