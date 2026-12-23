// Los proyectos. Cada uno con varias capturas de su sitio para armar el collage vivo.
export interface Project {
  slug: string;
  name: string;
  category: string;
  role: string;
  shots: string[];   // capturas reales del sitio (collage)
  accent: string;    // color propio, legible sobre oscuro
  ended: string;     // YYYY-MM, o '' si sigue en curso
  url?: string;
  blurb: string;     // una línea: qué es el proyecto (case)
  stack: string[];   // tecnologías (chips en el case) — detectadas de los sitios en vivo
  services: string[];// disciplinas que hiciste (chips): dirección de arte, diseño, desarrollo, motion…
  approach: string;  // gancho corto (una verdad/tensión) + la idea de diseño que la resuelve; 25–35 palabras, ≤ 6 líneas en el case.
  // temperamento de la gema al pasar por el proyecto (cómo se MUEVE, no lo que muestra):
  //   spin = velocidad de giro · ripple = onda de superficie (waveform) · pulse = latido · breathe = respiración
  character: { spin: number; ripple: number; pulse: number; breathe: number };
}

// orden explícito de capturas: el 1er número es el HOME del sitio (placa del frente del collage)
const ord = (slug: string, nums: number[]) => nums.map((n) => `/img/src/${slug}-${n}.jpg`);

export const projects: Project[] = [
  { slug: 'gonz',         name: 'GONZS Studio',  category: 'Portfolio',     role: 'Dirección de arte & Desarrollo', shots: ord('gonz', [1,2,3,4,5]),         accent: '#e3a383', ended: '2026-12', url: 'https://gonzs.com',       blurb: 'Sitio de Juan Gonzs, director de videoclips y filmmaker: su afiche de portada, sus trabajos como lista de títulos y cada video en una sala propia, sin salir del sitio.', stack: ['HTML', 'CSS', 'JavaScript', 'Lenis', 'Vercel'], services: ['Dirección de arte', 'Diseño', 'Desarrollo', 'Motion'], approach: 'A un director se lo conoce por lo que filmó, no por cómo lo enmarca. La portada es su afiche, una cicatriz y su nombre; adentro, sólo los títulos, que se encienden al pasar.', character: { spin: 0.8, ripple: 0, pulse: 0, breathe: 1 } },  // cine: plano sostenido, respira
  { slug: 'pulz',         name: 'PULZ',          category: 'Portal',        role: 'Producto & Desarrollo',          shots: ord('pulz', [1,2,3,4,5]),         accent: '#e6ff33', ended: '2026-10', url: 'https://www.pulz.run',    blurb: 'Portal abierto de carreras de Latinoamérica en dos mundos, correr y bici: buscador, las siete majors, Las 7 de la bici y una página por carrera, sin registro.', stack: ['JavaScript', 'PWA', 'Vercel'], services: ['Producto', 'Diseño', 'Desarrollo'], approach: 'Una maratón termina en la meta; un gran fondo, también. La siguiente empieza en una búsqueda. PULZ, producto propio, la convierte en parte del entrenamiento: correr y bici en Latinoamérica, con estética de revista deportiva.', character: { spin: 1.6, ripple: 0, pulse: 1, breathe: 0 } },  // correr/bici: late, eléctrica
  { slug: 'basslayer',    name: 'BassLayer',     category: 'Web App',       role: 'Diseño & Full-stack',            shots: ord('basslayer', [1,2,3,4,5]),    accent: '#7ec6d6', ended: '2026-10', url: 'https://basslayer.io',    blurb: 'Dos mundos en un mismo sitio: agenda global de música electrónica y un terminal crypto en vivo —mercados, ciclos de Bitcoin, dólar y noticias.', stack: ['React', 'Vite', 'Node.js', 'Railway'], services: ['Producto', 'Diseño', 'Desarrollo', 'Data viz'], approach: 'El mercado cripto nunca duerme. La pista, tampoco. BassLayer junta los dos desvelos en un producto propio: elegís mundo en la entrada y el color te dice dónde estás.', character: { spin: 1.0, ripple: 1, pulse: 0, breathe: 0 } },  // datos/música: ondula como waveform
  { slug: 'beokey',       name: 'BeOkey',        category: 'Landing',       role: 'Diseño & Desarrollo',            shots: ord('beokey', [1,2,3,4,5]),       accent: '#e0bd76', ended: '2024-04', url: 'https://beokey.live',     blurb: 'Landing de una plataforma de terapias: salas de acompañamiento y bienestar.', stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'], services: ['Diseño', 'Desarrollo'], approach: 'Nadie llega a una terapia por un menú. El sitio de Patricia Barreto se recorre como un camino: diez terapias, tres colores, y cada parada termina en una conversación.', character: { spin: 0.6, ripple: 0, pulse: 0, breathe: 1 } },  // bienestar: respira, en calma
];
