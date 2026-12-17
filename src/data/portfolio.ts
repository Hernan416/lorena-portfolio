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
  aspect?: 'vertical' | 'horizontal';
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
  showreelSrc: '/videos/proyecto-2.mp4',
  showreelPoster: '/images/frame-campana.jpg',
};

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'pieza-02',
    title: 'Narrativa en Detalle',
    category: 'Campaña Visual',
    year: '2026',
    duration: '00:29',
    timecode: '00:00:29:21',
    fps: '60 FPS',
    resolution: '1080×1920',
    client: 'Producción Editorial',
    role: 'Montaje Narrativo & Sonido',
    summary:
      'Secuencia vertical que combina cadencia pausada y cortes expresivos, integrando atmósfera sonora y encuadres limpios para contar una historia completa en segundos.',
    craftNote:
      'Transiciones limpias por movimiento y mezcla de audio balanceada para móvil.',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-2.mp4',
    posterSrc: '/images/poster-2.jpg',
    featured: true,
  },
  {
    id: 'pieza-01',
    title: 'Ritmo & Movimiento',
    category: 'Reel Editorial',
    year: '2026',
    duration: '00:17',
    timecode: '00:00:17:00',
    fps: '60 FPS',
    resolution: '1080×1920',
    client: 'Selección Personal',
    role: 'Edición, Ritmo & Color',
    summary:
      'Montaje vertical dinámico con cortes precisos al pulso, transiciones fluidas y acabado cálido diseñado para retener la atención desde el primer segundo.',
    craftNote:
      'Editado a 60 cuadros por segundo con curvas de velocidad suaves y balance cálido.',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-1.mp4',
    posterSrc: '/images/poster-1.jpg',
  },
  {
    id: 'pieza-03',
    title: 'Luz & Presencia',
    category: 'Pieza de Marca',
    year: '2026',
    duration: '00:19',
    timecode: '00:00:18:16',
    fps: '30 FPS',
    resolution: '4K Vertical',
    client: 'Estudio Creativo',
    role: 'Edición & Etalonaje',
    summary:
      'Pieza vertical de alto impacto visual con énfasis en composición, luz natural y continuidad estética pensada para campañas digitales de alto nivel.',
    craftNote:
      'Masterizado desde archivo 4K vertical preservando detalle en pieles y altas luces.',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-3.mp4',
    posterSrc: '/images/poster-3.jpg',
  },
  {
    id: 'pieza-04',
    title: 'Pulso & Escena',
    category: 'Montaje Narrativo',
    year: '2026',
    duration: '00:41',
    timecode: '00:00:41:07',
    fps: '60 FPS',
    resolution: '1080×1920',
    client: 'Selección Editorial',
    role: 'Edición, Ritmo & Diseño Sonoro',
    summary:
      'Historia vertical extendida con desarrollo narrativo progresivo, cortes al compás y continuidad de color diseñada para sostener la atención durante toda la pieza.',
    craftNote:
      'Montaje a 60 FPS con estructura en tres actos y acabado cromático cálido.',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-4.mp4',
    posterSrc: '/images/poster-4.jpg',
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
