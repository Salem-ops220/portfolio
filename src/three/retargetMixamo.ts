import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'
import { MOTION_MANIFEST, type MotionClipSpec } from './chapters'

export interface LoadedStageAssets {
  avatarRoot: THREE.Group
  bones: Map<string, THREE.Bone>
  restQuats: Map<string, THREE.Quaternion>
  hipsRestY: number
  clips: Map<string, THREE.AnimationClip>
}

/**
 * Mixamo default Y-Bot Hips height in cm (~104.0 cm).
 * Scaling Hips.position.y by `hipsRestY / 104.0` puts Avaturn ToeBase right at y = 0.000 m
 * across standing, walking, waving, and sitting clips (verified in Node against salem.glb).
 */
const MIXAMO_REFERENCE_HIPS_CM = 104.0

function cleanBoneName(rawTrackBone: string): string {
  return rawTrackBone
    .replace(/^.*\|/, '') // strip Armature| prefix if present
    .replace(/^mixamorig\d*:?/, '') // strip mixamorig / mixamorig: / mixamorig1:
}

function retargetMixamoClip(
  rawClip: THREE.AnimationClip,
  spec: MotionClipSpec,
  bones: Map<string, THREE.Bone>,
  hipsRestY: number
): THREE.AnimationClip {
  const posScale = hipsRestY / MIXAMO_REFERENCE_HIPS_CM
  const tracks: THREE.KeyframeTrack[] = []

  for (const track of rawClip.tracks) {
    const dotIdx = track.name.lastIndexOf('.')
    if (dotIdx === -1) continue

    const rawBone = track.name.slice(0, dotIdx)
    const prop = track.name.slice(dotIdx + 1)
    const boneName = cleanBoneName(rawBone)

    if (!bones.has(boneName)) continue

    if (prop === 'quaternion') {
      const cloned = track.clone()
      cloned.name = `${boneName}.quaternion`
      tracks.push(cloned)
    } else if (prop === 'position' && boneName === 'Hips') {
      const cloned = track.clone()
      cloned.name = 'Hips.position'
      const vals = cloned.values

      for (let i = 0; i < vals.length; i += 3) {
        // Zero horizontal root drift (X and Z) so stage choreography controls world placement
        vals[i] = 0
        let yMeters = vals[i + 1] * posScale
        if (spec.key === 'jump') {
          // Keep Jumping Down centered inside the orbital ring arc without dropping off-camera
          yMeters = THREE.MathUtils.clamp(0.55 + (yMeters - 0.55) * 0.62, 0.48, 1.42)
        }
        vals[i + 1] = yMeters
        vals[i + 2] = 0
      }
      tracks.push(cloned)
    }
    // Drop all other .position and .scale tracks per Mixamo-to-Avaturn spec
  }

  return new THREE.AnimationClip(spec.key, rawClip.duration, tracks)
}

/**
 * Procedural fallback clip generator so the app never crashes even if every FBX file is removed.
 */
function createProceduralFallbackClip(
  key: string,
  restQuats: Map<string, THREE.Quaternion>,
  hipsRestY: number
): THREE.AnimationClip {
  const tracks: THREE.KeyframeTrack[] = []
  const times = [0, 1.2, 2.4]

  const isSeated = key === 'typing' || key === 'sitting' || key === 'talking'
  const y0 = isSeated ? hipsRestY - 0.38 : hipsRestY
  tracks.push(
    new THREE.VectorKeyframeTrack('Hips.position', times, [0, y0, 0, 0, y0 + 0.01, 0, 0, y0, 0])
  )

  const addQuatDelta = (bone: string, rx: number, ry: number, rz: number, sway = 0.02) => {
    const rest = restQuats.get(bone)
    if (!rest) return
    const q0 = rest.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)))
    const q1 = rest
      .clone()
      .multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx + sway, ry, rz)))
    tracks.push(
      new THREE.QuaternionKeyframeTrack(
        `${bone}.quaternion`,
        times,
        [...q0.toArray(), ...q1.toArray(), ...q0.toArray()]
      )
    )
  }

  if (isSeated) {
    addQuatDelta('LeftUpLeg', 1.44, 0.08, -0.08, 0)
    addQuatDelta('RightUpLeg', 1.44, -0.08, 0.08, 0)
    addQuatDelta('LeftLeg', -1.46, 0, 0, 0.02)
    addQuatDelta('RightLeg', -1.46, 0, 0, -0.02)
    addQuatDelta('LeftArm', 1.2, 0.12, 0.25, 0.03)
    addQuatDelta('RightArm', 1.2, -0.12, -0.25, -0.03)
    addQuatDelta('LeftForeArm', 0.28, 0.24, 1.02, 0.04)
    addQuatDelta('RightForeArm', 0.28, -0.24, -1.02, -0.04)
  } else {
    addQuatDelta('LeftArm', 1.22, 0.05, 0.12, 0.02)
    addQuatDelta('RightArm', 1.22, -0.05, -0.12, -0.02)
    addQuatDelta('LeftForeArm', 0.05, 0.05, 0.24, 0.02)
    addQuatDelta('RightForeArm', 0.05, -0.05, -0.24, -0.02)
  }

  return new THREE.AnimationClip(key, 2.4, tracks)
}

export async function loadStageAssets(
  onProgress?: (percent: number) => void
): Promise<LoadedStageAssets> {
  const manager = new THREE.LoadingManager()
  manager.onProgress = (_url, loaded, total) => {
    if (total > 0 && onProgress) {
      onProgress(Math.min(100, Math.round((loaded / total) * 100)))
    }
  }

  const gltfLoader = new GLTFLoader(manager)
  const fbxLoader = new FBXLoader(manager)

  // 1. Load Salem's Avaturn GLB once
  const avatarGltf = await gltfLoader.loadAsync('/models/salem.glb')
  const avatarRoot = avatarGltf.scene

  const bones = new Map<string, THREE.Bone>()
  const restQuats = new Map<string, THREE.Quaternion>()
  let hipsRestY = 0.967

  avatarRoot.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh
      mesh.castShadow = true
      mesh.receiveShadow = true
      mesh.frustumCulled = false

      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      for (const mat of mats) {
        if (mat instanceof THREE.MeshStandardMaterial) {
          mat.envMapIntensity = 0.9
          mat.roughness = Math.min(Math.max(mat.roughness, 0.42), 0.9)
          mat.needsUpdate = true
        }
      }
    }
    if ((obj as THREE.Bone).isBone) {
      const bone = obj as THREE.Bone
      bones.set(bone.name, bone)
      restQuats.set(bone.name, bone.quaternion.clone())
      if (bone.name === 'Hips') {
        hipsRestY = bone.position.y || 0.967
      }
    }
  })

  const clips = new Map<string, THREE.AnimationClip>()

  // Register built-in acrobatic flip from salem.glb
  if (avatarGltf.animations.length > 0) {
    const rawFlip = avatarGltf.animations[0].clone()
    rawFlip.name = 'flip'
    // Zero horizontal drift on built-in flip too so he lands cleanly on mark
    for (const tr of rawFlip.tracks) {
      if (tr.name.endsWith('Hips.position')) {
        for (let i = 0; i < tr.values.length; i += 3) {
          tr.values[i] = 0
          tr.values[i + 2] = 0
        }
      }
    }
    clips.set('flip', rawFlip)
  }

  // 2. Load all external motion clips in parallel (.fbx or .glb)
  await Promise.all(
    MOTION_MANIFEST.filter((spec) => Boolean(spec.file)).map(async (spec) => {
      const url = `/models/animations/${spec.file}`
      try {
        let rawClip: THREE.AnimationClip | undefined
        if (url.toLowerCase().endsWith('.glb') || url.toLowerCase().endsWith('.gltf')) {
          const gltf = await gltfLoader.loadAsync(url)
          rawClip = gltf.animations[0]
        } else {
          const fbxGroup = await fbxLoader.loadAsync(url)
          rawClip = fbxGroup.animations[0]
        }

        if (!rawClip) {
          console.warn(`[Stage] Clip file "${url}" contained no animations; will use fallback.`)
          return
        }

        const retargeted = retargetMixamoClip(rawClip, spec, bones, hipsRestY)
        clips.set(spec.key, retargeted)
      } catch (err) {
        console.warn(`[Stage] Missing or unreadable clip "${url}", falling back.`, err)
      }
    })
  )

  // 3. Resolve fallbacks for any missing clips so every chapter is guaranteed a valid clip
  for (const spec of MOTION_MANIFEST) {
    if (!clips.has(spec.key)) {
      const fb = spec.fallback ? clips.get(spec.fallback) : undefined
      if (fb) {
        const alias = fb.clone()
        alias.name = spec.key
        clips.set(spec.key, alias)
      } else if (clips.has('idle')) {
        const alias = clips.get('idle')!.clone()
        alias.name = spec.key
        clips.set(spec.key, alias)
      } else {
        clips.set(spec.key, createProceduralFallbackClip(spec.key, restQuats, hipsRestY))
      }
    }
  }

  onProgress?.(100)

  return {
    avatarRoot,
    bones,
    restQuats,
    hipsRestY,
    clips,
  }
}
