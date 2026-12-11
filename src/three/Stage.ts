import * as THREE from 'three'
import type { ProjectCaseStudy } from '../data/portfolio'
import {
  CHAPTERS,
  MOTION_MANIFEST,
  type Chapter,
  type ChapterId,
  type PropGroupId,
} from './chapters'
import { loadStageAssets } from './retargetMixamo'
import { buildStageProps, type StagePropsBundle } from './stageProps'

export type LightingMode = 'day' | 'sunset' | 'night'

const LIGHTING_PRESETS: Record<
  LightingMode,
  {
    ambientColor: number
    ambientIntensity: number
    keyColor: number
    keyIntensity: number
    rimColor: number
    rimIntensity: number
    fillColor: number
    fillIntensity: number
    ringColor: number
    benchColor: number
  }
> = {
  day: {
    ambientColor: 0xf6f8fb,
    ambientIntensity: 1.5,
    keyColor: 0xffffff,
    keyIntensity: 2.35,
    rimColor: 0xc5dfff,
    rimIntensity: 1.0,
    fillColor: 0xfff5ea,
    fillIntensity: 0.72,
    ringColor: 0x262626,
    benchColor: 0xe9e5dc,
  },
  sunset: {
    ambientColor: 0xffd7ba,
    ambientIntensity: 1.18,
    keyColor: 0xff9e58,
    keyIntensity: 2.95,
    rimColor: 0xff5a5f,
    rimIntensity: 1.85,
    fillColor: 0xffd19c,
    fillIntensity: 0.88,
    ringColor: 0x3f2a24,
    benchColor: 0xe6d4c5,
  },
  night: {
    ambientColor: 0x3b5080,
    ambientIntensity: 1.0,
    keyColor: 0x7cb0ff,
    keyIntensity: 2.5,
    rimColor: 0x34d399,
    rimIntensity: 1.95,
    fillColor: 0x38bdf8,
    fillIntensity: 0.85,
    ringColor: 0x1e293b,
    benchColor: 0xa6b0c4,
  },
}

const SERVICE_ACCENTS = [0x5e6e54, 0x38bdf8, 0xf59e0b, 0x34d399]

export interface StageCallbacks {
  onProgress?: (percent: number) => void
  onReady?: () => void
  onError?: (err: unknown) => void
  onSelectProject?: (project: ProjectCaseStudy) => void
  onFlipFinished?: () => void
}

export class Stage {
  private container: HTMLElement
  private callbacks: StageCallbacks
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private propsBundle: StagePropsBundle

  private ambientLight: THREE.HemisphereLight
  private keyLight: THREE.DirectionalLight
  private rimLight: THREE.DirectionalLight
  private faceFill: THREE.DirectionalLight
  private shadowPlane: THREE.Mesh

  private avatarAnchor = new THREE.Group()
  private bones = new Map<string, THREE.Bone>()
  private mixer: THREE.AnimationMixer | null = null
  private actions = new Map<string, THREE.AnimationAction>()
  private clips = new Map<string, THREE.AnimationClip>()
  private currentActionKey = ''
  private oneShotActive = false

  private lightingMode: LightingMode = 'day'
  private activeChapter: Chapter = CHAPTERS[0]
  private chapterProgress = 0

  // Smoothly interpolated world targets driven by GSAP / chapter changes
  public targetState = {
    camX: CHAPTERS[0].camera.pos[0],
    camY: CHAPTERS[0].camera.pos[1],
    camZ: CHAPTERS[0].camera.pos[2],
    lookX: CHAPTERS[0].camera.lookAt[0],
    lookY: CHAPTERS[0].camera.lookAt[1],
    lookZ: CHAPTERS[0].camera.lookAt[2],
    fov: CHAPTERS[0].camera.fov ?? 34,
    avX: CHAPTERS[0].avatar.pos[0],
    avY: CHAPTERS[0].avatar.pos[1],
    avZ: CHAPTERS[0].avatar.pos[2],
    avRotY: CHAPTERS[0].avatar.rotY,
    avScale: CHAPTERS[0].avatar.scale,
  }

  private liveCamPos = new THREE.Vector3(...CHAPTERS[0].camera.pos)
  private liveLookAt = new THREE.Vector3(...CHAPTERS[0].camera.lookAt)
  private prevAvatarPos = new THREE.Vector3(...CHAPTERS[0].avatar.pos)
  private isWalkingTransition = false

  private propPresence: Record<PropGroupId, number> = {
    heroBench: 1,
    expDesk: 0,
    manifestoHalo: 0,
    workOrbit: 0,
    techLaptop: 0,
    servicesRock: 0,
    craftDesk: 0,
  }

  private pointer = { x: 0, y: 0 }
  private smoothHead = { yaw: 0, pitch: 0 }
  private extraCameraYaw = 0
  private nodPulse = 0
  private serviceAccentHex: number | null = null
  private hoveredServiceIdx = 0
  private flipCameraPullback = 0

  private raycaster = new THREE.Raycaster()
  private ndc = new THREE.Vector2()
  private hoveredCard: THREE.Mesh | null = null

  private isMobile = false
  private reducedMotion = false
  private tabHidden = false
  private disposed = false
  private rafId = 0
  private clock = new THREE.Clock()

  // Reusable math objects (zero GC churn per frame)
  private _cAmbient = new THREE.Color()
  private _cKey = new THREE.Color()
  private _cRim = new THREE.Color()
  private _cFill = new THREE.Color()
  private _cRing = new THREE.Color()
  private _cBench = new THREE.Color()
  private _headQ = new THREE.Quaternion()
  private _neckQ = new THREE.Quaternion()
  private _headEuler = new THREE.Euler()

  constructor(container: HTMLElement, callbacks: StageCallbacks = {}) {
    this.container = container
    this.callbacks = callbacks
    this.isMobile = window.innerWidth < 768
    // Opt-in URL flag `?reducedMotion=1` (Windows RDP/Server sets OS prefers-reduced-motion=reduce globally by default)
    this.reducedMotion = new URLSearchParams(window.location.search).get('reducedMotion') === '1'

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    this.camera.position.copy(this.liveCamPos)
    this.camera.lookAt(this.liveLookAt)

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(this.isMobile ? 1 : Math.min(window.devicePixelRatio, 1.75))
    this.renderer.setSize(width, height)
    this.renderer.shadowMap.enabled = !this.isMobile
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.06
    container.appendChild(this.renderer.domElement)

    // Studio Lighting Rig (single shadow-casting light per performance budget)
    const preset = LIGHTING_PRESETS.day
    this.ambientLight = new THREE.HemisphereLight(
      preset.ambientColor,
      0x9ca3af,
      preset.ambientIntensity
    )
    this.scene.add(this.ambientLight)

    this.keyLight = new THREE.DirectionalLight(preset.keyColor, preset.keyIntensity)
    this.keyLight.position.set(4.2, 7.2, 6.0)
    this.keyLight.castShadow = !this.isMobile
    this.keyLight.shadow.mapSize.set(1024, 1024)
    this.keyLight.shadow.camera.near = 0.5
    this.keyLight.shadow.camera.far = 22
    this.keyLight.shadow.camera.left = -5
    this.keyLight.shadow.camera.right = 5
    this.keyLight.shadow.camera.top = 5
    this.keyLight.shadow.camera.bottom = -5
    this.keyLight.shadow.bias = -0.0005
    this.scene.add(this.keyLight)

    this.rimLight = new THREE.DirectionalLight(preset.rimColor, preset.rimIntensity)
    this.rimLight.position.set(-5.0, 4.2, -3.5)
    this.scene.add(this.rimLight)

    this.faceFill = new THREE.DirectionalLight(preset.fillColor, preset.fillIntensity)
    this.faceFill.position.set(-2.0, 2.6, 5.0)
    this.scene.add(this.faceFill)

    // Soft Shadow Floor Plane tracking avatar Y
    this.shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: 0.12 })
    )
    this.shadowPlane.rotation.x = -Math.PI / 2
    this.shadowPlane.position.y = -0.01
    this.shadowPlane.receiveShadow = !this.isMobile
    this.scene.add(this.shadowPlane)

    // Avatar anchor + all chapter prop groups
    this.avatarAnchor.position.set(...CHAPTERS[0].avatar.pos)
    this.avatarAnchor.rotation.y = CHAPTERS[0].avatar.rotY
    this.scene.add(this.avatarAnchor)

    this.propsBundle = buildStageProps(this.scene)

    this.bindEvents()
    void this.initAssets()
    this.animate()
  }

  private async initAssets() {
    try {
      const loaded = await loadStageAssets(
        (pct) => this.callbacks.onProgress?.(pct),
        (key, clip) => {
          if (this.disposed || !this.mixer) return
          const oldAction = this.actions.get(key)
          if (oldAction) {
            oldAction.stop()
            this.mixer.uncacheAction(oldAction.getClip())
          }
          this.clips.set(key, clip)
          const freshAction = this.mixer.clipAction(clip)
          this.actions.set(key, freshAction)
          // If the user is already viewing this chapter, hot-swap smoothly onto the real Mixamo clip
          if (this.activeChapter.clip === key && !this.oneShotActive && !this.isWalkingTransition) {
            this.currentActionKey = ''
            this.playClip(key, this.activeChapter.playback, false)
          }
        }
      )
      if (this.disposed) return

      this.bones = loaded.bones
      this.clips = loaded.clips
      this.avatarAnchor.add(loaded.avatarRoot)

      this.mixer = new THREE.AnimationMixer(loaded.avatarRoot)
      for (const [key, clip] of loaded.clips.entries()) {
        const action = this.mixer.clipAction(clip)
        this.actions.set(key, action)
      }

      this.mixer.addEventListener('finished', () => {
        if (!this.oneShotActive) return
        this.oneShotActive = false
        this.flipCameraPullback = 0
        this.callbacks.onFlipFinished?.()
        // Return cleanly to idle loop after one-shot (wave or flip) completes
        this.playClip('idle', 'loop')
      })

      const initialClip = this.reducedMotion ? 'idle' : this.activeChapter.clip
      const initialMode = this.reducedMotion ? 'loop' : this.activeChapter.playback
      this.playClip(initialClip, initialMode, true)

      this.callbacks.onReady?.()
    } catch (err) {
      console.error('[Stage] Failed to initialize 3D stage:', err)
      this.callbacks.onError?.(err)
    }
  }

  private playClip(key: string, mode: 'loop' | 'scrub' | 'once', immediate = false) {
    if (!this.mixer) return
    const next = this.actions.get(key) ?? this.actions.get('idle')
    if (!next) return

    const resolvedKey = this.actions.has(key) ? key : 'idle'
    if (resolvedKey === this.currentActionKey && mode !== 'once') return

    const prev = this.actions.get(this.currentActionKey)
    const spec = MOTION_MANIFEST.find((m) => m.key === resolvedKey)

    next.stopFading()
    next.enabled = true
    next.setEffectiveTimeScale(1)
    next.setEffectiveWeight(1)

    if (mode === 'scrub') {
      this.oneShotActive = false
      next.setLoop(THREE.LoopRepeat, Infinity)
      next.clampWhenFinished = false
      next.reset().play()
      next.paused = true
      const clip = this.clips.get(resolvedKey)
      if (clip) {
        next.time = THREE.MathUtils.clamp(this.chapterProgress, 0, 0.999) * clip.duration
      }
    } else if (mode === 'once') {
      this.oneShotActive = true
      const repeats = spec?.repeatCount ?? 1
      if (repeats > 1) {
        next.setLoop(THREE.LoopRepeat, repeats)
      } else {
        next.setLoop(THREE.LoopOnce, 1)
      }
      next.clampWhenFinished = true
      next.paused = false
      next.reset().play()
    } else {
      this.oneShotActive = false
      next.setLoop(THREE.LoopRepeat, Infinity)
      next.clampWhenFinished = false
      next.paused = false
      next.reset().play()
    }

    if (prev && prev !== next && !immediate) {
      prev.stopFading()
      if (prev.loop === THREE.LoopOnce || prev.paused) {
        // Clamped/paused one-shot or scrubbed clip: fade out directly without unpausing past end
        prev.fadeOut(0.35)
        next.fadeIn(0.35)
      } else {
        prev.crossFadeTo(next, 0.42, false)
      }
    } else if (prev && prev !== next) {
      prev.stopFading()
      prev.stop()
    }

    this.currentActionKey = resolvedKey
  }

  public setChapter(chapterId: ChapterId, progress = 0) {
    const chapter = CHAPTERS.find((c) => c.id === chapterId)
    if (!chapter) return

    const changed = this.activeChapter.id !== chapter.id
    this.activeChapter = chapter
    this.chapterProgress = THREE.MathUtils.clamp(progress, 0, 1)

    // Clear section-specific overrides when leaving
    if (changed) {
      if (chapter.id !== 'experience') this.extraCameraYaw = 0
      if (chapter.id !== 'services') this.serviceAccentHex = null
    }

    // Always update avatar & camera mark even in reducedMotion so avatar aligns with props
    const p = this.reducedMotion ? 0 : this.chapterProgress
    const [cx0, cy0, cz0] = chapter.camera.pos
    const [cx1, cy1, cz1] = chapter.camera.endPos ?? chapter.camera.pos
    const [lx0, ly0, lz0] = chapter.camera.lookAt
    const [lx1, ly1, lz1] = chapter.camera.endLookAt ?? chapter.camera.lookAt

    const mobMul = this.isMobile ? 0.55 : 1
    this.targetState.camX = THREE.MathUtils.lerp(cx0, cx1, p) * mobMul
    this.targetState.camY = THREE.MathUtils.lerp(cy0, cy1, p)
    this.targetState.camZ = THREE.MathUtils.lerp(cz0, cz1, p) + (this.isMobile ? 0.85 : 0)
    this.targetState.lookX = THREE.MathUtils.lerp(lx0, lx1, p) * mobMul
    this.targetState.lookY = THREE.MathUtils.lerp(ly0, ly1, p)
    this.targetState.lookZ = THREE.MathUtils.lerp(lz0, lz1, p)
    this.targetState.fov = chapter.camera.fov ?? 34

    this.targetState.avX = chapter.avatar.pos[0] * (this.isMobile ? 0.45 : 1)
    this.targetState.avY = chapter.avatar.pos[1]
    this.targetState.avZ = chapter.avatar.pos[2]
    this.targetState.avRotY = chapter.avatar.rotY
    this.targetState.avScale = chapter.avatar.scale * (this.isMobile ? 0.75 : 1)

    if (this.reducedMotion) {
      this.playClip('idle', 'loop')
      return
    }

    if (changed && !this.isWalkingTransition) {
      this.playClip(chapter.clip, chapter.playback)
    }

    // Scrubbed playback updates action.time continuously forwards & backwards
    if (chapter.playback === 'scrub') {
      const scrubAction = this.actions.get(chapter.clip)
      const scrubClip = this.clips.get(chapter.clip)
      if (scrubAction && scrubClip) {
        if (this.currentActionKey !== chapter.clip) {
          this.playClip(chapter.clip, 'scrub')
        }
        scrubAction.paused = true
        scrubAction.time = THREE.MathUtils.clamp(p, 0.001, 0.999) * scrubClip.duration
      }
    }
  }

  public setLighting(mode: LightingMode) {
    if (this.lightingMode !== mode) {
      this.nodPulse = 1
    }
    this.lightingMode = mode
  }

  public nudgeExperienceSlide(slideIndex: number) {
    this.nodPulse = 1
    // ~15° camera yaw range across slides
    this.extraCameraYaw = (slideIndex - 1.5) * 0.09
  }

  public setHoveredService(serviceIndex: number) {
    this.hoveredServiceIdx = serviceIndex
    this.serviceAccentHex = SERVICE_ACCENTS[serviceIndex % SERVICE_ACCENTS.length]
    this.nodPulse = 0.75
  }

  public playFlipOnce() {
    if (!this.actions.has('flip')) return
    this.flipCameraPullback = 1.15
    this.playClip('flip', 'once')
  }

  public stopFlip() {
    this.oneShotActive = false
    this.flipCameraPullback = 0
    this.currentActionKey = ''
    const flipAct = this.actions.get('flip')
    flipAct?.stopFading()
    flipAct?.fadeOut(0.28)
    const idleAct = this.actions.get(this.activeChapter.clip) ?? this.actions.get('idle')
    if (idleAct) {
      idleAct.stopFading()
      idleAct.enabled = true
      idleAct.setEffectiveWeight(1)
      idleAct.setLoop(THREE.LoopRepeat, Infinity)
      idleAct.paused = false
      idleAct.reset().fadeIn(0.28).play()
      this.currentActionKey = this.actions.has(this.activeChapter.clip)
        ? this.activeChapter.clip
        : 'idle'
    }
  }

  private bindEvents() {
    window.addEventListener('mousemove', this.onMouseMove, { passive: true })
    window.addEventListener('click', this.onWindowClick)
    window.addEventListener('resize', this.onResize)
    document.addEventListener('visibilitychange', this.onVisibilityChange)
  }

  private onVisibilityChange = () => {
    this.tabHidden = document.hidden
    if (!this.tabHidden) {
      this.clock.getDelta()
    }
  }

  private onResize = () => {
    if (this.disposed) return
    this.isMobile = window.innerWidth < 768
    const width = this.container.clientWidth || window.innerWidth
    const height = this.container.clientHeight || window.innerHeight
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setPixelRatio(this.isMobile ? 1 : Math.min(window.devicePixelRatio, 1.75))
    this.renderer.shadowMap.enabled = !this.isMobile
    this.renderer.setSize(width, height)
  }

  private onMouseMove = (e: MouseEvent) => {
    this.pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
    this.pointer.y = (e.clientY / window.innerHeight - 0.5) * 2

    if (this.propsBundle.groups.workOrbit.visible) {
      const rect = this.renderer.domElement.getBoundingClientRect()
      this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      this.raycaster.setFromCamera(this.ndc, this.camera)
      const hits = this.raycaster.intersectObjects(this.propsBundle.workCards, false)
      this.hoveredCard = (hits[0]?.object as THREE.Mesh) || null
    } else {
      this.hoveredCard = null
    }
  }

  private onWindowClick = (e: MouseEvent) => {
    if (!this.propsBundle.groups.workOrbit.visible) return
    const target = e.target as HTMLElement | null
    // Never hijack clicks on actual interactive HTML controls or open modals
    if (target?.closest('a, button, input, [role="button"], [role="dialog"]')) return

    const rect = this.renderer.domElement.getBoundingClientRect()
    this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    this.raycaster.setFromCamera(this.ndc, this.camera)
    const hits = this.raycaster.intersectObjects(this.propsBundle.workCards, false)
    const project = hits[0]?.object.userData?.project as ProjectCaseStudy | undefined
    if (project) {
      this.callbacks.onSelectProject?.(project)
    }
  }

  private animate = () => {
    if (this.disposed) return
    this.rafId = requestAnimationFrame(this.animate)
    if (this.tabHidden) return

    const dt = Math.min(this.clock.getDelta(), 0.05)
    const elapsed = this.clock.elapsedTime
    this.nodPulse = Math.max(0, this.nodPulse - dt * 1.8)

    // 1. Smoothly interpolate Lighting Presets (+ Service hover rim override)
    const preset = LIGHTING_PRESETS[this.lightingMode]
    this._cAmbient.setHex(preset.ambientColor)
    this._cKey.setHex(preset.keyColor)
    this._cRim.setHex(this.serviceAccentHex ?? preset.rimColor)
    this._cFill.setHex(preset.fillColor)
    this._cRing.setHex(preset.ringColor)
    this._cBench.setHex(preset.benchColor)

    const lLerp = 1 - Math.exp(-dt * 4.5)
    this.ambientLight.color.lerp(this._cAmbient, lLerp)
    this.ambientLight.intensity = THREE.MathUtils.lerp(
      this.ambientLight.intensity,
      preset.ambientIntensity,
      lLerp
    )
    this.keyLight.color.lerp(this._cKey, lLerp)
    this.keyLight.intensity = THREE.MathUtils.lerp(this.keyLight.intensity, preset.keyIntensity, lLerp)
    this.rimLight.color.lerp(this._cRim, lLerp)
    this.rimLight.intensity = THREE.MathUtils.lerp(
      this.rimLight.intensity,
      this.serviceAccentHex ? 1.85 : preset.rimIntensity,
      lLerp
    )
    this.faceFill.color.lerp(this._cFill, lLerp)
    this.faceFill.intensity = THREE.MathUtils.lerp(
      this.faceFill.intensity,
      preset.fillIntensity,
      lLerp
    )
    this.propsBundle.heroRingMat.color.lerp(this._cRing, lLerp)
    this.propsBundle.heroBenchMat.color.lerp(this._cBench, lLerp)
    if (this.serviceAccentHex) {
      this.propsBundle.serviceOrbMat.emissive.lerp(this._cRim, lLerp)
    }

    // 2. Smoothly move Avatar Anchor & detect automatic WALK transitions (>1m chapter travel)
    const moveLerp = 1 - Math.exp(-dt * 6.5)
    this.prevAvatarPos.copy(this.avatarAnchor.position)

    this.avatarAnchor.position.x = THREE.MathUtils.lerp(
      this.avatarAnchor.position.x,
      this.targetState.avX,
      moveLerp
    )
    this.avatarAnchor.position.y = THREE.MathUtils.lerp(
      this.avatarAnchor.position.y,
      this.targetState.avY,
      moveLerp
    )
    this.avatarAnchor.position.z = THREE.MathUtils.lerp(
      this.avatarAnchor.position.z,
      this.targetState.avZ,
      moveLerp
    )
    const nextScale = THREE.MathUtils.lerp(
      this.avatarAnchor.scale.x,
      this.targetState.avScale,
      moveLerp
    )
    this.avatarAnchor.scale.setScalar(nextScale)
    this.shadowPlane.position.y = this.avatarAnchor.position.y - 0.008

    // Check remaining distance & horizontal travel speed for walk transition
    const dx = this.targetState.avX - this.avatarAnchor.position.x
    const dz = this.targetState.avZ - this.avatarAnchor.position.z
    const remainingDist = Math.hypot(dx, dz)
    const stepSpeed =
      dt > 0.0001
        ? Math.hypot(
            this.avatarAnchor.position.x - this.prevAvatarPos.x,
            this.avatarAnchor.position.z - this.prevAvatarPos.z
          ) / dt
        : 0

    const canWalk =
      !this.reducedMotion &&
      !this.oneShotActive &&
      this.activeChapter.playback === 'loop' &&
      this.activeChapter.clip !== 'typing' &&
      this.activeChapter.clip !== 'sitting' &&
      this.activeChapter.clip !== 'talking'

    if (canWalk && remainingDist > 0.42 && stepSpeed > 0.45) {
      if (!this.isWalkingTransition) {
        this.isWalkingTransition = true
        this.playClip('walk', 'loop')
      }
      const travelAngle = Math.atan2(dx, dz)
      this.avatarAnchor.rotation.y = THREE.MathUtils.lerp(
        this.avatarAnchor.rotation.y,
        travelAngle,
        moveLerp * 1.4
      )
    } else {
      if (this.isWalkingTransition && remainingDist < 0.22) {
        this.isWalkingTransition = false
        this.playClip(this.activeChapter.clip, this.activeChapter.playback)
      }
      this.avatarAnchor.rotation.y = THREE.MathUtils.lerp(
        this.avatarAnchor.rotation.y,
        this.targetState.avRotY,
        moveLerp
      )
    }

    // 3. Smoothly fly Camera
    const camLerp = 1 - Math.exp(-dt * 5.8)
    const parallaxX = this.reducedMotion ? 0 : this.pointer.x * 0.16
    const parallaxY = this.reducedMotion ? 0 : -this.pointer.y * 0.08

    this.liveCamPos.x = THREE.MathUtils.lerp(
      this.liveCamPos.x,
      this.targetState.camX + this.extraCameraYaw * 2.2 + parallaxX,
      camLerp
    )
    this.liveCamPos.y = THREE.MathUtils.lerp(
      this.liveCamPos.y,
      this.targetState.camY + parallaxY + (this.flipCameraPullback > 0 ? 0.22 : 0),
      camLerp
    )
    this.liveCamPos.z = THREE.MathUtils.lerp(
      this.liveCamPos.z,
      this.targetState.camZ + this.flipCameraPullback,
      camLerp
    )

    this.liveLookAt.x = THREE.MathUtils.lerp(this.liveLookAt.x, this.targetState.lookX, camLerp)
    this.liveLookAt.y = THREE.MathUtils.lerp(this.liveLookAt.y, this.targetState.lookY, camLerp)
    this.liveLookAt.z = THREE.MathUtils.lerp(this.liveLookAt.z, this.targetState.lookZ, camLerp)

    this.camera.position.copy(this.liveCamPos)
    this.camera.lookAt(this.liveLookAt)
    if (Math.abs(this.camera.fov - this.targetState.fov) > 0.05) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.targetState.fov, camLerp)
      this.camera.updateProjectionMatrix()
    }

    // 4. Morph Prop Groups crisply so departing props never linger into the next chapter
    const activeProps = this.activeChapter.props
    const propLerp = 1 - Math.exp(-dt * 14.0)
    ;(Object.keys(this.propsBundle.groups) as PropGroupId[]).forEach((id) => {
      const grp = this.propsBundle.groups[id]
      const want = activeProps.includes(id) ? 1 : 0
      this.propPresence[id] = THREE.MathUtils.lerp(this.propPresence[id], want, propLerp)
      const p = this.propPresence[id]
      grp.visible = p > 0.015
      if (grp.visible) {
        const s = 0.88 + p * 0.12
        grp.scale.setScalar(s)
      }
    })

    this.propsBundle.update(elapsed, this.chapterProgress, this.hoveredCard)

    // 5. Advance AnimationMixer + Additive Post-Mixer Cursor Head Look-At
    if (this.mixer) {
      this.mixer.update(dt)

      const head = this.bones.get('Head')
      const neck = this.bones.get('Neck')
      if (head && neck) {
        const serviceYawBias = this.activeChapter.id === 'services' ? 0.24 : 0
        const servicePitchBias =
          this.activeChapter.id === 'services' ? (this.hoveredServiceIdx - 1.5) * 0.05 : 0
        const nodOffset = Math.sin(this.nodPulse * Math.PI) * 0.16

        const targetYaw = THREE.MathUtils.clamp(
          this.pointer.x * 0.36 + serviceYawBias,
          -0.4,
          0.4
        )
        const targetPitch = THREE.MathUtils.clamp(
          this.pointer.y * 0.18 + servicePitchBias + nodOffset,
          -0.2,
          0.2
        )

        const hLerp = 1 - Math.exp(-dt * 8.5)
        this.smoothHead.yaw = THREE.MathUtils.lerp(this.smoothHead.yaw, targetYaw, hLerp)
        this.smoothHead.pitch = THREE.MathUtils.lerp(this.smoothHead.pitch, targetPitch, hLerp)

        this._headEuler.set(this.smoothHead.pitch * 0.38, this.smoothHead.yaw * 0.38, 0, 'XYZ')
        this._neckQ.setFromEuler(this._headEuler)
        neck.quaternion.multiply(this._neckQ)

        this._headEuler.set(this.smoothHead.pitch * 0.62, this.smoothHead.yaw * 0.62, 0, 'XYZ')
        this._headQ.setFromEuler(this._headEuler)
        head.quaternion.multiply(this._headQ)
      }
    }

    this.renderer.render(this.scene, this.camera)
  }

  public dispose() {
    this.disposed = true
    cancelAnimationFrame(this.rafId)
    window.removeEventListener('mousemove', this.onMouseMove)
    window.removeEventListener('click', this.onWindowClick)
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('visibilitychange', this.onVisibilityChange)

    this.mixer?.stopAllAction()
    this.propsBundle.dispose()
    this.shadowPlane.geometry.dispose()
    ;(this.shadowPlane.material as THREE.Material).dispose()
    this.renderer.dispose()

    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}
