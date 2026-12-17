export interface VideoProject {
  id: string;
  title: string;
  category: string;
  year: string;
  duration: string;
  timecode: string;
  fps: string;
  resolution: string;
  client: string;
  role: string;
  summary: string;
  craftNote: string;
  /**
   * Ruta del archivo de video dentro de /public/videos/
   * Ejemplo: '/videos/proyecto-1.mp4'
   */
  videoSrc: string;
  posterSrc: string;
  featured?: boolean;
}

export const PORTFOLIO_PROFILE = {
  name: 'Lorena Ruiz',
  role: 'Editora de Video & Montaje Cinematográfico',
  location: 'Disponible para proyectos globales y remotos',
  email: 'hola@lorenaruiz.studio',
  instagram: 'https://instagram.com',
  vimeo: 'https://vimeo.com',
  linkedin: 'https://linkedin.com',
  showreelSrc: '/videos/proyecto-1.mp4',
  showreelPoster: '/images/frame-campana.jpg',
};

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'solsticio-atelier',
    title: 'Solsticio en Lino',
    category: 'Campaña de Marca',
    year: '2026',
    duration: '01:48',
    timecode: '00:01:48:12',
    fps: '24 FPS',
    resolution: '4K ProRes',
    client: 'Atelier Solís',
    role: 'Montaje, Ritmo & Color',
    summary:
      'Pieza editorial de lanzamiento construida alrededor de la luz natural y el silencio. Cortes respirados que acompañan el movimiento textil sin acelerar la mirada.',
    craftNote:
      'Editado sobre pulso acústico orgánico con corrección de color cálida inspirada en emulsión de 35 mm.',
    videoSrc: '/videos/proyecto-1.mp4',
    posterSrc: '/images/frame-campana.jpg',
    featured: true,
  },
  {
    id: 'manos-de-barro',
    title: 'Manos de Barro',
    category: 'Corto Documental',
    year: '2025',
    duration: '03:15',
    timecode: '00:03:15:06',
    fps: '24 FPS',
    resolution: '4K RAW',
    client: 'Taller Tierra Viva',
    role: 'Montaje Narrativo & Diseño Sonoro',
    summary:
      'Retrato íntimo de un ceramista en su estudio al atardecer. Estructura narrativa tejida a partir de texturas sonoras y primeros planos que revelan el paso del tiempo.',
    craftNote:
      'Diseño de capas de sonido foley sincronizado al cuadro para amplificar la presencia táctil del barro.',
    videoSrc: '/videos/proyecto-2.mp4',
    posterSrc: '/images/frame-documental.jpg',
  },
  {
    id: 'ecos-en-travertino',
    title: 'Ecos en Travertino',
    category: 'Videoclip & Ensayo Visual',
    year: '2026',
    duration: '02:34',
    timecode: '00:02:34:19',
    fps: '25 FPS',
    resolution: '4K DCI',
    client: 'Clara Méndez',
    role: 'Edición, Ritmo Musical & Etalonaje',
    summary:
      'Coreografía contemporánea filmada en hora dorada. El montaje alterna cadencias suaves y cortes percusivos exactos que convierten cada gesto en arquitectura.',
    craftNote:
      'Curvas de velocidad hechas a mano y transiciones invisibles por movimiento de cámara.',
    videoSrc: '/videos/proyecto-3.mp4',
    posterSrc: '/images/frame-musical.jpg',
  },
];

export interface CraftStage {
  id: string;
  trackLabel: string;
  timecodeRange: string;
  title: string;
  description: string;
  detail: string;
}

export const CRAFT_STAGES: CraftStage[] = [
  {
    id: 'narrativa',
    trackLabel: 'V1 · NARRATIVA',
    timecodeRange: '00:00:00:00 — 00:00:48:00',
    title: 'El corte decide qué siente quien mira.',
    description:
      'Antes de tocar un efecto, encuentro la columna vertebral emocional del material: qué plano sostiene la tensión y en qué milisegundo exacto debe respirar.',
    detail: 'Estructura narrativa, ritmo editorial y selección de tomas maestras.',
  },
  {
    id: 'color',
    trackLabel: 'V2 · ETALONAJE',
    timecodeRange: '00:00:48:00 — 00:01:32:00',
    title: 'Luz cálida, piel honesta y sombras con peso.',
    description:
      'Trabajo cada plano en DaVinci Resolve para unificar la atmósfera visual: tonos dorados naturales, marrones profundos y blancos limpios que elevan la película sin verse artificiales.',
    detail: 'Balance de color, emulsión fílmica y consistencia entre cámaras.',
  },
  {
    id: 'sonido',
    trackLabel: 'A1 · SONIDO',
    timecodeRange: '00:01:32:00 — 00:02:15:00',
    title: 'La mitad del ritmo entra por el oído.',
    description:
      'Los cortes se vuelven invisibles cuando el diseño sonoro los anticipa. Construyo atmósferas, transiciones acústicas y mezclas limpias que envuelven cada historia.',
    detail: 'Diseño sonoro, foley sutil, mezcla de diálogos y musicalización.',
  },
];

export const TOOLKIT = [
  'DaVinci Resolve Studio',
  'Adobe Premiere Pro',
  'After Effects',
  'Audition & Mezcla',
  'Flujo 4K RAW / ProRes',
];
