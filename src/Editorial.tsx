import { useState } from 'react'
import { cases, guides, publications, route, type PublicationId } from './data/editorial'
import { services, featuredProjects } from './data/content'
import { Crumb } from './LegalPage'

export function Knowledge() {
  return (
    <section className="landing-section" id="conocimiento" aria-labelledby="guides-title">
      <div className="landing-site-shell split-copy">
        <div>
          <p className="landing-eyebrow">Conocimiento</p>
          <h2 tabIndex={-1} id="guides-title">
            Antes de invertir en software
          </h2>
        </div>
        <div className="reading-list">
          {guides.map((g) => (
            <a key={g.slug} href={route(g.slug)}>
              {g.title}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// Ten concentric rows, 17 + 21 + ... + 53 = 350 seats.
const dots = Array.from({ length: 10 }, (_, row) => {
  const radius = 52 + row * 12
  const count = 17 + 4 * row
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * index) / (count - 1)
    return { angle, x: 180 - radius * Math.cos(angle), y: 170 - radius * Math.sin(angle) }
  })
})
  .flat()
  .sort((a, b) => a.angle - b.angle)

function Chamber() {
  const [seats, setSeats] = useState(168)
  return (
    <div className="experiment">
      <h2>¿Hay mayoría absoluta?</h2>
      <p>Ejemplo con dos bloques ficticios. Mueve el control para cambiar el reparto.</p>
      <svg viewBox="0 0 360 178" aria-hidden="true">
        {dots.map(({ x, y }, i) => (
          <circle key={i} cx={x} cy={y} r="3.6" fill={i < seats ? '#56c1e9' : '#526371'} />
        ))}
        <text x="180" y="165" textAnchor="middle" fill="white" fontSize="25">
          {seats}
        </text>
      </svg>
      <label>
        Escaños del bloque azul
        <input
          type="range"
          min="0"
          max="350"
          value={seats}
          onChange={(e) => setSeats(+e.target.value)}
        />
      </label>
      <output>
        {seats >= 176 ? 'Mayoría absoluta' : 'Faltan ' + (176 - seats) + ' para la mayoría'} ·{' '}
        {350 - seats} en el otro bloque
      </output>
    </div>
  )
}

function Army() {
  const steps = [
    [
      'Cuartel',
      'Recluta soldados y elige su equipamiento. Las instrucciones quedan asignadas antes de entrar al campo de batalla.',
    ],
    [
      'Combate',
      'Los soldados actúan según sus órdenes. El historial permite volver a ver un combate para entender qué ocurrió.',
    ],
    [
      'Progresión',
      'Consulta las victorias y derrotas, decide a quién ascender y ajusta la composición de tu tropa.',
    ],
  ]
  const [active, setActive] = useState(0)
  return (
    <div className="experiment army">
      <h2>De la estrategia a la batalla</h2>
      <div>
        {steps.map(([label], i) => (
          <button
            type="button"
            key={label}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <img src="/proyectos/soldier.png" alt="" width="220" height="337" loading="lazy" />
      <p aria-live="polite">{steps[active][1]}</p>
    </div>
  )
}

export function Publication({ page }: { page: PublicationId }) {
  const item = publications.find((p) => p.slug === page)!
  const project = featuredProjects.find((p) => p.slug === page)
  const service = services[item.service]
  return (
    <article className="story site-shell">
      <Crumb page={page} />
      <p className="eyebrow">{project ? 'Proyecto' : 'Guía práctica'}</p>
      <h1>{item.title}</h1>
      <p className="deck">{item.intro}</p>
      {project && (
        <a className="screen" href={project.href}>
          <img
            src={'/proyectos/' + page + '.jpg'}
            width="1360"
            height="850"
            alt={'Abrir ' + project.name + ' desde su captura de pantalla'}
          />
        </a>
      )}
      <div className="story-body">
        <div>
          {item.sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <aside>
          {page === 'escanometro' ? (
            <Chamber />
          ) : page === 'minisoldiers' ? (
            <Army />
          ) : (
            <Estimate service={item.service} />
          )}
          {project && (
            <a className="story-action" href={project.href}>
              {project.action} ↗
            </a>
          )}
          <a className="story-action" href={'/servicios/' + service.slug}>
            {service.title} →
          </a>
          <a className="story-action" href={'/?servicio=' + service.slug + '#contacto'}>
            Consultar mi proyecto →
          </a>
        </aside>
      </div>
      <a className="story-action" href={project ? '/#proyectos' : '/#conocimiento'}>
        ← {project ? 'Todos los proyectos' : 'Todas las guías'}
      </a>
    </article>
  )
}

function Estimate({ service }: { service: number }) {
  const [days, setDays] = useState(service === 1 ? 30 : 20)
  const [rate, setRate] = useState(service === 1 ? 350 : 400)
  const total = new Intl.NumberFormat('es-ES').format(days * rate)
  return (
    <div className="experiment">
      <h2>Calcula un escenario</h2>
      <p>
        Introduce una estimación de esfuerzo y una tarifa de referencia. El resultado es
        orientativo, sin impuestos ni gastos externos.
      </p>
      <label>
        Jornadas · {days}
        <input
          type="range"
          min="1"
          max="180"
          value={days}
          onChange={(e) => setDays(+e.target.value)}
        />
      </label>
      <label>
        Euros por jornada · {rate}
        <input
          type="range"
          min="100"
          max="1200"
          step="25"
          value={rate}
          onChange={(e) => setRate(+e.target.value)}
        />
      </label>
      <output>{total} €</output>
    </div>
  )
}

const scenarios = [
  [
    'Pedidos',
    'Importe del descuento',
    '8 %',
    '22 %',
    'Ventas puede confirmar el pedido.',
    'El pedido pasa a dirección para una segunda firma.',
    '¿Tengo que sustituir mi ERP?',
    'Podemos construir solo la parte que falta y conservar el ERP si ofrece un intercambio fiable de datos.',
    'React · Node.js · SQL',
  ],
  [
    'Parte de visita',
    'Conexión del técnico',
    'Con red',
    'Sin red',
    'Parte recibido en la oficina.',
    'Borrador guardado en el dispositivo. Pendiente de sincronizar.',
    '¿Hace falta pasar por una tienda de aplicaciones?',
    'Una web instalable puede bastar. Probamos los permisos, el acceso a cámara y el trabajo sin conexión antes de decidir.',
    'PWA · Android · Capacitor',
  ],
  [
    'Sincronización',
    'Pedido recibido',
    'Nuevo',
    'Repetido',
    'Se crea una orden de almacén.',
    'Se recupera la orden anterior para evitar duplicados.',
    '¿Y si un proveedor no ofrece API?',
    'Estudiamos si admite exportaciones programadas y qué retraso tolera el proceso.',
    'REST · Node.js · Drupal',
  ],
  [
    'Clasificación',
    'Referencias en la solicitud',
    'Una',
    'Dos',
    'Se vincula la solicitud al pedido.',
    'Revisión manual para identificar el pedido correcto.',
    '¿Cómo se controlan los errores?',
    'Acordamos qué casos requieren validación humana y probamos las reglas con casos ya clasificados.',
    'Procesamiento de texto · APIs',
  ],
  [
    'Despliegue',
    'Prueba de facturación',
    'Coincide',
    'Diferencia',
    'Versión lista para revisión final.',
    'Publicación bloqueada. Se mantiene la versión anterior.',
    '¿Se puede empezar sin documentación?',
    'Sí, si podemos examinar el código y reproducir el sistema en un entorno de prueba. Documentamos los pasos que falten.',
    'Pruebas de regresión · Control de versiones',
  ],
] as const

export function ServiceDemo({ index }: { index: number }) {
  const data = scenarios[index]
  const [choice, choose] = useState(0)
  return (
    <div className="experiment">
      <p className="eyebrow">Ejemplo interactivo</p>
      <h2>{data[0]}</h2>
      <p>{data[1]}</p>
      <div>
        {[data[2], data[3]].map((option, i) => (
          <button type="button" key={option} aria-pressed={choice === i} onClick={() => choose(i)}>
            {option}
          </button>
        ))}
      </div>
      <output>{choice ? data[5] : data[4]}</output>
    </div>
  )
}

export function Related({ index }: { index: number }) {
  const data = scenarios[index]
  const project = cases[index === 1 || index === 4 ? 1 : 0]
  const guide = guides[[3, 1, 0, 2, 0][index]]
  return (
    <>
      <p>Herramientas posibles · {data[8]}</p>
      <details>
        <summary>{data[6]}</summary>
        <p>{data[7]}</p>
      </details>
      <details>
        <summary>¿Qué hace falta para preparar un presupuesto?</summary>
        <p>
          Describe quién utilizará la solución, qué tarea necesita completar y con qué sistemas
          trabaja. Una muestra anonimizada nos ayuda a concretar el alcance.
        </p>
      </details>
      <a className="story-action" href={route(project.slug)}>
        Proyecto · {project.title} ↗
      </a>
      <a className="story-action" href={route(guide.slug)}>
        {guide.title} ↗
      </a>
    </>
  )
}
