import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from './Header'
import Footer from './Footer'
import SeoHead from '../SeoHead'
import { seoPages } from '../../data/seoPages'
import { siteUrl } from '../../lib/seo'

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Svitart Deko',
  description: 'Металеві двері, ворота та конструкції у Харкові. Виробництво, замір, монтаж. Загальнобудівельні роботи.',
  url: siteUrl || undefined,
  telephone: '+380677527969',
  email: 'info@svitart-deko.com.ua',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'вул. Григорія Сковороди 56/1',
    addressLocality: 'Харків',
    addressCountry: 'UA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 50.0003456,
    longitude: 36.2442414,
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '18:00', description: 'за домовленістю' },
  ],
}

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const staticSeo = seoPages[pathname]

  useEffect(() => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [pathname])

  return (
    <>
      {staticSeo && (
        <SeoHead
          title={staticSeo.title}
          description={staticSeo.description}
          canonicalPath={pathname}
        />
      )}
      <Helmet>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      </Helmet>
      <Header />
      <main className="main-content" style={{ minHeight: '60vh' }}>{children}</main>
      <Footer />
    </>
  )
}
