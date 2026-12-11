export type ChapterId =
  | 'hero'
  | 'experience'
  | 'about'
  | 'work'
  | 'skills'
  | 'services'
  | 'craft'
  | 'process'
  | 'contact'

export type PlaybackMode = 'loop' | 'scrub' | 'once'

export type PropGroupId =
  | 'heroBench'
  | 'expDesk'
  | 'manifestoHalo'
  | 'workOrbit'
  | 'techLaptop'
  | 'servicesRock'
  | 'craftDesk'

export interface MotionClipSpec {
  /** Logical clip key referenced by chapters */
  key: string
  /** File inside /models/animations/ (supports .fbx or .glb); omit for built-in GLB clip */
  file?: string
  playback: PlaybackMode
  /** Repeat count for 'once' clips (e.g. Waving is 0.53s so 4 cycles = ~2.1s warm wave) */
  repeatCount?: number
  /** Fallback clip key if file is missing */
  fallback?: string
}

export interface Chapter {
  id: ChapterId
  /** DOM element ID used as the ScrollTrigger anchor */
  domId: string
  clip: string
  playback: PlaybackMode
  avatar: {
    pos: [number, number, number]
    rotY: number
    scale: number
    visible?: boolean
  }
  camera: {
    pos: [number, number, number]
    /** Optional end-of-chapter camera position while scrolling WITHIN this chapter */
    endPos?: [number, number, number]
    lookAt: [number, number, number]
    endLookAt?: [number, number, number]
    fov?: number
  }
  props: PropGroupId[]
  /** Pin the chapter trigger on desktop (>= 768px) while the 3D choreography plays */
  pin?: boolean
  /** Pin scroll distance e.g. '+=160%' */
  pinSpacingEnd?: string
}

/**
 * MOTION MANIFEST
 * To add a new motion clip later:
 * 1. Drop `<name>.fbx` (or `.glb`) into `public/models/animations/`
 * 2. Add one entry here and reference its `key` in `CHAPTERS` below.
 */
export const MOTION_MANIFEST: MotionClipSpec[] = [
  { key: 'typing', file: 'typing.fbx', playback: 'loop', fallback: 'idle' },
  { key: 'idle', file: 'idle.fbx', playback: 'loop' },
  { key: 'walk', file: 'walk.fbx', playback: 'loop', fallback: 'idle' },
  { key: 'jump', file: 'jump.fbx', playback: 'scrub', fallback: 'flip' },
  { key: 'sitting', file: 'sitting.fbx', playback: 'loop', fallback: 'idle' },
  { key: 'talking', file: 'talking.json', playback: 'loop', fallback: 'sitting' },
  { key: 'wave', file: 'wave.fbx', playback: 'once', repeatCount: 4, fallback: 'idle' },
  { key: 'flip', playback: 'once', repeatCount: 1, fallback: 'idle' }, // Built into salem.glb
]

/**
 * SINGLE SOURCE OF TRUTH FOR ALL 9 SCROLL CHAPTERS
 */
export const CHAPTERS: Chapter[] = [
  {
    id: 'hero',
    domId: 'hero',
    clip: 'typing',
    playback: 'loop',
    avatar: { pos: [0, -0.08, 0], rotY: 0.16, scale: 0.96, visible: true },
    camera: {
      pos: [0.1, 1.24, 5.15],
      endPos: [-0.95, 1.36, 4.25],
      lookAt: [0, 0.92, 0],
      endLookAt: [0.05, 0.96, 0.08],
      fov: 34,
    },
    props: ['heroBench'],
    pin: true,
    pinSpacingEnd: '+=140%',
  },
  {
    id: 'experience',
    domId: 'experience',
    clip: 'talking',
    playback: 'loop',
    avatar: { pos: [-1.42, 0, 0], rotY: 0.36, scale: 1.0, visible: true },
    camera: {
      pos: [-0.15, 1.38, 4.85],
      endPos: [0.18, 1.44, 4.65],
      lookAt: [-0.45, 0.86, 0.05],
      endLookAt: [-0.5, 0.88, 0.05],
      fov: 35,
    },
    props: ['expDesk'],
    pin: false,
  },
  {
    id: 'about',
    domId: 'about',
    clip: 'idle',
    playback: 'loop',
    avatar: { pos: [0, 0, 0.25], rotY: -0.14, scale: 1.04, visible: true },
    camera: {
      pos: [-0.72, 1.08, 4.25],
      endPos: [0.78, 1.12, 3.95],
      lookAt: [0, 0.96, 0.2],
      endLookAt: [0, 0.98, 0.2],
      fov: 34,
    },
    props: ['manifestoHalo'],
    pin: true,
    pinSpacingEnd: '+=130%',
  },
  {
    id: 'work',
    domId: 'work-stage',
    clip: 'jump',
    playback: 'scrub',
    avatar: { pos: [0, 0.12, 0], rotY: 0.18, scale: 0.98, visible: true },
    camera: {
      pos: [0, 1.28, 5.85],
      endPos: [0.35, 1.18, 5.45],
      lookAt: [0, 1.05, 0],
      endLookAt: [0, 0.95, 0],
      fov: 36,
    },
    props: ['workOrbit'],
    pin: true,
    pinSpacingEnd: '+=180%',
  },
  {
    id: 'skills',
    domId: 'skills-stage',
    clip: 'idle',
    playback: 'loop',
    avatar: { pos: [-2.15, 0, -0.35], rotY: 0.52, scale: 0.95, visible: true },
    camera: {
      pos: [-0.15, 1.55, 5.45],
      endPos: [0.25, 1.48, 5.15],
      lookAt: [-0.2, 0.72, 0],
      endLookAt: [0, 0.72, 0],
      fov: 35,
    },
    props: ['techLaptop'],
    pin: false,
  },
  {
    id: 'services',
    domId: 'services',
    clip: 'sitting',
    playback: 'loop',
    avatar: { pos: [-1.45, -0.05, 0], rotY: 0.42, scale: 0.96, visible: true },
    camera: {
      pos: [-0.35, 1.34, 4.75],
      endPos: [-0.15, 1.38, 4.55],
      lookAt: [-0.65, 0.96, 0],
      endLookAt: [-0.6, 0.98, 0],
      fov: 34,
    },
    props: ['servicesRock'],
    pin: false,
  },
  {
    id: 'craft',
    domId: 'craft',
    clip: 'typing',
    playback: 'loop',
    avatar: { pos: [0, 0, -0.82], rotY: 0, scale: 0.9, visible: true },
    camera: {
      pos: [0.15, 3.75, 2.45],
      endPos: [0.05, 2.85, 1.35],
      lookAt: [0, 0.75, 0.12],
      endLookAt: [0, 0.76, 0.16],
      fov: 36,
    },
    props: ['craftDesk'],
    pin: false,
  },
  {
    id: 'process',
    domId: 'process',
    clip: 'idle',
    playback: 'loop',
    avatar: { pos: [2.15, 0, -0.6], rotY: -0.48, scale: 0.92, visible: true },
    camera: {
      pos: [0.45, 1.35, 5.2],
      endPos: [0.65, 1.32, 4.95],
      lookAt: [0.65, 0.92, -0.2],
      endLookAt: [0.75, 0.92, -0.2],
      fov: 35,
    },
    props: [],
    pin: false,
  },
  {
    id: 'contact',
    domId: 'contact',
    clip: 'wave',
    playback: 'once',
    avatar: { pos: [1.28, 0.28, 0.15], rotY: -0.32, scale: 0.72, visible: true },
    camera: {
      pos: [0.35, 1.34, 5.95],
      endPos: [0.35, 1.15, 5.95],
      lookAt: [0.45, 0.72, 0.1],
      endLookAt: [0.45, 0.18, 0.1],
      fov: 35,
    },
    props: [],
    pin: false,
  },
]
