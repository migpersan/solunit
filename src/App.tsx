import './studio.css'
import { Knowledge, Publication, ServiceDemo, Related } from './Editorial'
import { route, type PublicationId } from './data/editorial'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'
import {
  brand,
  contact,
  hero,
  lab,
  projects,
  featuredProjects,
  method,
  nav,
  serviceDomId,
  services,
} from './data/content'
import { owner } from './data/legal'
import { pageMeta, type PageId, type ServiceId } from './data/pages'
import LegalPage, { Crumb } from './LegalPage'

// Mismo trazo que public/mark.svg. La 404 lo repite en su HTML:
// un img no deja que el contraste alto cambie el relleno.
// En la página va dentro del HTML: la cabecera no espera otra petición.
function Mark() {
  return (
    <span className="mark">
      <svg viewBox="0 0 446 392" width={446} height={392} fill="none" aria-hidden="true">
        <path
          fill="#47C1EA"
          d="M 84 389.7 L 139.3 333.6 L 194.5 278.7 L 229.2 278.9 C 262.4 279.1 264.2 279 268.7 277 C 277.5 273.2 277.8 272.1 278 246.4 L 278.1 224 L 236.8 224 L 195.5 224 L 140 279.5 L 84.5 335 L 42.3 335 L 0 334.2 L 83 250.5 L 166 167.3 L 139 167 L 112 167 L 112 133.5 L 112 99.9 L 115.1 91.7 C 118.7 82.4 121.2 78.7 129 71.2 C 135.9 64.5 140.5 61.8 150.5 58.3 C 158.4 55.7 159 55.6 191.2 55.1 L 223.9 54.5 L 251.1 27.2 L 278.4 0 L 320.2 0 L 362 0.8 L 306.8 56.8 L 251.6 112 L 215.5 112 C 175.4 112 174.8 112.1 170.3 118.8 C 168.2 121.9 168.1 123.2 168 144.5 L 167.9 167 L 209.2 167 L 250.5 167 L 306.5 111 L 362.5 55 L 404.2 55 L 446 55.9 L 363.5 139.2 L 281 222.4 L 307.8 223 L 334.5 223 L 334.3 255.2 L 333.7 291.3 L 329.1 303.5 C 321.5 319 308.5 329.3 291.6 333.1 C 284.7 334.7 278.9 335 253.5 335 L 223.5 335 L 195.5 363 L 167.4 391 L 125.7 391 L 84 389.7 Z"
        />
        <path fill="#29AAE1" d="M 170 170 L 252 170 L 276 220 L 194 220 Z" />
      </svg>
    </span>
  )
}

// ☰ y ✕ no están en Manrope ni en Syne. El navegador las saca de otra
// familia y el icono abierto no mide lo mismo que el cerrado. El trazo
// vive en el botón y usa su color.
function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" width={20} height={20} fill="none" aria-hidden="true">
      <path
        d={open ? 'M5 5 L15 15 M15 5 L5 15' : 'M3.5 5.5 H16.5 M3.5 10 H16.5 M3.5 14.5 H16.5'}
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  )
}

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    const visible = new Set<string>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setActive(ids.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}

function headingIn(target: HTMLElement) {
  if (target.matches('h1, h2, h3')) return target
  return target.querySelector<HTMLElement>('h1, h2, h3')
}

// Si el HTML llegó sin contenido, el navegador no pudo saltar al ancla de la URL.
// El foco va al título, que sí muestra anillo; la sección no.
function useHashOnLoad() {
  useEffect(() => {
    const place = (allowScroll: boolean) => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      if (!hash) return
      const target = document.getElementById(hash)
      if (!target) return
      const focusTarget = headingIn(target) ?? target
      const active = document.activeElement
      // Solo corregimos el foco si sigue en la región o en el documento.
      // No se lo quitamos a quien ya pasó a un control.
      if (active === document.body || active === document.documentElement || active === target) {
        focusTarget.focus({ preventScroll: true })
      }
      if (allowScroll && window.scrollY === 0) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    }

    const onFocusIn = (event: FocusEvent) => {
      const hash = decodeURIComponent(window.location.hash.slice(1))
      const target = hash ? document.getElementById(hash) : null
      if (target && event.target === target) place(false)
    }

    // Atrás y adelante restauran el scroll solos. El foco hay que moverlo
    // aquí: si se queda en el destino, el siguiente tecleo vuelve a bajar.
    const onNavigate = () => {
      window.setTimeout(() => {
        const hash = decodeURIComponent(window.location.hash.slice(1))
        if (!hash) {
          const hero = document.getElementById('hero-title')
          if (hero && document.activeElement !== hero) {
            hero.focus({ preventScroll: true })
          }
          return
        }

        const target = document.getElementById(hash)
        if (!target) return
        const heading = headingIn(target) ?? target
        if (document.activeElement !== heading) heading.focus({ preventScroll: true })
      }, 0)
    }

    place(true)
    document.addEventListener('focusin', onFocusIn)
    window.addEventListener('hashchange', onNavigate)
    window.addEventListener('popstate', onNavigate)
    const later = window.setTimeout(() => {
      document.removeEventListener('focusin', onFocusIn)
      place(false)
    }, 500)
    return () => {
      document.removeEventListener('focusin', onFocusIn)
      window.removeEventListener('hashchange', onNavigate)
      window.removeEventListener('popstate', onNavigate)
      window.clearTimeout(later)
    }
  }, [])
}

const navIds = nav.map((item) => item.href.slice(1))

function isPlainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
}

// El ancla apunta a la sección. El foco va al título: es lo que se oye
// y lo que queda visible bajo la cabecera. La sección entera no.
function followAnchor(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!isPlainClick(event)) return
  const target = document.getElementById(decodeURIComponent(href.slice(1)))
  if (!target) return
  event.preventDefault()
  // Si el menú móvil dejó el contenido inerte, el título no puede recibir el foco.
  const main = document.getElementById('contenido')
  if (main) main.inert = false
  document.body.style.overflow = ''
  // El historial guarda la posición de este momento. Si se desplaza antes,
  // Atrás se queda en el destino y no recupera el punto de partida.
  if (decodeURIComponent(window.location.hash) !== href) history.pushState(null, '', href)
  const heading = headingIn(target)
  ;(heading ?? target).focus({ preventScroll: true })
  // El CSS pide un salto suave. Con el foco ya en el título, ese salto
  // lo deja fuera hasta que termina: el siguiente Tab sale de un sitio
  // que no se ve. La carga con ancla ya usa el salto inmediato.
  target.scrollIntoView({ behavior: 'instant' })
}

function revealInMenu(item: HTMLElement, menu: HTMLElement) {
  const pad = 6
  const itemRect = item.getBoundingClientRect()
  const menuRect = menu.getBoundingClientRect()
  if (itemRect.top < menuRect.top + pad) {
    menu.scrollTop -= menuRect.top + pad - itemRect.top
  } else if (itemRect.bottom > menuRect.bottom - pad) {
    menu.scrollTop += itemRect.bottom - (menuRect.bottom - pad)
  }
}

function Header({ home }: { home: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(navIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    // La marca y «Hablemos» siguen a la vista, fuera del velo. Si quedan
    // inertes, el toque no hace nada. El resto de la página sí se bloquea.
    const locked = [
      document.querySelector('.skip-link'),
      document.querySelector('.nav-links'),
      document.querySelector('.nav-cta'),
      document.getElementById('contenido'),
      document.querySelector('.site-footer'),
    ].filter((node): node is HTMLElement => node instanceof HTMLElement)

    for (const node of locked) node.inert = open
    return () => {
      document.body.style.overflow = ''
      for (const node of locked) node.inert = false
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const nav = document.getElementById('mobile-nav')
    const items = () => {
      const links = nav ? [...nav.querySelectorAll<HTMLElement>('a[href]')] : []
      const chrome = [
        document.querySelector<HTMLElement>('.site-header .brand-lockup'),
        document.querySelector<HTMLElement>('.nav-cta-compact'),
        toggleRef.current,
      ].filter((el): el is HTMLElement => el instanceof HTMLElement)
      return [...chrome, ...links]
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = items()
      if (focusable.length === 0) return
      event.preventDefault()
      const index = focusable.indexOf(document.activeElement as HTMLElement)
      const nextIndex = event.shiftKey
        ? index <= 0
          ? focusable.length - 1
          : index - 1
        : index === -1 || index >= focusable.length - 1
          ? 0
          : index + 1
      const next = focusable[nextIndex]
      next?.focus({ preventScroll: true })
      if (next && nav?.contains(next)) revealInMenu(next, nav)
    }

    const onResize = () => {
      // Desde 1100px el botón del menú ya no está: las secciones
      // están en la cabecera. Si se queda abierto, la página sigue inerte.
      if (window.matchMedia('(min-width: 1100px)').matches) setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    const current = nav?.querySelector<HTMLElement>('a[aria-current="location"]')
    const first = nav?.querySelector<HTMLElement>('a[href]')
    const target = current ?? first
    // preventScroll: el documento está bloqueado. Solo se mueve el panel.
    target?.focus({ preventScroll: true })
    if (target && nav) revealInMenu(target, nav)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const sectionHref = (hash: string) => (home ? hash : `/${hash}`)

  function goToSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!isPlainClick(event) || !home) return
    setOpen(false)
    // El cierre del menú libera scroll y el inert en un efecto. Si se espera,
    // el destino sigue bloqueado y la página no se mueve.
    followAnchor(event, href)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-shell inner">
        <a
          className="brand-lockup"
          href={home ? '#top' : '/'}
          aria-label="Solunit inicio"
          onClick={home ? (event) => goToSection(event, '#top') : undefined}
        >
          <Mark />
          <strong>{brand.name}</strong>
        </a>

        <nav className="nav-links" aria-label="Principal">
          <details
            className="service-menu"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.currentTarget.open = false
                e.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary>Servicios</summary>
            <div>
              <a
                href="/#servicios"
                onClick={(e) => {
                  const panel = e.currentTarget.closest('details')
                  if (panel) panel.open = false
                }}
              >
                Todos los servicios
              </a>
              {services.map((s) => (
                <a key={s.slug} href={'/servicios/' + s.slug}>
                  {s.title}
                </a>
              ))}
            </div>
          </details>
          {nav.slice(1).map((item) => (
            <a
              key={item.href}
              href={sectionHref(item.href)}
              aria-current={home && active === item.href.slice(1) ? 'location' : undefined}
              onClick={(event) => goToSection(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn-primary nav-cta"
          href={sectionHref(hero.primaryCta.href)}
          onClick={(event) => goToSection(event, hero.primaryCta.href)}
        >
          {hero.primaryCta.label}
        </a>

        <a
          className="btn btn-primary nav-cta-compact"
          href={sectionHref(hero.primaryCta.href)}
          aria-label={hero.primaryCta.label}
          onClick={(event) => goToSection(event, hero.primaryCta.href)}
        >
          Hablemos
        </a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          <MenuGlyph open={open} />
        </button>
      </div>

      {open ? (
        <button
          type="button"
          className="nav-scrim"
          aria-label="Cerrar menú"
          tabIndex={-1}
          onClick={() => {
            setOpen(false)
            toggleRef.current?.focus()
          }}
        />
      ) : null}

      {/* Navegación, no diálogo. La marca y «Hablemos» quedan fuera del
          panel y siguen activos: un diálogo modal los ocultaría al lector
          de pantalla aunque el toque sí funcionara. */}
      <nav id="mobile-nav" className={`mobile-nav${open ? ' is-open' : ''}`} aria-label="Menú">
        <div className="site-shell">
          {nav.map((item) => (
            <a
              key={item.href}
              href={sectionHref(item.href)}
              aria-current={home && active === item.href.slice(1) ? 'location' : undefined}
              onClick={(event) => goToSection(event, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            className="btn btn-primary"
            href={sectionHref(hero.primaryCta.href)}
            onClick={(event) => goToSection(event, hero.primaryCta.href)}
          >
            {hero.primaryCta.label}
          </a>
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="landing-hero" id="top" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="landing-hero-grid">
        <div className="landing-hero-copy">
          <p className="landing-hero-brand">
            <span className="landing-name">{brand.name}</span>
            <span className="tagline">{brand.tagline}</span>
          </p>
          <h1 id="hero-title" tabIndex={-1}>
            {hero.title.slice(0, -hero.accent.length)}
            <span>{hero.accent}</span>
          </h1>
          <p className="landing-support">{hero.support}</p>
          <div className="landing-hero-actions">
            <a
              className="btn btn-primary"
              href={hero.primaryCta.href}
              onClick={(event) => followAnchor(event, hero.primaryCta.href)}
            >
              {hero.primaryCta.label}
            </a>
            <a
              className="btn btn-secondary"
              href={hero.secondaryCta.href}
              onClick={(event) => followAnchor(event, hero.secondaryCta.href)}
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="landing-hero-visual" aria-hidden="true">
          <div className="tower">
            {Array.from({ length: 28 }, (_, i) => (
              <i
                key={i}
                style={{
                  transform:
                    'translateZ(' + (i - 14) * 1.6 + 'em) rotateZ(' + (i * 2.7 - 38) + 'deg)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="landing-section" id="servicios" aria-labelledby="services-title">
      <div className="landing-site-shell">
        <div className="landing-section-heading">
          <p className="landing-eyebrow">Servicios</p>
          <span id="tecnologias" />
          <h2 tabIndex={-1} id="services-title">
            Desarrollo de software y aplicaciones para empresas
          </h2>
        </div>

        <div className="landing-services-list">
          {services.map((service, index) => (
            <article id={serviceDomId(index)} className="landing-service-row" key={service.title}>
              <h3>
                <a href={`/servicios/${service.slug}`}>{service.title}</a>
              </h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicePage({ page }: { page: ServiceId }) {
  const service = services.find((item) => item.slug === page)!
  const index = services.indexOf(service)
  const related = services.find((item) => item.slug === service.related)!
  return (
    <article
      className={`story site-shell service-page service-${index}`}
      aria-labelledby="service-title"
    >
      <div>
        <Crumb page={page} />
        <p className="eyebrow">Servicio 0{index + 1} / 05</p>
        <h1 id="service-title">{service.heading}</h1>
        <p className="deck">{service.summary}</p>
        <a className="btn btn-primary" href={'/?servicio=' + service.slug + '#contacto'}>
          Solicitar presupuesto ↗
        </a>
        <div className="story-body">
          <div>
            {service.sections.map((section) => (
              <section className="legal-section" key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.text}</p>
              </section>
            ))}
          </div>
          <aside>
            <ServiceDemo index={index} />
            <Related index={index} />
          </aside>
        </div>
        <nav className="service-links" aria-label="Más información">
          <a href={`/servicios/${related.slug}`}>{related.title}</a>
          <a href="/#servicios">Todos los servicios</a>
          <a href={'/?servicio=' + service.slug + '#contacto'}>Consultar este servicio →</a>
        </nav>
      </div>
    </article>
  )
}

function About() {
  return (
    <section className="landing-section" id="por-que" aria-labelledby="about-title">
      <div className="landing-site-shell split-copy">
        <div>
          <p className="landing-eyebrow">Empresa</p>
          <h2 id="about-title" tabIndex={-1}>
            Sobre Solunit
          </h2>
        </div>
        <div>
          <p>
            Detrás de Solunit está {owner.name}. Desarrollo aplicaciones web y móviles, conecto
            sistemas y mantengo software que ya está en uso.
          </p>
          <p>
            En Escañómetro, el reto fue convertir un reparto electoral en algo que cualquiera
            pudiera explorar. En MiniSoldiers, mantener el progreso de cada jugador entre partidas.
            En un proyecto de empresa, el punto de partida es entender cómo trabaja la persona que
            va a usarlo.
          </p>
          <a href="#metodo">Cómo trabajo ↓</a>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="landing-section" id="proyectos" aria-labelledby="projects-title">
      <div className="landing-site-shell">
        <div className="landing-section-heading">
          <p className="landing-eyebrow">Proyectos</p>
          <h2 tabIndex={-1} id="projects-title">
            Software en uso
          </h2>
        </div>

        <div className="featured-projects">
          {featuredProjects.map((project) => (
            <article key={project.name}>
              <a
                className="case-cover"
                href={route(project.slug)}
                aria-label={'Ver proyecto ' + project.name}
              >
                <img
                  src={'/proyectos/' + project.slug + '.jpg'}
                  width={1360}
                  height={850}
                  loading="lazy"
                  alt=""
                />
              </a>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <a className="case-read" href={route(project.slug)}>
                Explorar {project.name} →
              </a>
              <a href={project.href}>
                {project.action} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>

        <a className="lab-jump" href="#laboratorio">
          Probar los ejemplos de gestión empresarial ↓
        </a>
        <details className="more-projects">
          <summary>Otros proyectos</summary>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project" key={project.name}>
                <p className="sector">{project.sector}</p>
                <h3>{project.name}</h3>
                <dl>
                  <div>
                    <dt>Reto</dt>
                    <dd>{project.challenge}</dd>
                  </div>
                  <div>
                    <dt>Qué construimos</dt>
                    <dd>{project.built}</dd>
                  </div>
                  <div>
                    <dt>Resultado</dt>
                    <dd>{project.result}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </details>
      </div>
    </section>
  )
}

function Method() {
  return (
    <section className="landing-section" id="metodo" aria-labelledby="method-title">
      <div className="landing-site-shell">
        <div className="landing-section-heading">
          <p className="landing-eyebrow">Método</p>
          <h2 tabIndex={-1} id="method-title">
            Nuestra forma de trabajar
          </h2>
          <p>
            Un proceso claro de extremo a extremo: de entender el problema a evolucionar la
            solución.
          </p>
        </div>

        <div className="landing-method-list">
          {method.map((item) => (
            <details
              className="landing-method-item"
              key={item.step}
              name="method"
              open={item.step === '01'}
            >
              <summary>
                <span>{item.step}</span>
                {item.title}
              </summary>
              <p>{item.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

type SectionProps = {
  id: string
  titleId: string
  eyebrow: string
  title: string
  intro?: string
  layout?: 'split' | 'stack'
  children: ReactNode
}

function Section({ id, titleId, eyebrow, title, intro, layout = 'split', children }: SectionProps) {
  return (
    <section
      className={`section section-${layout}`}
      id={id}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <div className="site-shell section-grid">
        <div className="section-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={titleId} tabIndex={-1}>
            {title}
          </h2>
          {intro ? <p className="intro">{intro}</p> : null}
        </div>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}

function caseIndexFromUrl() {
  const id = new URLSearchParams(window.location.search).get('caso')
  const index = lab.cases.findIndex((item) => item.id === id)
  return index >= 0 ? index : 0
}

function Lab() {
  const [active, setActive] = useState(0)
  const [animate, setAnimate] = useState(false)
  const usedPointer = useRef(false)
  const scrollStage = useRef(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const selected = lab.cases[active] ?? lab.cases[0]

  // Antes del primer pintado: un enlace ?caso= no debe mostrar
  // el ejemplo por defecto y luego saltar al elegido.
  useLayoutEffect(() => {
    const apply = () => {
      setAnimate(false)
      setActive(caseIndexFromUrl())
    }
    apply()
    window.addEventListener('popstate', apply)
    return () => window.removeEventListener('popstate', apply)
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    stage.classList.remove('is-moving')
    if (!animate) return
    const frame = window.requestAnimationFrame(() => {
      stage.classList.add('is-moving')
    })
    return () => window.cancelAnimationFrame(frame)
  }, [animate, selected.id])

  useEffect(() => {
    if (!scrollStage.current) return
    scrollStage.current = false
    const stage = stageRef.current
    if (!stage) return
    // En el móvil las opciones quedan arriba. Si el ejemplo está
    // fuera, el toque parece no hacer nada. Con teclado no se mueve:
    // el foco sigue en la opción y un salto lo dejaría fuera.
    const header = document.querySelector('.site-header')
    const topLimit = header instanceof HTMLElement ? header.offsetHeight : 0
    const rect = stage.getBoundingClientRect()
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, topLimit)
    if (visible >= 160) return
    const option = stage.parentElement?.querySelector<HTMLElement>('.lab-option:has(input:checked)')
    const optionRect = option?.getBoundingClientRect()
    // En columna la opción elegida queda encima del ejemplo. El margen
    // fijo del escenario solo alcanza para la última: la primera y la
    // segunda terminan bajo la cabecera, con el foco fuera. El salto es
    // inmediato para que esa opción no cruce la barra mientras se mueve.
    const stacked = optionRect !== undefined && optionRect.bottom <= rect.top + 1
    if (stacked && optionRect) {
      const top = optionRect.top + window.scrollY - topLimit - 12
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' })
      return
    }
    stage.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [active])

  function choose(index: number) {
    const pointer = usedPointer.current
    usedPointer.current = false
    scrollStage.current = pointer
    setAnimate(pointer)
    setActive(index)
    const url = new URL(window.location.href)
    url.searchParams.set('caso', lab.cases[index].id)
    history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }

  return (
    <Section
      id="laboratorio"
      titleId="lab-title"
      eyebrow={lab.eyebrow}
      title={lab.title}
      intro={lab.intro}
      layout="stack"
    >
      <div className="lab">
        <fieldset
          className="lab-options"
          onPointerDown={() => {
            usedPointer.current = true
          }}
          onKeyDown={() => {
            usedPointer.current = false
          }}
        >
          <legend className="sr-only">Caso de ejemplo</legend>
          {lab.cases.map((item, index) => (
            <label className="lab-option" key={item.id}>
              <input
                type="radio"
                name="lab-case"
                value={item.id}
                checked={index === active}
                onChange={() => choose(index)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </fieldset>

        <div ref={stageRef} className="lab-stage">
          <p className="lab-lead" aria-live="polite">
            {selected.problem}
          </p>

          <article className="lab-app" aria-label={`${selected.app}, ejemplo`}>
            <header className="lab-app-bar">
              <strong>{selected.app}</strong>
              <span>{selected.when}</span>
              <span className="lab-app-tag">Ejemplo</span>
            </header>
            <div className="lab-app-body">
              <ul className="lab-rows">
                {selected.rows.map((row, index) => (
                  <li key={row.primary} className={index === selected.open ? 'is-open' : undefined}>
                    {index === selected.open ? <span className="sr-only">En curso: </span> : null}
                    <span className="lab-row-name">{row.primary}</span>
                    <span className="lab-row-time">{row.secondary}</span>
                    <span className="lab-row-state">{row.state}</span>
                  </li>
                ))}
              </ul>
              <div className="lab-detail">
                <p className="lab-detail-kicker">{selected.rows[selected.open].secondary}</p>
                <p className="lab-detail-title">{selected.rows[selected.open].primary}</p>
                <p className="lab-detail-state">{selected.rows[selected.open].state}</p>
                <ol className="lab-trail" aria-label="Pasos del ejemplo">
                  {selected.trail.map((step, index) => (
                    <li
                      key={step}
                      className={
                        index === selected.trailAt
                          ? 'is-now'
                          : index < selected.trailAt
                            ? 'is-done'
                            : undefined
                      }
                    >
                      <span className="sr-only">
                        {index < selected.trailAt
                          ? 'Hecho: '
                          : index === selected.trailAt
                            ? 'En curso: '
                            : 'Pendiente: '}
                      </span>
                      <span className="lab-trail-mark" aria-hidden="true" />
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>

          <p className="lab-outcome" aria-live="polite">
            {selected.outcome}
          </p>
          <p className="lab-next">
            <a
              className="btn btn-secondary"
              href={hero.primaryCta.href}
              onClick={(event) => followAnchor(event, hero.primaryCta.href)}
            >
              {hero.primaryCta.label}
            </a>
          </p>
        </div>
      </div>
    </Section>
  )
}

type ContactField = 'name' | 'email' | 'message'
type ContactErrors = Partial<Record<ContactField, string>>

const mailtoLimit = 1800

function singleLine(value: string) {
  return value
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim()
}

function isEmailAddress(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function readContactForm(form: HTMLFormElement) {
  const data = new FormData(form)
  return {
    topic: singleLine(String(data.get('topic') || '')),
    name: singleLine(String(data.get('name') || '')),
    company: singleLine(String(data.get('company') || '')),
    email: singleLine(String(data.get('email') || '')),
    message: String(data.get('message') || '').trim(),
  }
}

function contactErrors(fields: ReturnType<typeof readContactForm>): ContactErrors {
  const errors: ContactErrors = {}
  if (!fields.name) errors.name = contact.formErrors.name
  if (!fields.email) errors.email = contact.formErrors.email
  else if (!isEmailAddress(fields.email)) errors.email = contact.formErrors.emailInvalid
  if (!fields.message) errors.message = contact.formErrors.message
  return errors
}

function contactBody(fields: ReturnType<typeof readContactForm>) {
  return `Servicio: ${fields.topic || 'Por definir'}\nNombre: ${fields.name}\nEmpresa: ${fields.company}\nEmail: ${fields.email}\n\n${fields.message}`
}

function mailtoHref(fields: ReturnType<typeof readContactForm>) {
  const subject = encodeURIComponent(`Proyecto Solunit — ${fields.company || fields.name}`)
  const body = encodeURIComponent(contactBody(fields))
  return `mailto:${contact.email}?subject=${subject}&body=${body}`
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

// Chrome cuenta action="mailto:" como contenido mixto en una página https
// y Lighthouse deja de tratar el sitio como seguro. Con JavaScript el envío
// abre el correo desde el manejador. Sin JavaScript el navegador solo
// interpreta este segundo formulario, que vive dentro de noscript.
function mailFormFallback() {
  const email = escapeHtml(contact.email)
  const hint = escapeHtml(contact.formMessageHint)
  const submit = escapeHtml(contact.formSubmit)
  const note = escapeHtml(contact.formHint)
  const ownerName = escapeHtml(owner.name)
  return `<style>
noscript{display:block !important}
.contact-form-live{display:none !important}
</style>
<form class="contact-form" action="mailto:${email}" method="post" enctype="text/plain" accept-charset="UTF-8" aria-labelledby="contact-title">
<div class="field-row">
<div class="field">
<label for="name-mail">Nombre</label>
<input id="name-mail" name="Nombre" autocomplete="name" required maxlength="120">
</div>
<div class="field">
<label for="company-mail">Empresa (opcional)</label>
<input id="company-mail" name="Empresa" autocomplete="organization" maxlength="160">
</div>
</div>
<div class="field">
<label for="email-mail">Email</label>
<input id="email-mail" name="Email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" required maxlength="254">
</div>
<div class="field">
<label for="message-mail">Qué necesitas</label>
<p class="field-hint" id="message-hint-mail">${hint}</p>
<textarea id="message-mail" name="Mensaje" required maxlength="2000" aria-describedby="message-hint-mail"></textarea>
</div>
<button class="btn btn-primary" type="submit" aria-describedby="contact-form-hint-mail contact-form-privacy-mail">${submit}</button>
<p class="form-note" id="contact-form-hint-mail">${note}</p>
<p class="form-note" id="contact-form-privacy-mail">Responsable: ${ownerName}. El mensaje sirve para responderte y no se guarda en esta web. <a href="/privacidad">Política de privacidad</a>.</p>
</form>`
}

function copyWithSelection(text: string) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.setAttribute('aria-hidden', 'true')
  area.style.position = 'fixed'
  area.style.top = '0'
  area.style.left = '0'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.focus()
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  if (!ok) return Promise.reject(new Error('copy'))
  return Promise.resolve()
}

function copyContactBody(text: string) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => copyWithSelection(text))
  }
  return copyWithSelection(text)
}

type ContactDraft = ReturnType<typeof readContactForm>
type CopyState = 'idle' | 'done' | 'failed'

// El clic en Enviar deja el botón a la vista y el campo inválido arriba,
// fuera o bajo la cabecera. focus() no corrige ese salto. La etiqueta
// queda 12px bajo la barra, con el aviso en pantalla si cabe. El salto
// es inmediato: uno suave llega después del foco.
function revealInvalidField(input: HTMLInputElement | HTMLTextAreaElement) {
  const label = input.labels?.[0] ?? input
  const error = input
    .getAttribute('aria-describedby')
    ?.split(/\s+/)
    .map((id) => document.getElementById(id))
    .find(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && node.classList.contains('field-error'),
    )
  const header = document.querySelector('.site-header')
  const topLimit = header instanceof HTMLElement ? header.offsetHeight : 0
  const margin = 12
  const labelRect = label.getBoundingClientRect()
  const tailBottom = (error ?? label).getBoundingClientRect().bottom
  input.focus({ preventScroll: true })
  const inView = labelRect.top >= topLimit + margin && tailBottom <= window.innerHeight - margin
  if (inView) return
  const top = labelRect.top + window.scrollY - topLimit - margin
  window.scrollTo({ top: Math.max(0, top), behavior: 'instant' })
}

function Contact() {
  const topicRef = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get('servicio')
    const selected = services.find((s) => s.slug === slug)
    if (topicRef.current && selected) topicRef.current.value = selected.title
  }, [])
  const [direct, setDirect] = useState(false)
  const [delivery, setDelivery] = useState<'idle' | 'pending' | 'accepted' | 'failed'>('idle')
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/contact', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.enabled === true) setDirect(true)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [sent, setSent] = useState(false)
  const [draft, setDraft] = useState<ContactDraft | null>(null)
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const focusField = useRef<ContactField | null>(null)
  const copyButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const field = focusField.current
    if (!field) return
    focusField.current = null
    const input = document.getElementById(field)
    if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
      revealInvalidField(input)
    }
  }, [errors])

  useEffect(() => {
    if (!sent) return
    const status = document.getElementById('contact-form-status')
    if (!status) return
    const header = document.querySelector('.site-header')
    const topLimit = header instanceof HTMLElement ? header.offsetHeight : 0
    const rect = status.getBoundingClientRect()
    if (rect.top >= topLimit + 12 && rect.bottom <= window.innerHeight - 12) return
    const top = rect.top + window.scrollY - topLimit - 12
    window.scrollTo({ top: Math.max(0, top), behavior: 'instant' })
  }, [sent])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = readContactForm(event.currentTarget)
    const next = contactErrors(fields)
    if (!direct && Object.keys(next).length === 0 && mailtoHref(fields).length > mailtoLimit) {
      next.message = contact.formErrors.messageLong
    }

    setSubmitted(true)
    setErrors(next)

    const firstInvalid = (['name', 'email', 'message'] as const).find((field) => next[field])
    if (firstInvalid) {
      focusField.current = firstInvalid
      setSent(false)
      setDraft(null)
      setCopyState('idle')
      return
    }

    if (direct) {
      if (delivery === 'pending' || delivery === 'accepted') return
      const website = new FormData(event.currentTarget).get('website')
      setDelivery('pending')
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...fields, website }),
          signal: AbortSignal.timeout(12000),
        })
        if (!response.ok || !(await response.json()).accepted) throw new Error('Delivery')
        setDelivery('accepted')
      } catch {
        setDelivery('failed')
        setDirect(false)
      }
      return
    }
    setDraft(fields)
    setCopyState('idle')
    setSent(true)
    window.location.href = mailtoHref(fields)
  }

  async function onCopy() {
    if (!draft) return
    try {
      await copyContactBody(contactBody(draft))
      setCopyState('done')
    } catch {
      setCopyState('failed')
    } finally {
      copyButton.current?.focus()
    }
  }

  function onInput(event: FormEvent<HTMLFormElement>) {
    if (delivery === 'accepted') setDelivery('idle')
    if (sent) {
      setSent(false)
      setDraft(null)
      setCopyState('idle')
    }
    if (!submitted) return
    const fields = readContactForm(event.currentTarget)
    const next = contactErrors(fields)
    if (!direct && Object.keys(next).length === 0 && mailtoHref(fields).length > mailtoLimit) {
      next.message = contact.formErrors.messageLong
    }
    setErrors(next)
  }

  return (
    <section
      className="section section-contact"
      id="contacto"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <div className="site-shell">
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="eyebrow">Contacto</p>
            <h2 id="contact-title" tabIndex={-1}>
              {contact.title}
            </h2>
            <p>{contact.support}</p>
            <a className="email" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>

          <form
            className="contact-form contact-form-live"
            method="dialog"
            noValidate
            aria-labelledby="contact-title"
            onSubmit={onSubmit}
            inert={delivery === 'pending'}
            onInput={onInput}
          >
            <div className="field-row">
              <div className="field">
                <label htmlFor="name">Nombre</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name ? (
                  <p className="field-error" id="name-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="field">
                <label htmlFor="company">Empresa (opcional)</label>
                <input id="company" name="company" autoComplete="organization" maxLength={160} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                maxLength={254}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email ? (
                <p className="field-error" id="email-error">
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="topic">Servicio</label>
              <select id="topic" name="topic" ref={topicRef}>
                <option value="">Por definir</option>
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
              </select>
              <label htmlFor="message">Qué necesitas</label>
              <p className="field-hint" id="message-hint">
                {contact.formMessageHint}
              </p>
              <textarea
                id="message"
                name="message"
                required
                maxLength={2000}
                enterKeyHint="send"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? 'message-hint message-error' : 'message-hint'}
              />
              {errors.message ? (
                <p className="field-error" id="message-error">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={delivery === 'accepted' || delivery === 'pending'}
              aria-describedby="contact-form-hint contact-form-privacy"
            >
              {delivery === 'pending'
                ? 'Enviando…'
                : delivery === 'accepted'
                  ? 'Enviado'
                  : direct
                    ? 'Enviar consulta'
                    : contact.formSubmit}
            </button>
            <p className="form-note" id="contact-form-hint">
              {direct ? 'Envío directo a Solunit a través de Resend.' : contact.formHint}
            </p>
            <input
              hidden
              tabIndex={-1}
              autoComplete="off"
              name="website"
              aria-label="Dejar vacío"
            />
            <p role="status" className="form-note">
              {delivery === 'accepted'
                ? 'Consulta enviada. Te responderemos por correo.'
                : delivery === 'failed'
                  ? 'No hemos podido confirmar el envío. Conservamos el texto en esta página para que puedas enviarlo desde tu correo.'
                  : ''}
            </p>
            <p className="form-note" id="contact-form-privacy">
              Responsable: {owner.name}. Usamos tu mensaje para responderte.{' '}
              <a href="/privacidad">Política de privacidad</a>.
            </p>
            {sent ? (
              <div className="form-followup" id="contact-form-status">
                <p className="form-note form-status" role="status">
                  {contact.formSent} <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                  {copyState === 'done' ? ` ${contact.formCopied}` : null}
                  {copyState === 'failed' ? ` ${contact.formCopyFailed}` : null}
                </p>
                <button
                  ref={copyButton}
                  className="btn btn-secondary"
                  type="button"
                  onClick={onCopy}
                >
                  {contact.formCopy}
                </button>
              </div>
            ) : null}
          </form>
          <noscript dangerouslySetInnerHTML={{ __html: mailFormFallback() }} />
        </div>
      </div>
    </section>
  )
}

const copyrightYear = new Date().getFullYear()

function Footer({ page }: { page: PageId }) {
  const home = page === 'home'
  const sectionHref = (hash: string) => (home ? hash : `/${hash}`)

  return (
    <footer className="site-footer">
      <div className="site-shell">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              className="brand-lockup"
              href={home ? '#top' : '/'}
              aria-label="Solunit inicio"
              onClick={home ? (event) => followAnchor(event, '#top') : undefined}
            >
              <Mark />
              <strong>{brand.name}</strong>
            </a>
            <p>{brand.tagline}</p>
          </div>

          <nav className="footer-nav" aria-label="Secciones">
            {nav.map((item) => (
              <a
                key={item.href}
                href={sectionHref(item.href)}
                onClick={home ? (event) => followAnchor(event, item.href) : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </div>

        <div className="footer-bottom">
          <p>
            © <span suppressHydrationWarning>{copyrightYear}</span> {owner.name}. {brand.name}.
          </p>
          <nav className="footer-legal-nav" aria-label="Información legal">
            <a href="/aviso-legal" aria-current={page === 'aviso-legal' ? 'page' : undefined}>
              Aviso legal
            </a>
            <a href="/privacidad" aria-current={page === 'privacidad' ? 'page' : undefined}>
              Privacidad
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function usePageMeta(page: PageId) {
  useEffect(() => {
    const meta = pageMeta[page]
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.canonical)
  }, [page])
}

export default function App({ page = 'home' }: { page?: PageId }) {
  const home = page === 'home'
  usePageMeta(page)
  useHashOnLoad()

  return (
    <>
      <a
        className="skip-link"
        href={home ? '#top' : '#contenido'}
        onClick={(event) => followAnchor(event, home ? '#top' : '#contenido')}
      >
        Saltar al contenido
      </a>
      <Header home={home} />
      <main id="contenido" tabIndex={-1}>
        {page === 'home' ? (
          <>
            <div className="landing">
              <Hero />
              <Services />
              <Projects />
            </div>
            <Lab />
            <div className="landing">
              <About />
              <Method />
              <Knowledge />
            </div>
            <Contact />
          </>
        ) : page === 'aviso-legal' || page === 'privacidad' ? (
          <LegalPage page={page} />
        ) : services.some((s) => s.slug === page) ? (
          <ServicePage page={page as ServiceId} />
        ) : (
          <Publication page={page as PublicationId} />
        )}
      </main>
      <Footer page={page} />
    </>
  )
}
