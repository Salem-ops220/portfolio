import * as THREE from 'three'
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio'
import type { PropGroupId } from './chapters'

export interface StagePropsBundle {
  groups: Record<PropGroupId, THREE.Group>
  workCards: THREE.Mesh[]
  heroRingMat: THREE.MeshStandardMaterial
  heroBenchMat: THREE.MeshStandardMaterial
  serviceOrbMat: THREE.MeshStandardMaterial
  update: (t: number, activeProgress: number, hoveredCard: THREE.Mesh | null) => void
  dispose: () => void
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

function createFloatingBadgeTexture(
  kicker: string,
  title: string,
  status: string,
  dark: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 480
  canvas.height = 176
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = dark ? '#111413' : '#FFFFFF'
    ctx.fillRect(0, 0, 480, 176)
    ctx.strokeStyle = dark ? 'rgba(255,255,255,0.2)' : 'rgba(10,10,10,0.14)'
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, 476, 172)

    ctx.fillStyle = '#7AA86E'
    ctx.beginPath()
    ctx.arc(32, 38, 6, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = dark ? 'rgba(255,255,255,0.58)' : 'rgba(10,10,10,0.5)'
    ctx.font = 'bold 15px monospace'
    ctx.fillText(kicker, 48, 43)

    ctx.fillStyle = dark ? '#FFFFFF' : '#0A0A0A'
    ctx.font = 'bold 31px sans-serif'
    ctx.fillText(title, 28, 102)

    ctx.fillStyle = dark ? '#86B378' : '#5E6E54'
    ctx.font = 'bold 14px monospace'
    ctx.fillText(status, 28, 142)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createProjectCardTexture(project: ProjectCaseStudy): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 510
  const ctx = canvas.getContext('2d')
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace

  const drawFallbackTextCard = () => {
    if (!ctx) return
    const isDark = project.previewType === 'deepskyn' || project.previewType === 'smartforgreen'
    ctx.fillStyle = isDark ? '#0D100F' : '#FFFFFF'
    ctx.fillRect(0, 0, 768, 510)
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(10,10,10,0.16)'
    ctx.lineWidth = 6
    ctx.strokeRect(3, 3, 762, 504)

    ctx.fillStyle = isDark ? '#86B378' : '#5E6E54'
    ctx.font = 'bold 22px monospace'
    ctx.fillText(project.category, 40, 62)
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(10,10,10,0.45)'
    ctx.fillText(project.year, 596, 62)

    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(10,10,10,0.1)'
    ctx.fillRect(40, 88, 688, 2)

    ctx.fillStyle = isDark ? '#FFFFFF' : '#0A0A0A'
    ctx.font = 'bold 62px sans-serif'
    ctx.fillText(project.title, 40, 182)

    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(10,10,10,0.68)'
    ctx.font = '25px sans-serif'
    const sub = project.subtitle.length > 52 ? `${project.subtitle.slice(0, 50)}…` : project.subtitle
    ctx.fillText(sub, 40, 236)

    project.metrics.forEach((m, idx) => {
      const mx = 40 + idx * 232
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(10,10,10,0.04)'
      ctx.fillRect(mx, 294, 214, 110)
      ctx.fillStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(10,10,10,0.45)'
      ctx.font = 'bold 17px monospace'
      ctx.fillText(m.label.toUpperCase(), mx + 18, 334)
      ctx.fillStyle = isDark ? '#FFFFFF' : '#0A0A0A'
      ctx.font = 'bold 30px sans-serif'
      ctx.fillText(m.value, mx + 18, 380)
    })

    ctx.fillStyle = isDark ? '#86B378' : '#5E6E54'
    ctx.font = 'bold 20px monospace'
    ctx.fillText('CLICK TO INSPECT ARCHITECTURE ↗', 40, 466)
    tex.needsUpdate = true
  }

  drawFallbackTextCard()

  // If the project has a real app/website screenshot (e.g. DeepSkyn.AI, SAFRNI.org), render it cleanly inside a browser frame!
  if (project.posterUrl && ctx) {
    const isSafrni = project.id === 'safrni'
    const barDomain = isSafrni ? 'safrni.org — LIVE WEBSITE' : 'deepskyn.ai — LIVE APPLICATION'
    const statusBadge = isSafrni ? '● LIVE IN PROD' : '● 135 TESTS PASS'
    const badgeColor = isSafrni ? '#FACC15' : '#10B981'
    const footerSub = isSafrni
      ? 'TRAVEL BOOKING · REACT 19 + NESTJS'
      : 'AI SKIN ANALYSIS · VAULT CI/CD'
    const footerCta = isSafrni ? 'EXPLORE LIVE ↗' : 'WATCH DEMO ↗'

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      ctx.fillStyle = '#0D100F'
      ctx.fillRect(0, 0, 768, 510)

      // Top browser chrome bar (44px)
      ctx.fillStyle = '#141716'
      ctx.fillRect(0, 0, 768, 44)
      const dots = ['#EF4444', '#F59E0B', '#10B981']
      dots.forEach((c, idx) => {
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.arc(24 + idx * 20, 22, 5.5, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.fillStyle = 'rgba(255,255,255,0.62)'
      ctx.font = 'bold 16px monospace'
      ctx.fillText(barDomain, 92, 28)
      ctx.fillStyle = badgeColor
      ctx.font = 'bold 14px monospace'
      ctx.fillText(statusBadge, 606, 27)

      // Real screenshot scaled cleanly with cover fit
      const frameY = 44
      const frameH = 384
      const imgAspect = img.width / img.height
      const boxAspect = 768 / frameH
      let sx = 0
      let sy = 0
      let sw = img.width
      let sh = img.height
      if (imgAspect > boxAspect) {
        sw = img.height * boxAspect
        sx = (img.width - sw) / 2
      } else {
        sh = img.width / boxAspect
        sy = 0
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, frameY, 768, frameH)

      // Crisp dark editorial footer strip below screenshot
      ctx.fillStyle = '#0B0E0D'
      ctx.fillRect(0, 428, 768, 82)
      ctx.fillStyle = 'rgba(255,255,255,0.14)'
      ctx.fillRect(0, 428, 768, 2)

      ctx.fillStyle = '#FFFFFF'
      ctx.font = 'bold 30px sans-serif'
      ctx.fillText(project.title, 26, 476)

      ctx.fillStyle = 'rgba(255,255,255,0.55)'
      ctx.font = 'bold 15px monospace'
      ctx.fillText(footerSub, 194, 474)

      ctx.fillStyle = badgeColor
      ctx.font = 'bold 17px monospace'
      ctx.fillText(footerCta, 594, 475)

      ctx.strokeStyle = 'rgba(255,255,255,0.22)'
      ctx.lineWidth = 4
      ctx.strokeRect(2, 2, 764, 506)

      tex.needsUpdate = true
    }
    img.src = project.posterUrl
  }

  return tex
}

export function buildStageProps(parent: THREE.Scene): StagePropsBundle {
  const disposableTextures: THREE.Texture[] = []
  const disposableGeos: THREE.BufferGeometry[] = []
  const disposableMats: THREE.Material[] = []

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposableGeos.push(g)
    return g
  }
  const trackMat = <T extends THREE.Material>(m: T): T => {
    disposableMats.push(m)
    return m
  }
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    disposableTextures.push(t)
    return t
  }

  // Shared PBR Materials
  const heroBenchMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe9e5dc, roughness: 0.72, metalness: 0.05 })
  )
  const heroRingMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x262626, roughness: 0.3, metalness: 0.78 })
  )
  const darkMetalMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x161618, roughness: 0.32, metalness: 0.7 })
  )
  const oakMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xd8c3a5, roughness: 0.64, metalness: 0.05 })
  )
  const silverMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xe3e5e9, roughness: 0.24, metalness: 0.85 })
  )
  const sageMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x5e6e54, roughness: 0.45, metalness: 0.35 })
  )
  const mossRockMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x627358, roughness: 0.92, metalness: 0.03 })
  )
  const stoneMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xd2d3ce, roughness: 0.86, metalness: 0.05 })
  )

  // =========================================================================
  // 1. HERO BENCH + CANTILEVERED MACBOOK STAND + RINGS + FLOATING HUD BADGES
  // =========================================================================
  const heroBench = new THREE.Group()
  heroBench.position.y = -0.08
  parent.add(heroBench)

  const heroSeatAnchor = new THREE.Group()
  heroSeatAnchor.rotation.y = 0.16
  heroBench.add(heroSeatAnchor)

  // Travertine rounded bench (top at y = 0.445 matching typing.fbx Hips.y = 0.534, front edge at z = 0.22)
  const benchGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(1.48, 0.52, 0.22), {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.032,
      bevelSegments: 5,
    })
  )
  benchGeo.rotateX(Math.PI / 2)
  const benchTop = new THREE.Mesh(benchGeo, heroBenchMat)
  benchTop.position.set(0, 0.415, -0.05)
  benchTop.castShadow = true
  benchTop.receiveShadow = true
  heroSeatAnchor.add(benchTop)

  const oakGeo = trackGeo(
    new THREE.ExtrudeGeometry(createRoundedRectShape(1.34, 0.42, 0.18), {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 3,
    })
  )
  oakGeo.rotateX(Math.PI / 2)
  const oakTrim = new THREE.Mesh(oakGeo, oakMat)
  oakTrim.position.set(0, 0.29, -0.05)
  heroSeatAnchor.add(oakTrim)

  const benchLegGeo = trackGeo(new THREE.CylinderGeometry(0.028, 0.022, 0.28, 16))
  for (const [lx, lz] of [
    [-0.46, -0.18],
    [0.46, -0.18],
    [-0.46, 0.08],
    [0.46, 0.08],
  ] as [number, number][]) {
    const leg = new THREE.Mesh(benchLegGeo, darkMetalMat)
    leg.position.set(lx, 0.14, lz)
    leg.castShadow = true
    heroSeatAnchor.add(leg)
  }

  // Circular architectural floor rug disc
  const rugDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.12, 1.15, 0.018, 56)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0xf1f0ec, roughness: 0.9, metalness: 0.02 }))
  )
  rugDisc.position.set(0, -0.009, 0.18)
  rugDisc.receiveShadow = true
  heroSeatAnchor.add(rugDisc)

  // Sleek Cantilevered Studio Laptop Stand positioned right at typing.fbx hand coordinates (y = 0.755, z = 0.47)!
  const standBase = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.38, 0.016, 0.28)),
    darkMetalMat
  )
  standBase.position.set(0.03, 0.008, 0.56)
  const standPost = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.018, 0.022, 0.74, 16)),
    darkMetalMat
  )
  standPost.position.set(0.03, 0.375, 0.62)
  standPost.rotation.x = -0.12
  standPost.castShadow = true
  const standTray = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.54, 0.02, 0.34)),
    oakMat
  )
  standTray.position.set(0.03, 0.745, 0.48)
  standTray.castShadow = true
  heroSeatAnchor.add(standBase, standPost, standTray)

  // Open Silver MacBook on the cantilevered stand under Salem's real Mixamo typing hands
  const heroMac = new THREE.Group()
  heroMac.position.set(0.03, 0.764, 0.48)
  const macDeck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.44, 0.016, 0.29)), silverMat)
  macDeck.castShadow = true
  const macKeys = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.37, 0.005, 0.15)),
    darkMetalMat
  )
  macKeys.position.set(0, 0.009, -0.03)
  const macLidPivot = new THREE.Group()
  macLidPivot.position.set(0, 0.01, 0.142)
  macLidPivot.rotation.x = 0.34
  const macLid = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.44, 0.28, 0.014)), silverMat)
  macLid.position.set(0, 0.14, 0)
  macLid.castShadow = true
  const macScreen = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.4, 0.24)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0x0d1512 }))
  )
  macScreen.position.set(0, 0.14, -0.008)
  macScreen.rotation.y = Math.PI
  const macEmblem = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.022, 20)), sageMat)
  macEmblem.position.set(0, 0.145, 0.0085)
  macLidPivot.add(macLid, macScreen, macEmblem)
  heroMac.add(macDeck, macKeys, macLidPivot)
  heroSeatAnchor.add(heroMac)

  // Sweeping background architectural rings
  const heroRings = new THREE.Group()
  heroRings.position.set(0, 0.98, -0.88)
  const heroOuterRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.42, 0.008, 16, 110)),
    heroRingMat
  )
  heroOuterRing.rotation.set(0.38, -0.22, 0.15)
  const heroInnerRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.12, 0.006, 16, 96)),
    sageMat
  )
  heroInnerRing.rotation.set(-0.55, 0.35, -0.2)
  heroRings.add(heroOuterRing, heroInnerRing)
  heroBench.add(heroRings)

  // 3 Floating HUD Cards
  const heroBadges: { mesh: THREE.Mesh; basePos: [number, number, number]; phase: number }[] = []
  const badgeDefs: {
    kicker: string
    title: string
    status: string
    dark: boolean
    pos: [number, number, number]
    rotY: number
  }[] = [
    {
      kicker: 'FULL-STACK',
      title: 'React 19 · NestJS',
      status: 'TYPESCRIPT · PRISMA · PG',
      dark: false,
      pos: [-1.42, 1.22, -0.25],
      rotY: 0.24,
    },
    {
      kicker: 'DEVOPS PIPELINE',
      title: 'GitLab CI · Vault',
      status: '5-STAGE · OIDC KV2 GREEN',
      dark: true,
      pos: [1.46, 1.3, 0.04],
      rotY: -0.26,
    },
    {
      kicker: 'CLOUD INFRA',
      title: 'AWS EC2 · Docker',
      status: 'ZERO-TRUST SSM · NGINX',
      dark: false,
      pos: [1.38, 0.56, 0.1],
      rotY: -0.2,
    },
  ]
  badgeDefs.forEach((b, i) => {
    const tex = trackTex(createFloatingBadgeTexture(b.kicker, b.title, b.status, b.dark))
    const mesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.22, 0.44)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.35,
          metalness: 0.08,
          side: THREE.DoubleSide,
        })
      )
    )
    mesh.position.set(...b.pos)
    mesh.rotation.y = b.rotY
    heroBench.add(mesh)
    heroBadges.push({ mesh, basePos: b.pos, phase: i * 1.8 })
  })

  // =========================================================================
  // 2. EXPERIENCE DESK (Screen facing viewer alongside talking Salem!)
  // =========================================================================
  const expDesk = new THREE.Group()
  expDesk.position.set(-1.42, 0, 0)
  expDesk.visible = false
  parent.add(expDesk)

  // Black & white studio chair right under Salem (seat top y = 0.44 matching talking.fbx)
  const chair = new THREE.Group()
  chair.rotation.y = 0.36
  const seat = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.58, 0.08, 0.54)), darkMetalMat)
  seat.position.set(0, 0.41, -0.04)
  seat.castShadow = true
  const backRest = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.54, 0.86, 0.08)), darkMetalMat)
  backRest.position.set(0, 0.86, -0.28)
  backRest.rotation.x = -0.08
  backRest.castShadow = true
  const backInsert = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.38, 0.62, 0.025)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.45 }))
  )
  backInsert.position.set(0, 0.86, -0.235)
  backInsert.rotation.x = -0.08
  const chairStem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.038, 0.038, 0.38, 12)),
    silverMat
  )
  chairStem.position.set(0, 0.2, -0.04)
  const chairBase = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.3, 0.34, 0.04, 6)),
    darkMetalMat
  )
  chairBase.position.set(0, 0.02, -0.04)
  chair.add(seat, backRest, backInsert, chairStem, chairBase)
  expDesk.add(chair)

  // Studio Desk placed cleanly beside Salem with CI/CD monitor facing the camera!
  const studioSideDesk = new THREE.Group()
  studioSideDesk.position.set(1.12, 0, -0.25)
  studioSideDesk.rotation.y = -0.24
  expDesk.add(studioSideDesk)

  const deskSlab = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.65, 0.07, 0.82)), oakMat)
  deskSlab.position.set(0, 0.72, 0)
  deskSlab.castShadow = true
  deskSlab.receiveShadow = true
  const deskLegGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.72, 0.72))
  const dLegL = new THREE.Mesh(deskLegGeo, darkMetalMat)
  dLegL.position.set(-0.74, 0.36, 0)
  const dLegR = new THREE.Mesh(deskLegGeo, darkMetalMat)
  dLegR.position.set(0.74, 0.36, 0)
  studioSideDesk.add(deskSlab, dLegL, dLegR)

  // Monitor with live CI/CD CanvasTexture facing straight toward the camera!
  const monStand = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.1, 0.3, 0.07)), silverMat)
  monStand.position.set(-0.18, 0.88, -0.14)
  const monFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.15, 0.66, 0.045)), darkMetalMat)
  monFrame.position.set(-0.18, 1.24, -0.12)
  monFrame.castShadow = true

  const monCanvas = document.createElement('canvas')
  monCanvas.width = 512
  monCanvas.height = 292
  const mCtx = monCanvas.getContext('2d')
  if (mCtx) {
    mCtx.fillStyle = '#0B0E11'
    mCtx.fillRect(0, 0, 512, 292)
    mCtx.fillStyle = '#86B378'
    mCtx.font = 'bold 18px monospace'
    mCtx.fillText('● GITLAB 5-STAGE CI/CD: PASSED', 24, 42)
    mCtx.fillStyle = '#38BDF8'
    mCtx.fillRect(24, 68, 280, 10)
    mCtx.fillStyle = '#E5E7EB'
    mCtx.fillRect(24, 92, 360, 8)
    mCtx.fillStyle = '#34D399'
    mCtx.fillRect(24, 126, 440, 12)
    mCtx.fillStyle = '#182026'
    mCtx.fillRect(24, 162, 464, 98)
    mCtx.fillStyle = '#A7D397'
    mCtx.font = 'bold 17px monospace'
    mCtx.fillText('VAULT KV v2 · DYNAMIC SECRETS OK', 40, 200)
    mCtx.fillStyle = '#E5E7EB'
    mCtx.font = '15px monospace'
    mCtx.fillText('AWS EC2 UBUNTU · SSM TUNNEL ACTIVE', 40, 234)
  }
  const monTex = trackTex(new THREE.CanvasTexture(monCanvas))
  monTex.colorSpace = THREE.SRGBColorSpace
  const monScreen = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(1.06, 0.58)),
    trackMat(new THREE.MeshBasicMaterial({ map: monTex }))
  )
  monScreen.position.set(-0.18, 1.24, -0.095)
  studioSideDesk.add(monStand, monFrame, monScreen)

  // PC Tower + green LED strip on right side of desk
  const pcTower = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.32, 0.58, 0.52)), darkMetalMat)
  pcTower.position.set(0.56, 1.04, -0.05)
  pcTower.castShadow = true
  const pcLed = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.025, 0.44, 0.025)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0x86b378 }))
  )
  pcLed.position.set(0.42, 1.04, 0.215)
  studioSideDesk.add(pcTower, pcLed)

  // =========================================================================
  // 3. MANIFESTO HALO ("Software Engineer.")
  // =========================================================================
  const manifestoHalo = new THREE.Group()
  manifestoHalo.visible = false
  parent.add(manifestoHalo)

  const mHaloRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(1.18, 0.009, 16, 100)),
    sageMat
  )
  mHaloRing.position.set(0, 1.02, -0.25)
  manifestoHalo.add(mHaloRing)

  // =========================================================================
  // 4. SELECTED WORK ORBITAL PROJECT CARDS
  // =========================================================================
  const workOrbit = new THREE.Group()
  workOrbit.visible = false
  parent.add(workOrbit)

  const workRing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(2.35, 0.007, 12, 110)),
    trackMat(new THREE.MeshBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.14 }))
  )
  workRing.rotation.x = Math.PI / 2.25
  workRing.position.y = 1.05
  workOrbit.add(workRing)

  const workCards: THREE.Mesh[] = []
  PROJECTS.forEach((project, i) => {
    const tex = trackTex(createProjectCardTexture(project))
    const card = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.48, 0.98)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.35,
          metalness: 0.08,
          side: THREE.DoubleSide,
        })
      )
    )
    card.userData = { project, baseAngle: (i / PROJECTS.length) * Math.PI * 2 }
    card.castShadow = true
    workOrbit.add(card)
    workCards.push(card)
  })

  // =========================================================================
  // 5. TECH STACK OPEN ALUMINUM LAPTOP ON MOSSY PLINTH
  // =========================================================================
  const techLaptop = new THREE.Group()
  techLaptop.position.set(0.15, 0.52, 0.1)
  techLaptop.visible = false
  parent.add(techLaptop)

  const plinth = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.75, 1.98, 0.2, 32)),
    mossRockMat
  )
  plinth.position.y = -0.44
  plinth.receiveShadow = true
  techLaptop.add(plinth)

  for (const [rx, ry, rz, rs] of [
    [-1.32, -0.32, 0.55, 0.16],
    [1.38, -0.33, 0.42, 0.14],
    [-1.18, -0.34, -0.62, 0.19],
    [1.24, -0.33, -0.52, 0.15],
  ] as [number, number, number, number][]) {
    const r = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(rs, 0)), stoneMat)
    r.position.set(rx, ry, rz)
    r.scale.set(1.3, 0.65, 1.1)
    r.castShadow = true
    techLaptop.add(r)
  }

  const bigLaptop = new THREE.Group()
  bigLaptop.position.set(0, -0.3, 0.1)
  techLaptop.add(bigLaptop)

  const bigBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.05, 0.065, 1.38)), silverMat)
  bigBase.castShadow = true
  const bigKb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.74, 0.016, 0.62)), darkMetalMat)
  bigKb.position.set(0, 0.035, -0.14)
  bigLaptop.add(bigBase, bigKb)

  const bigLidPivot = new THREE.Group()
  bigLidPivot.position.set(0, 0.032, -0.67)
  bigLidPivot.rotation.x = -0.26
  bigLaptop.add(bigLidPivot)

  const bigLid = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.05, 1.3, 0.045)), silverMat)
  bigLid.position.set(0, 0.65, 0)
  bigLid.castShadow = true
  const bigBezel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.98, 1.23, 0.012)), darkMetalMat)
  bigBezel.position.set(0, 0.65, 0.023)
  bigLidPivot.add(bigLid, bigBezel)

  const lapCanvas = document.createElement('canvas')
  lapCanvas.width = 768
  lapCanvas.height = 480
  const lCtx = lapCanvas.getContext('2d')
  const lapTex = trackTex(new THREE.CanvasTexture(lapCanvas))
  lapTex.colorSpace = THREE.SRGBColorSpace

  const drawLaptopTelemetry = (t: number) => {
    if (!lCtx) return
    lCtx.fillStyle = '#FAFAFA'
    lCtx.fillRect(0, 0, 768, 480)
    lCtx.fillStyle = '#0A0A0A'
    lCtx.fillRect(0, 0, 768, 42)
    lCtx.fillStyle = '#86B378'
    lCtx.beginPath()
    lCtx.arc(24, 21, 5, 0, Math.PI * 2)
    lCtx.fill()
    lCtx.fillStyle = '#E5E7EB'
    lCtx.font = 'bold 13px monospace'
    lCtx.fillText('salem.ajimi@esprit.tn — PRODUCTION ARCHITECTURE', 46, 26)

    lCtx.fillStyle = '#0A0A0A'
    lCtx.font = 'bold 34px sans-serif'
    lCtx.fillText('Full-Stack + DevOps', 38, 108)
    lCtx.fillStyle = '#5E6E54'
    lCtx.font = 'bold 14px monospace'
    lCtx.fillText('REACT 19 · NESTJS · DOCKER · VAULT KV2 · AWS SSM', 38, 138)

    const items = [
      ['GITLAB CI/CD', '5-STAGE GREEN'],
      ['DEEPSKYN AI', '135 TEST SUITES'],
      ['HASHICORP VAULT', 'OIDC DYNAMIC'],
      ['AWS EC2 + SSM', 'ZERO-TRUST'],
    ]
    items.forEach(([title, sub], i) => {
      const bx = 38 + (i % 2) * 352
      const by = 172 + Math.floor(i / 2) * 98
      lCtx.fillStyle = '#FFFFFF'
      lCtx.fillRect(bx, by, 336, 78)
      lCtx.strokeStyle = '#E5E5E5'
      lCtx.strokeRect(bx, by, 336, 78)
      lCtx.fillStyle = '#0A0A0A'
      lCtx.font = 'bold 17px sans-serif'
      lCtx.fillText(title, bx + 18, by + 34)
      lCtx.fillStyle = '#5E6E54'
      lCtx.font = 'bold 12px monospace'
      lCtx.fillText(sub, bx + 18, by + 58)
      const barW = 48 + Math.sin(t * 2.2 + i * 1.3) * 24
      lCtx.fillStyle = '#0A0A0A'
      lCtx.fillRect(bx + 235, by + 34, barW, 6)
    })

    lCtx.fillStyle = '#0A0A0A'
    lCtx.fillRect(38, 392, 690, 52)
    lCtx.fillStyle = '#86B378'
    lCtx.font = '14px monospace'
    const blink = Math.floor(t * 2) % 2 === 0 ? '_' : ' '
    lCtx.fillText(`$ prometheus --verify /metrics  →  ALL SERVICES NOMINAL${blink}`, 56, 423)
    lapTex.needsUpdate = true
  }

  const bigScreen = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(1.88, 1.14)),
    trackMat(new THREE.MeshBasicMaterial({ map: lapTex }))
  )
  bigScreen.position.set(0, 0.65, 0.032)
  bigLidPivot.add(bigScreen)

  // =========================================================================
  // 6. SERVICES MOSSY BOULDER SEAT (Seat top at y = 0.44 matching sitting.fbx)
  // =========================================================================
  const servicesRock = new THREE.Group()
  servicesRock.position.set(-1.45, 0, 0)
  servicesRock.visible = false
  parent.add(servicesRock)

  const boulder = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.66, 1)), mossRockMat)
  boulder.scale.set(1.12, 0.65, 0.74)
  // Positioned at z = -0.26 so front face ends at +0.23m, keeping sitting.fbx shins (z = 0.41m) 100% outside!
  boulder.position.set(0, 0.22, -0.26)
  boulder.castShadow = true
  boulder.receiveShadow = true
  servicesRock.add(boulder)

  const sidePebble = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(0.32, 0)), stoneMat)
  sidePebble.scale.set(1.2, 0.55, 1.0)
  sidePebble.position.set(-0.68, 0.14, 0.25)
  sidePebble.castShadow = true
  servicesRock.add(sidePebble)

  const serviceOrbMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x5e6e54,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      metalness: 0.5,
    })
  )
  const serviceOrb = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.14, 0)), serviceOrbMat)
  serviceOrb.position.set(0.85, 1.38, 0.12)
  servicesRock.add(serviceOrb)

  // =========================================================================
  // 7. CRAFT DRAFTING DESK & SKETCHBOOK (Top-down camera zoom into Process!)
  // =========================================================================
  const craftDesk = new THREE.Group()
  craftDesk.visible = false
  parent.add(craftDesk)

  const draftTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.1, 0.08, 1.15)), oakMat)
  draftTop.position.set(0, 0.72, 0.05)
  draftTop.castShadow = true
  draftTop.receiveShadow = true
  craftDesk.add(draftTop)

  const draftStool = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.44, 24)),
    darkMetalMat
  )
  draftStool.position.set(0, 0.22, -0.55)
  craftDesk.add(draftStool)

  // Sketchbook wireframe page on desk ("How I Engineer" blueprint)
  const sketchCanvas = document.createElement('canvas')
  sketchCanvas.width = 640
  sketchCanvas.height = 440
  const skCtx = sketchCanvas.getContext('2d')
  if (skCtx) {
    skCtx.fillStyle = '#FCFBF7'
    skCtx.fillRect(0, 0, 640, 440)
    skCtx.strokeStyle = '#D4D0C8'
    skCtx.lineWidth = 3
    skCtx.strokeRect(12, 12, 616, 416)

    skCtx.fillStyle = '#0A0A0A'
    skCtx.font = 'bold 28px sans-serif'
    skCtx.fillText('How I Engineer — Blueprint', 36, 62)

    skCtx.strokeStyle = '#5E6E54'
    skCtx.lineWidth = 2
    const boxes = ['01 ARCHITECT', '02 DEVELOP', '03 AUTOMATE', '04 OBSERVE']
    boxes.forEach((label, idx) => {
      const bx = 36 + idx * 146
      skCtx.strokeRect(bx, 108, 130, 180)
      skCtx.fillStyle = '#5E6E54'
      skCtx.font = 'bold 13px monospace'
      skCtx.fillText(label, bx + 10, 140)
      skCtx.fillStyle = '#737373'
      skCtx.fillRect(bx + 10, 166, 95, 5)
      skCtx.fillRect(bx + 10, 184, 76, 5)
      skCtx.fillRect(bx + 10, 202, 104, 5)
    })

    skCtx.fillStyle = '#0A0A0A'
    skCtx.font = 'italic 16px monospace'
    skCtx.fillText('SCHEMA → REACT 19 + NESTJS → VAULT CI/CD → AWS SSM', 36, 366)
  }
  const sketchTex = trackTex(new THREE.CanvasTexture(sketchCanvas))
  sketchTex.colorSpace = THREE.SRGBColorSpace

  const sketchPad = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(0.92, 0.63)),
    trackMat(new THREE.MeshStandardMaterial({ map: sketchTex, roughness: 0.85 }))
  )
  sketchPad.rotation.x = -Math.PI / 2
  sketchPad.position.set(0, 0.764, 0.08)
  craftDesk.add(sketchPad)

  // Yellow drafting pencil next to sketchbook (codeofsagar homage!)
  const pencil = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 0.28, 12)),
    trackMat(new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45 }))
  )
  pencil.rotation.z = Math.PI / 2
  pencil.rotation.y = 0.35
  pencil.position.set(0.58, 0.772, 0.14)
  craftDesk.add(pencil)

  const groups: Record<PropGroupId, THREE.Group> = {
    heroBench,
    expDesk,
    manifestoHalo,
    workOrbit,
    techLaptop,
    servicesRock,
    craftDesk,
  }

  const update = (t: number, activeProgress: number, hoveredCard: THREE.Mesh | null) => {
    if (heroBench.visible) {
      heroOuterRing.rotation.z = t * 0.12 + activeProgress * 0.65
      heroInnerRing.rotation.z = -t * 0.16 - activeProgress * 0.5
      for (const b of heroBadges) {
        const [bx, by, bz] = b.basePos
        const drift = 1 + activeProgress * 0.24
        b.mesh.position.set(
          bx * drift,
          by + Math.sin(t * 1.15 + b.phase) * 0.065,
          bz - activeProgress * 0.25
        )
      }
    }

    if (manifestoHalo.visible) {
      mHaloRing.rotation.z = -t * 0.2
      mHaloRing.rotation.y = Math.sin(t * 0.5) * 0.22
    }

    if (workOrbit.visible) {
      workRing.rotation.z = t * 0.14 + activeProgress * 0.9
      const isNarrow = window.innerWidth < 768
      const rx = isNarrow ? 1.55 : 2.45
      const rz = isNarrow ? 0.95 : 1.42

      workCards.forEach((card, i) => {
        const baseAngle = card.userData.baseAngle as number
        const angle = baseAngle + activeProgress * Math.PI * 1.65 + t * 0.18
        const cx = Math.cos(angle) * rx
        const cz = Math.sin(angle) * rz
        const cy = 1.04 - Math.sin(angle) * 0.26 + Math.sin(t * 1.1 + i) * 0.07
        card.position.set(cx, cy, cz)
        card.lookAt(0, cy, 5.5)

        const targetS = hoveredCard === card ? 1.1 : 1.0
        card.scale.x += (targetS - card.scale.x) * 0.14
        card.scale.y += (targetS - card.scale.y) * 0.14
      })
    }

    if (techLaptop.visible) {
      drawLaptopTelemetry(t)
      bigLaptop.position.y = -0.3 + Math.sin(t * 1.2) * 0.03
    }

    if (servicesRock.visible) {
      serviceOrb.rotation.y = t * 1.1
      serviceOrb.rotation.x = t * 0.7
      serviceOrb.position.y = 1.38 + Math.sin(t * 2.1) * 0.07
    }
  }

  const dispose = () => {
    disposableTextures.forEach((t) => t.dispose())
    disposableGeos.forEach((g) => g.dispose())
    disposableMats.forEach((m) => m.dispose())
  }

  return {
    groups,
    workCards,
    heroRingMat,
    heroBenchMat,
    serviceOrbMat,
    update,
    dispose,
  }
}
