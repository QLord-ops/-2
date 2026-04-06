import { Helmet } from 'react-helmet-async'
import { siteUrl, defaultOgImage, siteName } from '../lib/seo'

export default function SeoHead({ title, description, canonicalPath, ogImage }) {
  const canonical = siteUrl && canonicalPath ? `${siteUrl}${canonicalPath}` : null
  const ogImg = ogImage ? (ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`) : (siteUrl ? `${siteUrl}${defaultOgImage}` : null)
  const ogUrl = siteUrl && canonicalPath ? `${siteUrl}${canonicalPath}` : null

  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {ogUrl && <meta property="og:url" content={ogUrl} />}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      {ogImg && <meta property="og:image" content={ogImg} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="uk_UA" />
    </Helmet>
  )
}
