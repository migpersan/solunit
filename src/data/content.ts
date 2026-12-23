export const brand = {
  name: 'SOLUNIT',
  tagline: 'Soluciones Únicas Tecnológicas',
} as const

export const hero = {
  accent: 'llegar más lejos.',
  title: 'Tecnología a medida para empresas que quieren llegar más lejos.',
  support:
    'Diseñamos, desarrollamos y evolucionamos software, plataformas digitales y aplicaciones que resuelven desafíos reales e impulsan el crecimiento de tu negocio.',
  primaryCta: { label: 'Hablemos de tu proyecto', href: '#contacto' },
  secondaryCta: { label: 'Nuestros servicios', href: '#servicios' },
} as const

export const services = [
  {
    slug: 'software-a-medida',
    heading: 'Desarrollo de software a medida para empresas',
    summary: 'Diseñamos software de gestión para empresas que necesitan coordinar pedidos, permisos y tareas entre equipos. Descubre cómo definir una primera versión.',
    related: 'integracion-de-sistemas',
    sections: [
      {
        heading: '¿Cuándo compensa desarrollar una herramienta propia?',
        text: 'Si el trabajo se ajusta a un programa comercial, suele bastar con configurarlo. El desarrollo a medida cobra sentido cuando las excepciones forman parte del trabajo diario. Una señal es que el equipo necesita una hoja de cálculo paralela para decidir qué pedido puede salir.',
      },
      {
        heading: 'Un pedido que necesita dos aprobaciones',
        text: 'Imagina que ventas puede aprobar descuentos hasta cierto importe y que los pedidos urgentes requieren una segunda firma. Podemos construir una bandeja que indique quién debe intervenir, qué información falta y qué cambió desde la última revisión. Así compras y almacén pueden consultar el mismo estado.',
      },
      {
        heading: 'Cómo acotar la primera versión',
        text: 'Elige un proceso y reúne tres ejemplos sin datos personales. Incluye un caso habitual, una excepción y una cancelación. Con ellos definimos las funciones de cada perfil y comprobamos si el equipo puede completar el trabajo sin recurrir a la hoja auxiliar.',
      },
    ],
    title: 'Desarrollo de software a medida',
    description:
      'Sistemas y herramientas pensados para tu operativa, no plantillas adaptadas a la fuerza.',
  },
  {
    slug: 'aplicaciones-web-y-moviles',
    heading: 'Desarrollo de aplicaciones web y móviles',
    summary: 'Creamos aplicaciones web y móviles para equipos de campo y clientes. Compara una web adaptable, una PWA y una app con funciones del dispositivo.',
    related: 'software-a-medida',
    sections: [
      {
        heading: '¿Una web o una aplicación instalada?',
        text: 'Para consultar pedidos desde distintos dispositivos, una web adaptable evita instalaciones. Si el equipo utiliza la herramienta a diario, una aplicación web progresiva puede guardar parte del trabajo sin conexión. Cuando una función depende del dispositivo, probamos esa función en los modelos reales antes de elegir la tecnología.',
      },
      {
        heading: 'Registrar una visita sin cobertura',
        text: 'Un técnico abre la orden, añade una foto y anota una incidencia. Si pierde la cobertura, la aplicación debe distinguir el borrador local del parte recibido por la oficina. Al recuperar la conexión, un identificador de visita permite evitar duplicados si el técnico pulsa dos veces.',
      },
      {
        heading: 'Qué probar antes de extenderla al equipo',
        text: 'Revisamos el recorrido con el móvil que se usará en campo. Probamos qué ocurre al denegar el permiso de cámara, interrumpir una carga o editar desde dos dispositivos. Acordamos qué datos pueden guardarse localmente y cuándo deben borrarse.',
      },
    ],
    title: 'Aplicaciones web y móviles',
    description:
      'Productos digitales listos para usarse, medirse y evolucionar con tu negocio.',
  },
  {
    slug: 'integracion-de-sistemas',
    heading: 'Integración de sistemas y desarrollo de APIs',
    summary: 'Conectamos tiendas, ERP y plataformas internas mediante APIs. Definimos qué sistema controla cada dato y cómo recuperar una sincronización fallida.',
    related: 'automatizacion-de-procesos',
    sections: [
      {
        heading: '¿Dónde se debe corregir un dato?',
        text: 'Antes de conectar dos programas, conviene decidir cuál manda sobre cada campo. Una tienda puede gestionar el precio de una promoción mientras el ERP mantiene las existencias. Si ambos actualizan el mismo valor sin una regla clara, la siguiente sincronización puede deshacer una corrección.',
      },
      {
        heading: 'Del pedido al almacén',
        text: 'Al confirmar una venta, la tienda envía la referencia del pedido y sus líneas. Si el almacén tarda en responder, consultamos si ya recibió esa referencia antes de repetir la operación. Los artículos sin equivalencia quedan pendientes de revisión para evitar que se envíe una referencia equivocada.',
      },
      {
        heading: 'Cómo comprobar la integración',
        text: 'Contrastamos un lote de prueba en origen y destino, incluidas devoluciones y cancelaciones parciales. Definimos quién recibe los avisos y cómo reanudar solo los pedidos pendientes. Para empezar son útiles la documentación de las APIs y ejemplos de registros anonimizados.',
      },
    ],
    title: 'Plataformas e integraciones',
    description:
      'Conectamos procesos, datos y sistemas para que tu empresa trabaje como un solo conjunto.',
  },
  {
    slug: 'automatizacion-de-procesos',
    heading: 'Automatización de procesos e IA aplicada',
    summary: 'Automatizamos tareas administrativas y clasificación de documentos con reglas, IA y revisión humana. Aprende a elegir un proceso y medir el resultado.',
    related: 'integracion-de-sistemas',
    sections: [
      {
        heading: '¿Qué parte de la tarea merece automatizarse?',
        text: 'Empieza por una tarea repetida cuyo resultado puedas comprobar. Si basta con validar una fecha o comparar dos importes, una regla explícita facilita la revisión. Para clasificar texto libre podemos evaluar un modelo con ejemplos que el equipo ya haya revisado.',
      },
      {
        heading: 'Clasificar solicitudes entrantes',
        text: 'Una bandeja recibe consultas de facturación, cambios de pedido y avisos técnicos. El sistema puede proponer una categoría y localizar el número de pedido. Si aparecen dos referencias o falta información, la solicitud pasa a una persona antes de modificar el expediente.',
      },
      {
        heading: 'Cómo evaluar una prueba piloto',
        text: 'Reservamos ejemplos que no se hayan usado al configurar el proceso. Comparamos el tiempo de revisión, las clasificaciones incorrectas y los casos que requieren intervención manual. Un error que desvía una reclamación urgente merece una evaluación separada del promedio.',
      },
    ],
    title: 'Automatización e IA aplicada',
    description:
      'Aceleramos tareas, decisiones y desarrollo donde la inteligencia artificial aporta valor real.',
  },
  {
    slug: 'mantenimiento-de-software',
    heading: 'Mantenimiento y evolución de software',
    summary: 'Revisamos aplicaciones existentes, corregimos incidencias y planificamos actualizaciones. Identifica qué conviene estabilizar antes de añadir funciones.',
    related: 'software-a-medida',
    sections: [
      {
        heading: '¿Actualizar, reparar o sustituir?',
        text: 'Una aplicación antigua puede seguir resolviendo bien el trabajo. Antes de plantear una sustitución revisamos cómo se publica, qué dependencias limitan los cambios y qué incidencias afectan más al equipo. Con ese diagnóstico se pueden separar las reparaciones urgentes de las mejoras que admiten espera.',
      },
      {
        heading: 'Una actualización que afecta a la facturación',
        text: 'Si cambia la API de un proveedor, empezamos por reproducir una operación en un entorno de prueba. Comparamos importes, impuestos y estados antes y después del cambio. También comprobamos cómo recuperar una factura pendiente sin emitirla dos veces.',
      },
      {
        heading: 'Qué preparar para el relevo técnico',
        text: 'Ayuda disponer de un inventario de entornos, instrucciones de despliegue y una lista de fallos recientes con los pasos para reproducirlos. En el primer contacto basta con describir el sistema y el impacto de la incidencia. Evita enviar contraseñas o datos de clientes.',
      },
    ],
    title: 'Evolución y mantenimiento',
    description:
      'Acompañamos la solución después del lanzamiento: mejoras, estabilidad y crecimiento continuo.',
  },
] as const

/** Id de cada fila de servicios. Se conservan los enlaces antiguos. */
export function serviceDomId(index: number) {
  return `servicio-${index + 1}`
}

export const reasons = [
  {
    title: 'Solidez',
    description:
      'Procesos claros, documentación, seguridad y compromiso de mantenimiento.',
  },
  {
    title: 'Ingeniería de verdad',
    description:
      'Arquitectura y calidad pensadas para aguantar el uso real, no demos de escaparate.',
  },
  {
    title: 'Innovación aplicada',
    description:
      'IA y automatización cuando mejoran el resultado; nunca como adorno.',
  },
  {
    title: 'Hecha para crecer',
    description:
      'Empezamos donde estás hoy y diseñamos para lo que vendrá mañana.',
  },
] as const

/** Placeholders — sustituir mañana con casos reales y métricas verificables */
export const featuredProjects = [
  {
    name: 'Escañómetro',
    image: '/proyectos/escanometro.png',
    href: 'https://xn--escaometro-w9a.com/',
    description: '¿Cómo cambia la mayoría si un partido gana un escaño en una provincia? El simulador aplica la fórmula D’Hondt por circunscripción y muestra el reparto en el hemiciclo. Puedes combinar partidos y comprobar si alcanzan los 176 escaños.',
    action: 'Simular un reparto de escaños',
  },
  {
    name: 'MiniSoldiers',
    image: '/proyectos/minisoldiers.png',
    href: 'https://minisoldiers.es/',
    description: 'Las decisiones se toman antes del combate. El jugador recluta, equipa y da órdenes a su tropa. Después, los soldados luchan por su cuenta. Una interfaz en React se comunica con una API en Drupal para gestionar el ejército de cada jugador.',
    action: 'Jugar a MiniSoldiers',
  },
] as const

export const projects = [
  {
    name: 'Plataforma de acompañamiento',
    sector: 'Servicios / marketplace',
    challenge: 'Digitalizar la relación entre clientes y profesionales con reservas y pagos.',
    built: 'Aplicación web completa con perfiles, reservas, mensajería y cobros.',
    result: 'Operativa centralizada y experiencia lista para escalar.',
  },
  {
    name: 'Portal para autónomos',
    sector: 'Productividad empresarial',
    challenge: 'Unificar trámites, visibilidad y herramientas en un solo entorno digital.',
    built: 'Producto web orientado a usuarios reales, con flujos claros y backend sólido.',
    result: 'Base tecnológica preparada para crecer por módulos.',
  },
  {
    name: 'App de campo y captura',
    sector: 'Operaciones',
    challenge: 'Sustituir procesos manuales por una herramienta usable en el día a día.',
    built: 'Aplicación enfocada en velocidad de uso, datos fiables y despliegue práctico.',
    result: 'Menos fricción operativa y mejor trazabilidad.',
  },
  {
    name: 'Comercio y recambios',
    sector: 'Retail / industrial',
    challenge: 'Dar a la empresa una presencia digital alineada con su catálogo y ventas.',
    built: 'Web y experiencia de producto orientada a conversión y mantenimiento sencillo.',
    result: 'Canal digital profesional y evolucionable.',
  },
] as const

export const technologies = {
  intro:
    'Seleccionamos las tecnologías según las necesidades del producto y del equipo que va a mantenerlo.',
  groups: [
    {
      title: 'Web',
      items: ['React', 'TypeScript', 'Vite', 'Next.js'],
    },
    {
      title: 'Apps',
      items: ['Capacitor', 'Android', 'PWA'],
    },
    {
      title: 'Backend y APIs',
      items: ['Node.js', 'Drupal', 'REST', 'Integraciones'],
    },
    {
      title: 'Datos e IA aplicada',
      items: ['Automatización', 'Modelos de IA', 'Flujos de negocio'],
    },
  ],
} as const

export const method = [
  {
    step: '01',
    title: 'Análisis',
    description: 'Entendemos el negocio, el contexto y el problema a resolver.',
  },
  {
    step: '02',
    title: 'Arquitectura',
    description: 'Definimos la solución, el alcance y las prioridades técnicas.',
  },
  {
    step: '03',
    title: 'Desarrollo',
    description: 'Construimos con calidad, seguimiento y comunicación continua.',
  },
  {
    step: '04',
    title: 'Pruebas',
    description: 'Validamos funcionalidad, rendimiento y experiencia antes del lanzamiento.',
  },
  {
    step: '05',
    title: 'Evolución',
    description: 'Mejoramos y mantenemos la solución a medida que tu empresa crece.',
  },
] as const

/**
 * Ejemplos de operativa. Las filas son ilustración, no métricas
 * ni resultados de un cliente. La fila abierta es el paso en curso
 * (trailAt): lo anterior del recorrido está hecho y lo posterior, pendiente.
 */
export const lab = {
  eyebrow: 'Ejemplo',
  title: 'Del problema al software',
  intro:
    'Elige una operativa. La pantalla es un ejemplo: qué está hecho, qué sigue en curso y qué falta.',
  cases: [
    {
      id: 'reservas',
      label: 'Reservas y cobros sueltos',
      problem:
        'Clientes, huecos y pagos viven en conversaciones distintas. Nadie ve el día completo.',
      app: 'Agenda',
      when: 'Hoy',
      rows: [
        { primary: 'Consulta inicial', secondary: '09:30', state: 'Confirmada' },
        { primary: 'Seguimiento', secondary: '11:00', state: 'Pendiente de pago' },
        { primary: 'Cierre', secondary: '16:15', state: 'Mensaje sin leer' },
      ],
      open: 1,
      trail: ['Perfil', 'Reserva', 'Cobro', 'Mensaje'],
      trailAt: 2,
      outcome: 'Reservas, mensajes y cobros quedan en el mismo producto.',
    },
    {
      id: 'tramites',
      label: 'Trámites en sitios distintos',
      problem:
        'La misma gestión obliga a saltar de portal en portal para saber en qué punto está.',
      app: 'Gestiones',
      when: 'En curso',
      rows: [
        { primary: 'Alta de actividad', secondary: 'Este mes', state: 'Presentada' },
        { primary: 'Modelo trimestral', secondary: 'Trimestre', state: 'Falta un dato' },
        { primary: 'Notificación', secondary: 'Hoy', state: 'Sin leer' },
      ],
      open: 1,
      trail: ['Trámite', 'Estado', 'Aviso', 'Archivo'],
      trailAt: 1,
      outcome: 'Cada gestión muestra en qué punto está, sin salir del producto.',
    },
    {
      id: 'campo',
      label: 'Parte de campo en papel',
      problem:
        'Lo que ocurre fuera de la oficina se anota a mano y llega tarde, o no llega.',
      app: 'Parte',
      when: 'Visita 14',
      rows: [
        { primary: 'Revisión de equipo', secondary: 'Foto y nota', state: 'Validada' },
        { primary: 'Incidencia', secondary: 'Ubicación', state: 'En registro' },
        { primary: 'Cierre de visita', secondary: 'Sin enviar', state: 'Pendiente' },
      ],
      open: 1,
      trail: ['Captura', 'Validación', 'Registro', 'Seguimiento'],
      trailAt: 2,
      outcome: 'El dato nace en el momento y se puede seguir después.',
    },
  ],
} as const

export const contact = {
  title: 'Hablemos de tu proyecto',
  support:
    'Cuéntanos el problema y quién lo vive. Respondemos por correo, sin compromiso.',
  email: 'info@kedai.es',
  formSubmit: 'Abrir en el correo',
  formHint: 'El mensaje no sale de esta página: lo envías tú desde tu correo.',
  formMessageHint: 'El problema, quién lo vive y qué tendría que quedar resuelto.',
  formSent: 'Mensaje preparado en tu aplicación de correo. Si no se ha abierto, escríbenos a',
  formCopy: 'Copiar mensaje',
  formCopied: 'El texto ya está en el portapapeles.',
  formCopyFailed: 'No se ha podido copiar. Escríbenos a mano a esa dirección.',
  formErrors: {
    name: 'Escribe tu nombre.',
    email: 'Escribe un email de contacto.',
    emailInvalid: 'Ese email no es válido. Revisa que lleve @ y el dominio.',
    message: 'Cuéntanos qué necesitas.',
    messageLong: 'El mensaje no cabe en un correo. Acórtalo y vuelve a enviarlo.',
  },
} as const

export const nav = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Método', href: '#metodo' },
  { label: 'Especialidades', href: '#tecnologias' },
  { label: 'Ejemplo', href: '#laboratorio' },
  { label: 'Contacto', href: '#contacto' },
] as const
