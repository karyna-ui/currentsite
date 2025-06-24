export function createSEO(field, configField) {
  const title = field?.[0]?.title || configField?.[0]?.title
  const description = field?.[0]?.description || configField?.[0]?.description
  const image = {
    url: field?.[0]?.og_image?.filename || configField?.[0]?.og_image?.filename,
    width: 1200,
    height: 630,
  }

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://hyperbolic.xyz'),
    title,
    description,
    openGraph: {
      title,
      type: 'website',
      description,
      locale: 'en_US',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    icons: {
      icon: [
        { url: '/favicon.ico' },
        { url: '/favicon-dark.ico', media: '(prefers-color-scheme: dark)' },
      ],
    },
  }
}
