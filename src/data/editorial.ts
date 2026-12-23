export const guides = [
  {
    slug: 'precio-software-a-medida',
    service: 0,
    title: '¿Cuánto cuesta desarrollar software a medida?',
    intro:
      'Dos presupuestos para «gestionar pedidos» pueden cubrir trabajos muy distintos. Para compararlos, pide el precio de un recorrido completo y separa las ampliaciones.',
    sections: [
      [
        'Define la unidad que vas a presupuestar',
        'Imagina un distribuidor que recibe pedidos por correo. El primer alcance podría consistir en registrar un pedido, comprobar su estado y exportarlo. Si además hay que reservar stock en un ERP y respetar los descuentos de cada cliente, aparecen dos fuentes de datos y nuevas reglas que probar.',
      ],
      [
        'Convierte el esfuerzo en una cifra',
        'Ejemplo de cálculo, no tarifa de Solunit. Si un proveedor estima 4 jornadas de análisis, 12 de desarrollo y 4 de pruebas a 400 € por jornada, el subtotal es 8.000 € antes de impuestos. Si la migración requiere otras 5 jornadas, el subtotal sube a 10.000 €. Pide que cada supuesto figure por escrito.',
      ],
      [
        'Compara el primer año completo',
        'Suma al desarrollo la importación de datos, la formación, doce meses de alojamiento y el soporte previsto. Comprueba qué correcciones incluye la garantía, quién tendrá acceso al código y cuánto costaría cambiar de proveedor.',
      ],
    ],
  },
  {
    slug: 'precio-app-movil',
    service: 1,
    title: '¿Cuánto cuesta crear una aplicación móvil?',
    intro:
      'La pregunta que más cambia un presupuesto es qué debe seguir funcionando cuando el teléfono pierde la conexión. Un catálogo y una aplicación de inspecciones pueden tener el mismo número de pantallas.',
    sections: [
      [
        'Separa el móvil del resto del sistema',
        'Una aplicación de citas puede necesitar un calendario, cuentas de usuario, avisos y un panel para el personal. Si ya hay una agenda con una API disponible, pide una prueba de integración antes de presupuestar un calendario nuevo.',
      ],
      [
        'Calcula el coste de una función adicional',
        'Supón una oferta de 30 jornadas a 350 € por jornada para una primera versión conectada. Son 10.500 € antes de impuestos. Si trabajar sin red añade 8 jornadas de almacenamiento, sincronización y pruebas, el ejemplo llega a 13.300 €. Son cifras ilustrativas y no una oferta.',
      ],
      [
        'Prueba en los dispositivos que importan',
        'Entrega al proveedor una lista de teléfonos y versiones que usa tu equipo. Pide que la oferta detalle publicación, revisiones de las tiendas, mantenimiento del servidor y actualizaciones del sistema operativo. Si basta un enlace web, compara también una aplicación web progresiva.',
      ],
    ],
  },
  {
    slug: 'automatizar-tareas-administrativas',
    service: 3,
    title: 'Cómo automatizar tareas administrativas',
    intro:
      'Elige una tarea frecuente con un principio y un final observables. Por ejemplo, desde que llega una factura hasta que queda asociada al pedido correcto.',
    sections: [
      [
        'Mide una semana normal',
        'Anota cuántas facturas llegan, cuánto se tarda en registrarlas y cuáles exigen una consulta. Si 80 documentos consumen tres minutos cada uno, dedicas cuatro horas semanales a ese paso. Ese es el máximo teórico que podrías recuperar ahí.',
      ],
      [
        'Escribe las excepciones antes de programar',
        'Un número de pedido inexistente, un proveedor nuevo o una factura repetida deben acabar en una bandeja de revisión. Para cada situación decide quién la resuelve y qué información necesita para hacerlo.',
      ],
      [
        'Compara el resultado con el proceso manual',
        'Ejecuta ambos recorridos sobre el mismo lote de prueba sin contabilizarlo dos veces. Si quedan diez revisiones de seis minutos, has recuperado tres horas de las cuatro iniciales. Resta el tiempo dedicado a supervisar y mantener la automatización.',
      ],
    ],
  },
  {
    slug: 'de-excel-a-aplicacion',
    service: 0,
    title: 'Cuándo pasar de Excel a una aplicación',
    intro:
      'Una hoja de cálculo sigue siendo útil para explorar datos. El problema aparece cuando varias personas dependen de ella para decidir qué pedido sale, quién lo aprueba y cuánto queda en almacén.',
    sections: [
      [
        'Busca conflictos de trabajo',
        'Revisa la última semana. ¿Se sobrescribió un cambio? ¿Alguien tuvo que comparar dos copias para encontrar la buena? Si el problema es una fórmula mal protegida, quizá baste con corregir la hoja. Si necesitas reconstruir cada aprobación, conviene evaluar una aplicación.',
      ],
      [
        'Migra primero una sola operación',
        'Escoge una pestaña, identifica qué representa cada fila y asigna una clave estable. Separa los datos introducidos de los calculados. Conserva una exportación original y prepara ejemplos con campos vacíos, duplicados y valores antiguos.',
      ],
      [
        'Define cuándo retirar la hoja',
        'Compara recuentos y totales por categoría. Pide a dos personas con permisos distintos que completen el recorrido y acuerda una fecha a partir de la cual la hoja sea de solo lectura. Mantén una vía de vuelta si falla la importación.',
      ],
    ],
  },
  {
    slug: 'integrar-ia-en-la-empresa',
    service: 3,
    title: 'Cómo integrar IA en una empresa',
    intro:
      'Empieza con una decisión que una persona pueda comprobar. Clasificar una consulta antes de asignarla a un equipo permite medir errores sin delegar la respuesta al cliente.',
    sections: [
      [
        'Construye una referencia sencilla',
        'Prueba primero una regla por remitente o por palabras clave. Reúne consultas anonimizadas con la categoría correcta e incluye casos ambiguos. Aparta una muestra para evaluar el resultado sin utilizarla al ajustar el sistema.',
      ],
      [
        'Distingue los errores caros',
        'Confundir dos consultas generales tiene un coste diferente a retrasar una incidencia urgente. Cuenta los errores por categoría. Da al sistema una salida de revisión manual cuando el texto no aporta suficiente información.',
      ],
      [
        'Decide si merece la pena ampliarlo',
        'Compara el tiempo de revisión y las correcciones con la regla inicial. Suma el coste de procesamiento y mantenimiento. Limita los datos que salen del sistema, revisa los accesos y conserva una opción para volver al proceso anterior.',
      ],
    ],
  },
] as const

export const cases = [
  {
    slug: 'escanometro',
    title: 'Escañómetro',
    service: 0,
    intro:
      'Un simulador electoral que permite explorar cómo se reparten 350 escaños y qué combinaciones de partidos alcanzan la mayoría absoluta.',
    sections: [
      [
        'Una elección, dos formas de explorarla',
        'Quien quiere probar un pacto puede repartir escaños directamente. Quien parte de porcentajes necesita calcular primero la distribución en cada provincia. El simulador separa ambos recorridos para que el origen de cada cifra quede claro.',
      ],
      [
        'Del voto provincial al hemiciclo',
        'La calculadora aplica D’Hondt por circunscripción. El hemiciclo resume el reparto y el pactómetro suma los grupos elegidos. El usuario puede compartir su escenario para que otra persona lo explore.',
      ],
    ],
  },
  {
    slug: 'minisoldiers',
    title: 'MiniSoldiers',
    service: 1,
    intro:
      'Juego táctico en el navegador. El jugador forma un ejército y toma las decisiones antes de la batalla. Los soldados ejecutan las órdenes por su cuenta.',
    sections: [
      [
        'Conservar una tropa entre partidas',
        'El cuartel reúne las decisiones de reclutamiento, equipamiento y ascenso. React presenta las opciones y una API en Drupal gestiona los datos del ejército para recuperar su progreso en otra sesión.',
      ],
      [
        'Entender por qué cambia el resultado',
        'Tras la batalla se puede revisar el historial de combates. La clasificación reúne puntos, victorias y derrotas. El jugador puede volver al cuartel y ajustar su estrategia antes del siguiente encuentro.',
      ],
    ],
  },
] as const

export const publications = [...guides, ...cases]
export type PublicationId = (typeof publications)[number]['slug']
export function route(slug: PublicationId) {
  return (cases.some((c) => c.slug === slug) ? '/proyectos/' : '/conocimiento/') + slug
}
