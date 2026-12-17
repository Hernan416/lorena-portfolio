export interface VideoProject {
  id: string;
  title: string;
  category: string;
  duration: string;
  fps: string;
  resolution: string;
  role: string;
  aspect?: 'vertical' | 'horizontal';
  videoSrc: string;
  posterSrc: string;
  featured?: boolean;
}

export const PORTFOLIO_PROFILE = {
  name: 'Lorena Ruiz',
  role: 'Editora de Video',
  whatsappDisplay: '+58 0414 093 1864',
  whatsappRaw: '+58 04140931864',
  whatsappUrl:
    'https://wa.me/584140931864?text=Hola%20Lorena%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20cotizar%20un%20video.',
};

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'pieza-02',
    title: 'Narrativa en Detalle',
    category: 'Reel Editorial',
    duration: '00:29',
    fps: '60 FPS',
    resolution: '1080×1920',
    role: 'Edición & Ritmo',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-2.mp4',
    posterSrc: '/images/poster-2.jpg',
    featured: true,
  },
  {
    id: 'pieza-01',
    title: 'Ritmo & Movimiento',
    category: 'Reel Dinámico',
    duration: '00:17',
    fps: '60 FPS',
    resolution: '1080×1920',
    role: 'Montaje & Color',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-1.mp4',
    posterSrc: '/images/poster-1.jpg',
  },
  {
    id: 'pieza-03',
    title: 'Luz & Presencia',
    category: 'Pieza de Marca',
    duration: '00:19',
    fps: '30 FPS',
    resolution: '4K Vertical',
    role: 'Edición & Etalonaje',
    aspect: 'vertical',
    videoSrc: '/videos/proyecto-3.mp4',
    posterSrc: '/images/poster-3.jpg',
  },
  {
    id: 'pieza-04',
    title: 'Pulso & Escena',
    category: 'Montaje Narrativo',
    duration: '00:41',
    fps: '60 FPS',
    resolution: '4K Vertical',
    role: 'Edición & Sonido',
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
}

export const CRAFT_STAGES: CraftStage[] = [
  {
    id: 'narrativa',
    trackLabel: 'V1 · RITMO',
    timecodeRange: '00:00:00:00 — 00:00:15:00',
    title: 'Cortes limpios que enganchan desde el segundo uno.',
    description: 'Selección precisa de planos y transiciones orgánicas pensadas para retención.',
  },
  {
    id: 'color',
    trackLabel: 'V2 · ESTÉTICA',
    timecodeRange: '00:00:15:00 — 00:00:28:00',
    title: 'Color cálido, tipografía limpia y acabado PRO.',
    description: 'Ajustes visuales en CapCut PRO para que cada pieza luzca coherente y pulida.',
  },
  {
    id: 'sonido',
    trackLabel: 'A1 · SONIDO',
    timecodeRange: '00:00:28:00 — 00:00:41:00',
    title: 'Música y efectos sincronizados al cuadro.',
    description: 'Pulso sonoro envolvente que hace que cada corte se sienta natural.',
  },
];
