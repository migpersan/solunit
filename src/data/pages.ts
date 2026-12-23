import { publications, route, type PublicationId } from './editorial'
import { services } from './content'
import { organizationId, organizationNode, owner, websiteId } from './legal'

export type ServiceId = (typeof services)[number]['slug']

const serviceMeta = Object.fromEntries(
  services.map((service) => [
    service.slug,
    {
      title: service.heading + ' | Solunit',
      description: service.summary,
      canonical: owner.site + 'servicios/' + service.slug,
    },
  ]),
) as Record<ServiceId, { title: string; description: string; canonical: string }>

export const pageMeta = {
  ...serviceMeta,
  ...(Object.fromEntries(
    publications.map((p) => [
      p.slug,
      {
        title: p.title + ' | Solunit',
        description: p.intro,
        canonical: owner.site.slice(0, -1) + route(p.slug),
      },
    ]),
  ) as Record<PublicationId, { title: string; description: string; canonical: string }>),
  home: {
    title: 'Desarrollo de software a medida y aplicaciones | Solunit',
    description:
      'Desarrollamos software a medida, aplicaciones web y móviles para empresas. Conectamos sistemas, automatizamos procesos y mantenemos aplicaciones existentes.',
    canonical: owner.site,
  },
  'aviso-legal': {
    title: 'Aviso legal — Solunit',
    // El documento va en el texto de la página, no en la ficha: Google y las
    // tarjetas sociales leen esta frase.
    description: `Titular de solunit.es: ${owner.name}. Identidad, domicilio y condiciones de uso del sitio, conforme a la Ley 34/2002.`,
    canonical: `${owner.site}aviso-legal`,
  },
  privacidad: {
    title: 'Privacidad — Solunit',
    description: `Datos que trata ${owner.name} en solunit.es, con qué fin, durante cuánto tiempo y cómo ejercer tus derechos.`,
    canonical: `${owner.site}privacidad`,
  },
} as const

export type PageId = keyof typeof pageMeta

/** Título visible del documento. La ficha (`title`) añade la marca. */
export const pageHeading = {
  ...(Object.fromEntries(publications.map((p) => [p.slug, p.title])) as Record<
    PublicationId,
    string
  >),
  ...(Object.fromEntries(services.map((service) => [service.slug, service.heading])) as Record<
    ServiceId,
    string
  >),
  'aviso-legal': 'Aviso legal',
  privacidad: 'Privacidad',
} as const satisfies Record<Exclude<PageId, 'home'>, string>

/**
 * Grafo de la página. La organización y el sitio van en todas.
 * La portada enlaza las fichas de servicio.
 * El aviso y la privacidad añaden la fecha que ya se lee y la ruta hasta esa página.
 * El documento de identidad no entra: está en el texto del aviso legal.
 */
export function pageJsonLd(page: PageId) {
  const meta = pageMeta[page]
  const webpage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${meta.canonical}#pagina`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: 'es',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
  }
  const graph: Record<string, unknown>[] = [
    organizationNode(),
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: owner.sign,
      alternateName: owner.signLong,
      url: owner.site,
      inLanguage: 'es',
      publisher: { '@id': organizationId },
    },
    webpage,
  ]

  if (page !== 'home') {
    const crumbId = `${meta.canonical}#ruta`
    const service = services.find((item) => item.slug === page)
    if (service) {
      const id = meta.canonical + '#servicio'
      webpage.mainEntity = { '@id': id }
      graph.push({
        '@type': 'Service',
        '@id': id,
        name: service.heading,
        description: service.summary,
        url: meta.canonical,
        provider: { '@id': organizationId },
      })
    } else if (page !== 'privacidad' && page !== 'aviso-legal') {
      const id = meta.canonical + '#articulo'
      webpage.mainEntity = { '@id': id }
      graph.push({
        '@type': 'Article',
        '@id': id,
        headline: pageHeading[page],
        url: meta.canonical,
        description: meta.description,
        inLanguage: 'es',
        author: { '@id': organizationId },
        publisher: { '@id': organizationId },
      })
    } else {
      webpage.dateModified = owner.updated
    }
    webpage.breadcrumb = { '@id': crumbId }
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': crumbId,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: owner.site,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: pageHeading[page],
          item: meta.canonical,
        },
      ],
    })
  }

  if (page === 'home') {
    graph.push({
      '@type': 'ItemList',
      '@id': `${owner.site}#servicios`,
      name: 'Servicios',
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          '@id': serviceMeta[service.slug].canonical + '#servicio',
          url: serviceMeta[service.slug].canonical,
          provider: { '@id': organizationId },
        },
      })),
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function pageFromPath(pathname: string): PageId {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/aviso-legal') return 'aviso-legal'
  if (path === '/privacidad') return 'privacidad'
  const publication = publications.find((p) => route(p.slug) === path)
  if (publication) return publication.slug
  return services.find((item) => path === '/servicios/' + item.slug)?.slug ?? 'home'
}
