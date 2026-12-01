import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from '../data/siteConfig';

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  includeLocalBusiness?: boolean;
}

export default function SEOHead({
  title,
  description,
  path = '/',
  type = 'website',
  includeLocalBusiness = false,
}: SEOHeadProps) {
  const canonicalUrl = `${SITE_CONFIG.canonicalBase}${path === '/' ? '' : path}`;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: SITE_CONFIG.brandFull,
    description: SITE_CONFIG.gbpDescription,
    url: SITE_CONFIG.canonicalBase,
    telephone: SITE_CONFIG.phoneDisplay,
    hasMap: SITE_CONFIG.googleMapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Shop No. 7040, 7th Floor, Roongtha Shopping Hub, Indira Nagar, Agra-Mumbai Highway',
      addressLocality: 'Nashik',
      addressRegion: 'Maharashtra',
      postalCode: '422009',
      addressCountry: 'IN',
    },
    medicalSpecialty: [
      'Pediatric Audiology',
      'Speech-Language Pathology',
      'Pediatric Occupational Therapy',
      'Sensory Integration',
      'Special Education',
      'Early Intervention',
    ],
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${SITE_CONFIG.canonicalBase}/images/hero-family-reading.webp`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {includeLocalBusiness && (
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      )}
    </Helmet>
  );
}
