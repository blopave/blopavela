// Versiones exploratorias del sitio, en src/versiones/<slug>.astro. Se sirven en /v/<slug> SÓLO en dev
// (integración en astro.config.mjs) para compararlas en /ver; producción publica sólo el home ('/').
export interface Version { href: string; label: string; desc: string }

export const versiones: Version[] = [
  { href: '/', label: 'Halo (home)', desc: 'El home: gema → clic → los proyectos salen y flotan alrededor como luz; enfocan al señalarlos, un haz sale de la gema y entrás al case.' },
  // variaciones de Espectro (Espectro, Emisión, Cristal, Foco y Sintonía borradas), sin textos ni datos nuevos
  // ronda libre: todas borradas (Varillas, Columna, Marea, Persiana, Cauce, Cristal, Mazo, Linterna, Calado, Trama y Neón)
  // mezclas por disciplina: artista de luz + director de fotografía/colorista + escenógrafo (Humo borrada)
  { href: '/v/anillo', label: 'Anillo', desc: 'Es Devlin + Benoît Debie (Enter the Void): un aro de luz gigante en un escenario con humo y luces de color saturado; dentro del aro, el proyecto.' },
  // ronda 26 nov (mezclas por disciplina, referentes nuevos): artista de luz + director de fotografía + escenógrafo
  { href: '/v/infinito', label: 'Infinito', desc: 'Yayoi Kusama + Jordan Cronenweth + Jan Versweyveld: el proyecto se repite en un túnel de espejos con humo a contraluz; deslizar avanza al siguiente.' },
  // ronda 22 dic (todo lo trabajado en la luz del home, llevado a otra puesta): maestro de la estructura + maestro del gesto
  { href: '/v/estela', label: 'Estela', desc: 'Douglas Trumbull + Hiroshi Sugimoto: la pantalla del proyecto es la única luz de la sala y se estira hasta los bordes en estelas de su propio color; deslizar = viajar: se hunde, se quema en blanco y se revela la siguiente.' },
  // 2026-11-26: se borraron Láser, Lluvia, Sol, Cono, Reflectores, Refracción y Ganzfeld
  // 2026-11-16: se borraron todas las versiones anteriores (Prisma y el archivo); quedan en el historial de git
];
