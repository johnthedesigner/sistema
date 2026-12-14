/**
 * The world (D59 to D61): the walkway through building a design system, as on the home page.
 * Ported from the path kit study (docs/v2/comparisons/world-studies/path-kit.html), which stays
 * the place to try changes first. Plain JavaScript, loaded only in the browser, on demand.
 *
 * createWorld(canvas, { theme, reduce, offset, onProgress }) draws into `canvas`, sized to its
 * parent. setGoal(n) sends the orb to step n (0 is before the first step; steps follow the
 * scene's items in order); jumpTo(n) draws step n at once.
 */
import * as THREE from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

/** The scene's items, in order, by the ID the home page maps its steps to. */
export const WORLD_ITEMS = ['assess', 'direction', 'direction-approved', 'design-md', 'voice', 'color', 'type', 'shape', 'spacing', 'pipeline', 'figma', 'foundations-approved', 'finale', 'patterns']

export function createWorld(canvas, opts = {}) {
  let theme = opts.theme ?? 'light'
  let reduce = !!opts.reduce
  // ─── tokens ──────────────────────────────────────────────────────────────────
  const RAMP = ['#001746', '#001F57', '#002868', '#00317B', '#003B90', '#0047A7', '#0654BE', '#1163D8', '#2073F0', '#5F9BFC', '#99C0FE', '#C8DDFF'] // accent 900..200, dark to light
  const BRAND = { yellow: '#FFCC33', blue: '#0070FF', red: '#E60026' }
  /** What each kind of work turns when it completes, from Sistema's ramps (palette.json). Status colors stay on the check lamps. */
  const DONE = {
    survey: '#4087F8',                                   // accent 450
    page: ['#e5d5ff', '#d0b0fe', '#b782fc', '#9d4fef', '#7d28c9'], // purple 200..600: DESIGN.md's sections
    bell: '#e5b93b',                                     // yellow 300: voice
    teal: ['#afe7de', '#8bddd1', '#65d0c3', '#43ab9f', '#22867c'], // teal 200..500: type
    clay: ['#ffbeb6', '#fe8e82', '#fa7064', '#f25249'],  // red 250..450: shape
    sage: ['#abebb6', '#85e298', '#60d57d', '#4fc36d', '#3eb05e'], // green 200..400: spacing
    flow: '#99C0FE',                                     // accent 300: what flows through the build
    build: '#8793fc',                                    // indigo 400: the token build's activator
    figma: '#e567f5',                                    // fuchsia 400: Figma's activator
  }
  const THEMES = {
    light: { bg: '#FBFBFC', stone: '#FFFFFF', line: '#979CA4', pane: '#3C4148', lit: '#f6c948', water: '#99C0FE', primary: '#1163D8', success: '#1e8a41', warning: '#c97526',
      sky: '#ffffff', ground: '#9fb3df', hemi: 3.1, sun: '#ffe6c8', sunI: 1.4 },
    dark: { bg: '#0E1014', stone: '#3C4148', line: '#31363D', pane: '#0E1014', lit: '#f6c948', water: '#2073F0', primary: '#4087F8', success: '#4fc36d', warning: '#f49748',
      sky: '#c9d6f0', ground: '#3b5bb0', hemi: 2.3, sun: '#ffd7a3', sunI: 1.0 },
  }
  const LOGO = `<svg viewBox="0 0 172 192"><path fill-rule="evenodd" d="M69.1123 121.945L42.307 142.588C35.605 147.75 36.994 158.229 44.8092 161.466L115.922 190.922C123.738 194.159 132.13 187.732 131.04 179.343L125.626 137.647L93.1029 151.119C87.4902 153.443 81.0555 150.778 78.7307 145.165L69.1123 121.945Z" fill="#E60026"/><path fill-rule="evenodd" d="M99.08 40.4036L54.8345 58.7307C49.2218 61.0555 46.5565 67.4902 48.8814 73.1029L59.6381 99.0719C56.5194 99.6809 53.297 100 50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0C74.332 0 94.6045 17.3804 99.08 40.4036Z" fill="#FFCC33"/><path d="M69.1123 121.945L103.478 95.4787C110.2 90.3014 120.005 94.3628 121.098 102.777L125.626 137.647L93.1029 151.119C87.4902 153.443 81.0555 150.778 78.7307 145.165L69.1123 121.945Z" fill="#790083"/><path fill-rule="evenodd" d="M69.1123 121.945L59.6381 99.0719C82.6406 94.58 100 74.3173 100 50C100 46.7177 99.6837 43.5093 99.08 40.4036L126.897 28.8814C132.51 26.5565 138.944 29.2218 141.269 34.8345L171.119 106.897C173.443 112.51 170.778 118.944 165.165 121.269L125.626 137.647L121.098 102.777C120.005 94.3628 110.2 90.3014 103.478 95.4787L69.1123 121.945Z" fill="#0070FF"/><path d="M54.8345 58.7307L99.08 40.4036C99.6837 43.5093 100 46.7177 100 50C100 74.3173 82.6406 94.58 59.6381 99.0719L48.8814 73.1029C46.5565 67.4902 49.2218 61.0555 54.8345 58.7307Z" fill="#2C7900"/></svg>`

  const SPINS = 5           // turns a rising symbol makes before it settles
  const DROP = 1.5          // each approval and the color stairway step the walkway down this far
  const VIEW = 14           // world units shown vertically while following
  const BASE = -12          // where piers end, inside the mist

  // ─── renderer and shared fog ─────────────────────────────────────────────────
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const hex3 = h => new THREE.Vector3(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255)
  /** Fog centered where you are, falling off both ways along the path, plus mist rising from below. */
  const U = { uBg: { value: new THREE.Vector3() }, uFocus: { value: new THREE.Vector3() }, uR0: { value: 3.2 }, uR1: { value: 9.5 }, uMistLo: { value: BASE + 0.5 }, uMistHi: { value: BASE + 5.5 } }
  // The crystal's light on the surfaces near it, worked out by each surface's own shader, so it lands only where
  // there is a surface: the path's edges cut it, and faces turned toward the crystal (a doorway's side) catch some.
  // Up to four crystals per scene; lightPools gathers them before each frame.
  const POOLS = { uPoolP: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uPoolC: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uPoolK: { value: [0, 0, 0, 0] }, uPoolAdd: { value: 0 } }
  function poolShader(sh) {
    Object.assign(sh.uniforms, POOLS)
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWN;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvWN = normalize(mat3(modelMatrix) * objectNormal);')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWN;\nuniform vec3 uPoolP[4], uPoolC[4];\nuniform float uPoolK[4], uPoolAdd;')
      .replace('#include <opaque_fragment>', `for (int i = 0; i < 4; i++) {
    vec3 L = uPoolP[i] - vWP; float d = max(length(L), 1e-4);
    float r = sqrt(max(d * d - 0.3025, 0.0)) / 0.8;
    float k = uPoolK[i] * (r < 0.35 ? 1.0 - 0.6 * r / 0.35 : 0.4 * max(1.0 - (r - 0.35) / 0.65, 0.0));
    k *= smoothstep(0.0, 0.35, dot(normalize(vWN), L / d));
    // Dark adds the light, as a glow; light tints toward it as the eye sees it (in display space, from the clipped surface).
    vec3 tinted = pow(mix(pow(min(outgoingLight, vec3(1.0)), vec3(1.0 / 2.2)), pow(uPoolC[i], vec3(1.0 / 2.2)), k), vec3(2.2));
    outgoingLight = mix(tinted, outgoingLight + uPoolC[i] * k, uPoolAdd);
  }
  #include <opaque_fragment>`)
  }
  /** Before each frame, hand every visible crystal's position, color, and strength to the surfaces. */
  function lightPools(scene) {
    scene.onBeforeRender = () => {
      let n = 0
      scene.traverseVisible(o => {
        const p = o.userData.pool
        if (!p || n >= 4) return
        POOLS.uPoolP.value[n].setFromMatrixPosition(o.matrixWorld); POOLS.uPoolC.value[n].set(p.color.r, p.color.g, p.color.b)
        POOLS.uPoolK.value[n] = p.k; POOLS.uPoolAdd.value = p.add; n++
      })
      for (let i = n; i < 4; i++) POOLS.uPoolK.value[i] = 0
    }
  }
  function mat(color, opts = {}) {
    const m = new THREE.MeshLambertMaterial({ color, emissive: opts.emissive ?? '#000000', emissiveIntensity: opts.ei ?? 0, transparent: !!opts.transparent, side: opts.side ?? THREE.FrontSide })
    m.userData.extra = { value: 0 }
    m.onBeforeCompile = sh => {
      poolShader(sh)
      Object.assign(sh.uniforms, U, { uExtra: m.userData.extra })
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;')
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nuniform vec3 uBg, uFocus;\nuniform float uR0, uR1, uMistLo, uMistHi, uExtra;')
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
  float haze = smoothstep(uR0, uR1, distance(vWP, uFocus)) * 0.94;
  haze = 1.0 - (1.0 - haze) * (1.0 - uExtra);
  float mist = 1.0 - smoothstep(uMistLo, uMistHi, vWP.y);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uBg, clamp(max(haze, mist), 0.0, 1.0));`)
    }
    return m
  }

  // ─── the unit grid: cells, arches, walls ─────────────────────────────────────
  let scene, camera, items, orb, waypoints, sceneBox, composer
  /** In dark, a colored piece emits its own color, so the bloom gives it a soft glow. Selection overrides it. */
  function glow(m, e = 1) { m.userData.glow = theme === 'dark' ? 0.28 * e : 0; applyEmissive(m) }
  function applyEmissive(m) {
    if (m.userData.selected) { m.material.emissive.set(THEMES[theme].primary); m.material.emissiveIntensity = 0.28; return }
    m.material.emissive.copy(m.material.color); m.material.emissiveIntensity = m.userData.glow ?? 0
  }
  /** A mesh from a profile drawn in (u, y), u along `axis`, extruded across it. */
  function profile(shape, axis, color, x, z, depth = 1) {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 20 })
    g.translate(0, 0, -depth / 2)
    if (axis === 'z') g.rotateY(-Math.PI / 2)
    const m = new THREE.Mesh(g, mat(color))
    m.position.set(x, 0, z)
    return m
  }
  function box(w, h, d, color, x, y, z, opts) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opts))
    m.position.set(x, y, z)
    return m
  }
  /** The spandrel over an arch: the cell's deck with a semicircular crown cut from below. */
  function archShape(top) {
    const s = new THREE.Shape(), spring = top - 1.2
    s.moveTo(-0.5, top); s.lineTo(-0.5, spring); s.absarc(0, spring, 0.5, Math.PI, 0, true); s.lineTo(0.5, top); s.lineTo(-0.5, top)
    return s
  }
  /**
   * One straight stretch of n cells as a single profile, its arches laid out from its own length:
   * odd n ends on full piers (the last arch stops 1 unit in from the edge); even n ends on half
   * piers (the edge sits at the middle of a leg). Arches and piers are 1 unit wide.
   */
  function spanShape(n, top) {
    const s = new THREE.Shape(), spring = top - 1.2, half = n / 2, arches = []
    if (n % 2) for (let c = 1; c < n - 1; c += 2) arches.push(-half + c + 0.5)
    else for (let k = 0; k < n / 2; k++) arches.push(-half + 1 + 2 * k)
    s.moveTo(-half, BASE)
    for (const a of arches) { s.lineTo(a - 0.5, BASE); s.lineTo(a - 0.5, spring); s.absarc(a, spring, 0.5, Math.PI, 0, true); s.lineTo(a + 0.5, BASE) }
    s.lineTo(half, BASE); s.lineTo(half, top); s.lineTo(-half, top); s.lineTo(-half, BASE)
    return s
  }
  /** A stair cell: two treads stepping down along the run, solid to the ground, or (`arch`) carried on an arch
   * one unit wide whose crown springs 1.2 below its lower tread, between solid neighbors, so a long stair is an arcade. */
  function stairCell(x, z, top, step, axis, color, arch = false) {
    const s = new THREE.Shape(), low = top - 2 * step, spring = low - 1.2
    if (arch) { s.moveTo(-0.5, spring); s.absarc(0, spring, 0.5, Math.PI, 0, true); s.lineTo(0.5, low) }
    else { s.moveTo(-0.5, BASE); s.lineTo(0.5, BASE); s.lineTo(0.5, low) }
    s.lineTo(0, low); s.lineTo(0, top - step); s.lineTo(-0.5, top - step); s.lineTo(-0.5, arch ? spring : BASE)
    return profile(s, axis, color, x, z)
  }
  /** A gate: a wall 3 units wide and 1 deep, with a doorway shaped like the arches below. */
  function gateWall(x, z, top, axis, color) {
    // A rounded top: straight sides, then a half circle as wide as the wall.
    const s = new THREE.Shape(), shoulder = top + 2.15, h = shoulder + 1.5, spring = top + 1.15
    s.moveTo(-1.5, BASE); s.lineTo(1.5, BASE); s.lineTo(1.5, shoulder); s.absarc(0, shoulder, 1.5, 0, Math.PI, false); s.lineTo(-1.5, BASE)
    const hole = new THREE.Path()
    hole.moveTo(-0.5, top); hole.lineTo(0.5, top); hole.lineTo(0.5, spring); hole.absarc(0, spring, 0.5, 0, Math.PI, false); hole.lineTo(-0.5, top)
    s.holes.push(hole)
    // The wall's profile runs across the walkway.
    return { mesh: profile(s, axis === 'x' ? 'z' : 'x', color, x, z), height: h }
  }

  // ─── logo shapes ─────────────────────────────────────────────────────────────
  function emblem(kind) {
    const s = new THREE.Shape(), rr = (w, r) => { s.moveTo(-w + r, -w); s.lineTo(w - r, -w); s.quadraticCurveTo(w, -w, w, -w + r); s.lineTo(w, w - r); s.quadraticCurveTo(w, w, w - r, w); s.lineTo(-w + r, w); s.quadraticCurveTo(-w, w, -w, w - r); s.lineTo(-w, -w + r); s.quadraticCurveTo(-w, -w, -w + r, -w) }
    if (kind === 'circle') s.absarc(0, 0, 0.42, 0, Math.PI * 2)
    if (kind === 'square') rr(0.4, 0.15)
    if (kind === 'triangle') {
      const p = [[0, 0.5], [-0.48, -0.33], [0.48, -0.33]], k = 0.22, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      for (let i = 0; i < 3; i++) { const a = p[(i + 2) % 3], b = p[i], c = p[(i + 1) % 3], s0 = lerp(b, a, k), s1 = lerp(b, c, k); i ? s.lineTo(...s0) : s.moveTo(...s0); s.quadraticCurveTo(b[0], b[1], ...s1) }
    }
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 40 })
    g.center()
    g.scale(0.8, 0.8, 0.8)
    if (kind === 'square') g.rotateZ(-0.39)
    const color = { circle: BRAND.yellow, square: BRAND.blue, triangle: BRAND.red }[kind]
    return new THREE.Mesh(g, mat(color, { emissive: color, ei: theme === 'dark' ? 0.5 : 0.22, transparent: true }))
  }
  /** Sistema's mark, from the logo's own paths, extruded. */
  function logoMark() {
    const group = new THREE.Group(), inner = new THREE.Group()
    for (const p of new SVGLoader().parse(LOGO).paths) {
      const color = p.userData.style.fill
      for (const sh of SVGLoader.createShapes(p)) inner.add(new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 10, bevelEnabled: false, curveSegments: 24 }), mat(color, { emissive: color, ei: theme === 'dark' ? 0.45 : 0.2, transparent: true, side: THREE.DoubleSide })))
    }
    const k = 0.011
    inner.scale.set(k, -k, k)
    inner.position.set(-86 * k, 96 * k, -5 * k)
    group.add(inner)
    return group
  }

  // ─── the walkway ─────────────────────────────────────────────────────────────
  // The orb (D61; a crystal, owner 2026-12-14): a small faceted stone lit from inside, turning slowly, with a halo,
  // a glow at its heart, and its light thrown on the deck below. setColor/tint changes its color; spin(t) turns it.
  function crystalOrb(T, dk) {
    const orb = new THREE.Group()
    const tex = stops => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, col]) => grad.addColorStop(o, col)); g.fillStyle = grad; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c) }
    const blending = dk ? THREE.AdditiveBlending : THREE.NormalBlending
    const sprite = (size, stops) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(stops), depthWrite: false, transparent: true, blending })); s.scale.set(size, size, 1); return s }
    const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.19, 0), new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0.1, flatShading: true, transparent: true, opacity: 0.92, emissiveIntensity: dk ? 1.1 : 0.7 }))
    const HALO = dk ? 1.1 : 1.4, POOL = dk ? 0.55 : 0.45
    const outer = sprite(HALO, [[0, '#ffffff50'], [0.3, '#ffffff20'], [1, '#ffffff00']])
    const inner = sprite(0.5, [[0, '#ffffffcc'], [0.4, '#ffffff33'], [1, '#ffffff00']])
    // Its light on the surfaces around it (poolShader), breathing with the halo.
    orb.userData.pool = { color: new THREE.Color(), k: POOL, add: dk ? 1 : 0 }
    const light = new THREE.PointLight(T.primary, dk ? 2.2 : 6, 3.4, 1.6)
    orb.add(outer, gem, inner, light)
    // The glows are flat and face the camera; drawn at the crystal's centre, the deck below cuts into them, and
    // the cut moves as it bobs. Each is drawn a little toward the camera instead, so only what's really in
    // front of the crystal (a wall, an arch) hides it.
    const toward = new THREE.Vector3(), at = new THREE.Vector3()
    const forward = (sprite, d) => (sprite.onBeforeRender = (r, sc, cam) => { at.setFromMatrixPosition(orb.matrixWorld); toward.setFromMatrixPosition(cam.matrixWorld).sub(at).normalize(); sprite.matrixWorld.setPosition(at.addScaledVector(toward, d)) })
    forward(outer, 0.5); forward(inner, 0.25)
    const white = new THREE.Color('#ffffff')
    orb.userData.setColor = orb.userData.tint = c => { const col = new THREE.Color(c); gem.material.color.copy(col).lerp(white, 0.35); gem.material.emissive.copy(col); outer.material.color.copy(col); light.color.copy(col); orb.userData.pool.color.copy(col) }
    orb.userData.spin = t => { gem.rotation.y = t * 0.6; gem.rotation.x = Math.sin(t * 0.4) * 0.4; const b = 1 + Math.sin(t * 2.1) * 0.06; outer.scale.setScalar(HALO * b); orb.userData.pool.k = POOL * b }
    orb.userData.isOrb = true
    orb.userData.setColor(T.primary); orb.userData.spin(0)
    return orb
  }

  function build() {
    const T = THEMES[theme]
    // With the bloom (dark), the scene renders to a linear target and color is converted at the end,
    // so the fog's background must be linear there; drawn straight to the canvas, it's sRGB.
    if (theme === 'dark') { const c = new THREE.Color(T.bg); U.uBg.value.set(c.r, c.g, c.b) } else U.uBg.value.copy(hex3(T.bg))
    scene = new THREE.Scene(); lightPools(scene)
    scene.background = new THREE.Color(T.bg)
    scene.add(new THREE.HemisphereLight(T.sky, T.ground, T.hemi))
    const sun = new THREE.DirectionalLight(T.sun, T.sunI)
    sun.position.set(-1.5, 10, 4.5)
    scene.add(sun)
    waypoints = []; items = []
    let cur = { x: 0, z: 0, y: 0 }, d = 0
    const fwd = () => (d === 0 ? [1, 0] : [0, 1]), back = () => (d === 0 ? [0, -1] : [-1, 0]), axis = () => (d === 0 ? 'x' : 'z')
    const at = (along, side = 0) => ({ x: cur.x + fwd()[0] * along + back()[0] * side, z: cur.z + fwd()[1] * along + back()[1] * side })
    const own = (item, ...meshes) => meshes.forEach(m => { m.userData.owner = item; item.parts.push(m); scene.add(m) })
    const wp = (x, y, z) => waypoints.push({ x, y: y + 0.55, z })
    function add(item) { item.parts = []; item.wp = waypoints.length; item.anim = () => {}; items.push(item); return item }
    /** A straight stretch from `from` to `to` cells along the walkway, `side` cells off it. */
    function span(item, from, to, side, top, depth = 1) { const c = at((from + to) / 2, side); own(item, profile(spanShape(to - from + 1, top), axis(), T.stone, c.x, c.z, depth)) }
    function walk(n, item) { span(item, 1, n, 0, cur.y); for (let i = 0; i < n; i++) { const p = at(1); cur.x = p.x; cur.z = p.z; wp(cur.x, cur.y, cur.z) } }
    /** Decks beside the walkway, so an item's structure stands on something. */
    function ledges(item, from, to, side = 1) { span(item, from, to, side, cur.y) }
    function stairs(n, drop, item, arcade = false) {
      const step = drop / (n * 2)
      for (let k = 1; k <= n; k++) {
        const p = at(k), top = cur.y - step * 2 * (k - 1)
        own(item, stairCell(p.x, p.z, top, step, axis(), T.stone, arcade && k % 2 === 0))
        const a = at(k - 0.25), b = at(k + 0.25)
        wp(a.x, top - step, a.z); wp(b.x, top - 2 * step, b.z)
      }
      const p = at(n); cur.x = p.x; cur.z = p.z; cur.y -= drop
    }
    const last = () => waypoints.length - 1
    /**
     * A trigger plate on the walkway at waypoint i. The orb rolls onto it; it presses and lights in
     * the step's color, and the step's mechanism runs. A dot beside it only when a check left
     * something to look at.
     */
    function trigger(item, i, color, status) {
      item.trigger = i; item.color = color // the orb takes on this color as it passes
      const w = waypoints[i], y = w.y - 0.55
      const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.04, 40), mat(T.stone)); pl.position.set(w.x, y + 0.02, w.z); own(item, pl)
      const lamp = status && new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), new THREE.MeshBasicMaterial({ color: T[status], transparent: true, opacity: 0 }))
      if (lamp) { lamp.position.set(w.x + 0.36, y + 0.1, w.z - 0.36); scene.add(lamp) }
      const prev = item.anim
      item.anim = k => { prev(k); const e = Math.min(1, k * 5); pl.position.y = y + 0.02 - 0.014 * e; tint(pl, color, e); if (lamp) lamp.material.opacity = e }
    }
    function gate(id, title, shape) {
      const g = add({ id, title, sub: 'Your approval', gate: true })
      const p = at(1); cur.x = p.x; cur.z = p.z
      const { mesh, height } = gateWall(cur.x, cur.z, cur.y, axis(), T.stone)
      own(g, mesh); wp(cur.x, cur.y, cur.z); g.trigger = last()
      // The symbol rises from the wall's top to hang a full unit clear of it.
      const e = emblem(shape), y0 = height + 0.3, y1 = height + 1.35
      e.rotation.y = Math.PI / 4; e.position.set(cur.x, y0, cur.z); e.visible = false; scene.add(e)
      stairs(2, DROP, g)
      walk(1, g)
      g.anim = k => {
        e.visible = k > 0; e.material.opacity = Math.min(1, k * 8)
        e.position.y = y0 + (y1 - y0) * (1 - (1 - k) ** 3)
        e.rotation.y = Math.PI / 4 - (1 - k) ** 4 * SPINS * Math.PI * 2
      }
      return g
    }

    const tint = (m, to, e) => { m.material.color.copy(m.userData.from ?? (m.userData.from = m.material.color.clone())).lerp(new THREE.Color(to), e); glow(m, e) }
    const stagger = (k, i, n, spread = 0.5) => { const kk = Math.min(1, Math.max(0, (k - (i / n) * spread) / (1 - spread))); return 1 - (1 - kk) ** 3 }

    // 1. Assess. The run arrives down a long stair out of the fog, onto a plaza where an
    // armillary (rings for measuring) turns its rings into place and takes on blue.
    const assess = add({ id: 'assess', title: 'Assess the project', sub: 'sistema.json, DECISIONS.md, AGENTS.md' })
    cur = { x: -16, z: 0, y: 7 }; d = 0
    stairs(14, 7, assess, true) // the arrival: an arcade, every other cell on an arch
    assess.start = assess.wp // the top of the stair, outside the view and deep in the fog
    own(assess, profile(spanShape(3, 0), 'x', T.stone, 0, 0, 3))
    wp(0, 0, 0); assess.arrive = waypoints.length - 1
    { const px = 0.55, pz = -0.75
      const ped = box(0.3, 0.42, 0.3, T.stone, px, 0.21, pz), foot = box(0.5, 0.08, 0.5, T.stone, px, 0.04, pz)
      const arm = new THREE.Group(); arm.position.set(px, 0.92, pz); scene.add(arm)
      const ring = r => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.032, 12, 64), mat(T.stone)); m.userData.owner = assess; assess.parts.push(m); arm.add(m); return m }
      const r1 = ring(0.42), r2 = ring(0.36), r3 = ring(0.3)
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), mat(T.stone)); arm.add(hub); hub.userData.owner = assess; assess.parts.push(hub)
      own(assess, ped, foot)
      assess.anim = k => {
        const e = stagger(k, 0, 1, 0)
        r1.rotation.set((1 - e) * Math.PI / 2, 0, 0); r2.rotation.set((1 - e) * Math.PI / 2, e * Math.PI / 2, 0); r3.rotation.set((1 - e) * Math.PI / 2 + e * 0.5, e * Math.PI / 4, e * 0.9)
        arm.rotation.y = (1 - e) * Math.PI * 2
        ;[r1, r2, r3, hub].forEach((m, i) => tint(m, DONE.survey, stagger(k, i, 4, 0.4)))
      } }
    trigger(assess, assess.arrive, DONE.survey)
    cur = { x: 1, z: 0, y: 0 }
    walk(5, assess)

    // 2. Visual direction: the walkway forks into three, one per option, each with a lantern. All three
    // light while the options are shown; the chosen one stays lit, and the others go dark and sink into the fog.
    const dir = add({ id: 'direction', title: 'Choose the visual direction', sub: 'visual-direction.html, specimen' })
    walk(1, dir)
    const dirT = last()
    { const jn = { ...cur }, y = cur.y
      const atJ = (along, side) => ({ x: jn.x + fwd()[0] * along + back()[0] * side, z: jn.z + fwd()[1] * along + back()[1] * side })
      const lantern = side => {
        const p = atJ(2, side + 0.36)
        const post = box(0.07, 0.62, 0.07, T.stone, p.x, y + 0.31, p.z), lamp = box(0.2, 0.2, 0.2, T.pane, p.x, y + 0.72, p.z)
        own(dir, post, lamp); return [post, lamp]
      }
      const sinking = [], lamps = [], mid = lantern(0)
      for (const side of [-2, 2]) {
        const a = atJ(0, side / 2), c = atJ(1.5, side)
        const arm = profile(spanShape(1, y), axis(), T.stone, a.x, a.z), path = profile(spanShape(4, y), axis(), T.stone, c.x, c.z)
        own(dir, arm, path)
        // Past its lantern, the path turns away from the middle and steps down out of view.
        const lat = axis() === 'x' ? 'z' : 'x', out = Math.sign(side), toward = (lat === 'z' ? back()[1] : back()[0]) * out
        for (let k = 1; k <= 10; k++) {
          const p = atJ(3, side + out * k), m = stairCell(p.x, p.z, y - 0.5 * (k - 1), 0.25, lat, T.stone)
          if (toward < 0) m.rotation.y = Math.PI // a stair cell steps down toward +u; turn it to step down outward
          own(dir, m); sinking.push(m)
        }
        const l = lantern(side)
        sinking.push(arm, path, ...l); lamps.push(l[1])
      }
      sinking.forEach(m => (m.userData.y0 = m.position.y))
      walk(5, dir)
      dir.anim = k => {
        const show = Math.min(1, k / 0.3), choose = Math.max(0, (k - 0.42) / 0.58), fall = choose ** 2.2
        ;[mid[1], ...lamps].forEach((l, i) => { const on = stagger(show, i, 3, 0.5) > 0.5 && !(i > 0 && choose > 0.1); l.material.color.set(on ? T.lit : T.pane); glow(l, on ? 1 : 0) })
        sinking.forEach(m => { m.position.y = m.userData.y0 - 11 * fall })
      } }
    trigger(dir, dirT, T.lit)
    walk(2, dir)

    gate('direction-approved', 'Direction approved', 'circle')
    d = 1

    // 3. DESIGN.md: the document's sections stack into a stele, each slab set down from above, in purple.
    const dmd = add({ id: 'design-md', title: 'Write DESIGN.md', sub: 'DESIGN.md: overview, colors, type, layout…' })
    walk(5, dmd)
    const dmdT = last() - 2, voiceT = last()
    { ledges(dmd, -3, -1)
      const p = at(-2, 1), y = cur.y
      const slabs = DONE.page.map((c, i) => { const m = box(0.62 - i * 0.04, 0.22, 0.62 - i * 0.04, T.stone, p.x, y + 0.11 + i * 0.24, p.z); m.userData.y = y + 0.11 + i * 0.24; own(dmd, m); return m })
      dmd.anim = k => slabs.forEach((m, i) => { const e = stagger(k, i, slabs.length, 0.7); m.visible = e > 0; m.position.y = m.userData.y + 1.6 * (1 - e); tint(m, DONE.page[i], Math.min(1, e * 1.4)) }) }

    // 4. Voice and tone (optional): a bell in a small frame on a spur; it swings and turns gold.
    const voice = add({ id: 'voice', title: 'Voice and tone', sub: 'Optional · VOICE_AND_TONE.md', optional: true })
    { const c = at(0, -1.5), b = at(0, -2), lat = axis() === 'x' ? 'z' : 'x', top = cur.y - 0.25
      own(voice, profile(spanShape(2, top), lat, T.stone, c.x, c.z))
      const [ax, az] = axis() === 'x' ? [1, 0] : [0, 1]
      const posts = [-0.3, 0.3].map(o => box(0.08, 0.9, 0.08, T.stone, b.x + ax * o, top + 0.45, b.z + az * o))
      const beam = box(ax ? 0.7 : 0.1, 0.08, az ? 0.7 : 0.1, T.stone, b.x, top + 0.92, b.z)
      const pivot = new THREE.Group(); pivot.position.set(b.x, top + 0.88, b.z)
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.19, 0.3, 24, 1, true), mat(T.stone, { side: THREE.DoubleSide }))
      bell.position.y = -0.2; pivot.add(bell); bell.userData.owner = voice; voice.parts.push(bell); scene.add(pivot)
      own(voice, ...posts, beam)
      voice.anim = k => { const e = stagger(k, 0, 1, 0); tint(bell, DONE.bell, e); const swing = Math.sin(k * Math.PI * 4) * (1 - k) * 0.5; if (ax) pivot.rotation.x = swing; else pivot.rotation.z = swing } }
    trigger(dmd, dmdT, DONE.page[2])
    trigger(voice, voiceT, DONE.bell)
    walk(2, voice)

    // 5. Color: raised neutral columns slide down, one after another, taking the ramp's stops (D61).
    const color = add({ id: 'color', title: 'Generate the color scheme', sub: 'palette.json, color.json, color.dark.json' })
    const colorT = last()
    { const cols = [], y0 = cur.y, stone = new THREE.Color(T.stone), h = y0 - BASE
      const N = RAMP.length, w = 3 / N
      for (let i = 0; i < N; i++) {
        const p = at(0.5 + w / 2 + i * w)
        const m = box(axis() === 'x' ? w : 1, h, axis() === 'z' ? w : 1, T.stone, p.x, y0 - h / 2, p.z)
        own(color, m); cols.push(m)
        wp(p.x, y0 - (DROP / N) * (i + 1), p.z)
      }
      const p = at(3); cur.x = p.x; cur.z = p.z; cur.y -= DROP
      color.anim = k => cols.forEach((m, i) => {
        if (!m) return
        const kk = Math.min(1, Math.max(0, k * 1.9 - i * (0.9 / cols.length))), e = kk < 0.5 ? 4 * kk ** 3 : 1 - (-2 * kk + 2) ** 3 / 2
        m.position.y = y0 - h / 2 - (DROP / cols.length) * (i + 1) * e
        m.material.color.copy(stone).lerp(new THREE.Color(RAMP[i]), e); glow(m, e)
      }) }
    trigger(color, colorT, RAMP[8]); color.blocks = true
    walk(3, color)
    d = 0

    // 6. Type scale: slabs rise, each taller by the scale's ratio, and darken to ink.
    const type = add({ id: 'type', title: 'Build the type scale', sub: 'typography.json' })
    walk(5, type)
    const typeT = last() - 2
    { ledges(type, -3, -1)
      const y = cur.y
      const slabs = DONE.teal.map((c, i) => { const p = at(-3.2 + i * 0.55, 1); const h = 0.22 * 1.25 ** (i * 1.7); const s = box(0.4, h, 0.6, T.stone, p.x, y + h / 2, p.z); s.userData.h = h; own(type, s); return s })
      type.anim = k => slabs.forEach((s, i) => { const e = stagger(k, i, slabs.length); s.scale.y = Math.max(e, 0.001); s.position.y = y + (s.userData.h * e) / 2; tint(s, DONE.teal[i], e) }) }
    trigger(type, typeT, DONE.teal[2])

    // 7. Shape: four blocks on the deck, each rounder at the corners, turn a quarter and take on clay.
    const shape = add({ id: 'shape', title: 'Set shape and elevation', sub: 'shape.json' })
    walk(3, shape)
    const shapeT = last() - 1
    { ledges(shape, -2, -1)
      const y = cur.y
      const blocks = [0, 0.06, 0.12, 0.19].map((r, i) => {
        const s = new THREE.Shape(), w = 0.19
        s.moveTo(-w + r, -w); s.lineTo(w - r, -w); s.quadraticCurveTo(w, -w, w, -w + r); s.lineTo(w, w - r); s.quadraticCurveTo(w, w, w - r, w); s.lineTo(-w + r, w); s.quadraticCurveTo(-w, w, -w, w - r); s.lineTo(-w, -w + r); s.quadraticCurveTo(-w, -w, -w + r, -w)
        const g = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: false, curveSegments: 12 }); g.rotateX(-Math.PI / 2)
        const m = new THREE.Mesh(g, mat(T.stone)); const p = at(-2.25 + (i % 2) * 0.5, 1 + (Math.floor(i / 2) - 0.5) * 0.5)
        m.position.set(p.x, y, p.z); own(shape, m); return m
      })
      shape.anim = k => blocks.forEach((m, i) => { const e = stagger(k, i, blocks.length); m.rotation.y = (Math.PI / 2) * e; tint(m, DONE.clay[i], e) }) }
    trigger(shape, shapeT, DONE.clay[2])
    walk(2, shape)
    d = 1

    // 8. Spacing: a frame of two tracks joined at the top; bars stacked at its foot slide up to the spacing scale, turning sage.
    const spacing = add({ id: 'spacing', title: 'Set the spacing scale', sub: 'spacing.json' })
    walk(5, spacing)
    const spacingT = last() - 2
    { ledges(spacing, -3, -1)
      const y = cur.y, f = fwd().slice(), c = at(-2, 1), H = 1.9, half = 0.42
      const along = (l, w) => [f[0] ? l : w, f[1] ? l : w] // sizes along the walkway and across it
      const post = o => { const [sx, sz] = along(0.08, 0.08); return box(sx, H, sz, T.stone, c.x + f[0] * o, y + H / 2, c.z + f[1] * o) }
      const [bx, bz] = along(2 * half + 0.08, 0.08)
      own(spacing, post(-half), post(half), box(bx, 0.08, bz, T.stone, c.x, y + H - 0.04, c.z))
      const GAPS = [0.07, 0.18, 0.36, 0.65], bars = []
      let top = 0.12
      for (let i = 0; i < 5; i++) { const [sx, sz] = along(2 * half - 0.08, 0.16), m = box(sx, 0.07, sz, T.stone, c.x, 0, c.z); m.userData.y0 = y + 0.035 + i * 0.07; m.userData.y1 = y + top + 0.035; top += 0.07 + (GAPS[i] ?? 0); own(spacing, m); bars.push(m) }
      // The top bar leaves first, so no bar passes another.
      spacing.anim = k => bars.forEach((m, i) => { const e = stagger(k, bars.length - 1 - i, bars.length); m.position.y = m.userData.y0 + (m.userData.y1 - m.userData.y0) * e; tint(m, DONE.sage[i], e) }) }
    trigger(spacing, spacingT, DONE.sage[2])
    walk(1, spacing)

    // 9. Token build: a column of five bands on a ledge lights from the bottom up, one band in the color of
    // each foundation it compiles. Then the bridge slides into the gap, joining the foundations to what follows.
    const tok = add({ id: 'pipeline', title: 'Compile the tokens', sub: 'style-dictionary.config.mjs, compiled CSS' })
    const BANDS = [DONE.page[3], RAMP[7], DONE.teal[2], DONE.clay[2], DONE.sage[2]] // DESIGN.md, color, type, shape, spacing
    const column = (cx, cz, y, sc) => BANDS.map((c, i) => box(0.56 * sc, 0.23 * sc, 0.56 * sc, T.stone, cx, y + (0.115 + i * 0.25) * sc, cz))
    walk(3, tok)
    const tokT = last() - 1
    { ledges(tok, -2, 0)
      const p = at(-1, 1), y = cur.y
      const bands = column(p.x, p.z, y, 1), cap = box(0.66, 0.1, 0.66, T.stone, p.x, y + 1.3, p.z)
      own(tok, ...bands, cap)
      const mid = at(1), side = [-back()[0], -back()[1]]
      const bridge = profile(archShape(y), axis(), T.stone, mid.x, mid.z); own(tok, bridge)
      tok.anim = k => {
        bands.forEach((b, i) => tint(b, BANDS[i], stagger(Math.min(1, k * 1.6), i, bands.length, 0.6)))
        const e = 1 - (1 - Math.max(0, Math.min(1, (k - 0.55) / 0.45))) ** 3
        bridge.position.x = mid.x + side[0] * 2.2 * (1 - e); bridge.position.z = mid.z + side[1] * 2.2 * (1 - e)
      }
      cur.x = mid.x; cur.z = mid.z; wp(mid.x, y, mid.z) }
    trigger(tok, tokT, DONE.build); tok.blocks = true
    walk(2, tok)

    // 10. Figma (optional): a spur on the open side to a smaller twin of the build's column, the same tokens
    // in the design tool. Its bands spin in turn and take on the same colors.
    const figma = add({ id: 'figma', title: 'Set up Figma', sub: 'Optional · Figma variables', optional: true })
    walk(2, figma)
    const figT = last()
    { const lat = axis() === 'x' ? 'z' : 'x', top = cur.y - 0.25, c = at(0, -1.5), end = at(0, -2)
      const spur = profile(spanShape(2, top), lat, T.stone, c.x, c.z)
      const bands = column(end.x, end.z, top, 0.72), cap = box(0.5, 0.08, 0.5, T.stone, end.x, top + 0.94, end.z)
      own(figma, spur, ...bands, cap)
      // The twin takes on the colors, then the spur descends away into the fog: the tokens now live in Figma.
      const away = [spur, ...bands, cap]; away.forEach(m => (m.userData.y0 = m.position.y))
      figma.anim = k => {
        const c = Math.min(1, k / 0.55), fall = Math.max(0, (k - 0.62) / 0.38) ** 2.2
        bands.forEach((b, i) => { const e = stagger(c, i, bands.length, 0.6); b.rotation.y = e * Math.PI * 2; tint(b, BANDS[i], e) })
        away.forEach(m => (m.position.y = m.userData.y0 - 11 * fall))
      } }
    trigger(figma, figT, DONE.figma)
    walk(3, figma)

    gate('foundations-approved', 'Foundations approved', 'square')

    // 11. The end of the run: a longer way down to the right, a turn back to the left, and a platform
    // where the system's mark rises. Nothing continues past it.
    const fin = add({ id: 'finale', title: 'The system in your app', sub: 'token-check.html', finale: true })
    d = 0
    walk(5, fin)
    d = 1
    walk(3, fin)
    { const c = at(2)
      // An arch through each face of the platform: corner piers, an arch cell on each side, and the
      // crown of the crossing at the center.
      for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) {
        const x = c.x + i, z = c.z + j, top = cur.y
        if (i && j) own(fin, box(1, top - BASE, 1, T.stone, x, (top + BASE) / 2, z))
        else if (!i && !j) own(fin, box(1, 0.7, 1, T.stone, x, top - 0.35, z))
        else own(fin, profile(archShape(top), i ? 'z' : 'x', T.stone, x, z))
      }
      // A round dais in two levels, like the activators along the way.
      const disc = (r, h, y) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 56), mat(T.stone)); m.position.set(c.x, y, c.z); return m }
      const dais = disc(0.7, 0.25, cur.y + 0.125), dais2 = disc(0.45, 0.2, cur.y + 0.35)
      own(fin, dais, dais2); fin.color = T.lit
      const a1 = at(1); wp(a1.x, cur.y, a1.z); wp(c.x, cur.y + 0.45, c.z)
      fin.end = waypoints.length - 1; fin.trigger = fin.end
      // Full size from the start (no scaling).
      const mark = logoMark(), top = cur.y + 0.45, y0 = top + 2.0, y1 = top + 2.35 // a short rise: it appears nearly at its height
      mark.scale.setScalar(0.8)
      mark.position.set(c.x, y0, c.z); mark.rotation.y = Math.PI / 4; mark.visible = false; scene.add(mark)
      const mats = []; mark.traverse(o => o.material && mats.push(o.material))
      fin.anim = k => {
        const e = 1 - (1 - k) ** 3
        mark.visible = k > 0; mats.forEach(m => (m.opacity = Math.min(1, k * 8)))
        mark.position.y = y0 + (y1 - y0) * e
        mark.rotation.y = Math.PI / 4 - (1 - k) ** 4 * SPINS * Math.PI * 2
        tint(dais2, T.lit, e)
      }

      // 12. Patterns (optional): columns rise out of the fog around the platform, a unit clear of it and
      // of the path, and a finial in one of the foundations' colors comes up out of each: components
      // built on the system. The orb stays on the dais.
      const pat = add({ id: 'patterns', title: 'Build the core components', sub: 'Optional · components, page examples', optional: true, after: true })
      pat.trigger = fin.end
      // Mostly to the sides and behind; the few in front stand low, so the platform's arches stay in view.
    // Three levels, by where a column stands: behind the platform half a unit below it, to the sides
    // one unit, in front two and a half, so the arches stay in view.
      const SPOTS = [[3, -1, -1], [2, -3, -1], [4, -4, -1], [-3, 1, -1], [-4, 3, -1], [-2, 4, -1], [-3, -2, -0.5], [-2, -4, -0.5], [3, 2, -2.5], [1, 4, -2.5], [5, 0, -2.5]]
      const FIN = [DONE.page[2], RAMP[8], DONE.teal[2], DONE.clay[2], DONE.sage[2], DONE.bell, DONE.build]
      const finial = i => {
        const g = [() => new THREE.SphereGeometry(0.2, 28, 20), () => new THREE.BoxGeometry(0.3, 0.3, 0.3).rotateY(Math.PI / 4), () => new THREE.ConeGeometry(0.22, 0.42, 32), () => new THREE.TorusGeometry(0.15, 0.065, 16, 40).rotateY(Math.PI / 4)][i % 4]()
        return new THREE.Mesh(g, mat(T.stone))
      }
      // An opening in a column's top: it opens, the finial rises through it, and it closes behind.
      const hole = () => { const g = new THREE.CircleGeometry(0.3, 40); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat('#000000', { emissive: theme === 'dark' ? '#090b0e' : '#6c7586', ei: 1 })); m.visible = false; return m }
      const cols = SPOTS.map(([dx, dz, off], i) => {
        const top = cur.y + off, h = top - BASE, col = box(1, h, 1, T.stone, c.x + dx, BASE + h / 2, c.z + dz)
        const f = finial(i), hl = hole(); col.add(f, hl); f.userData.owner = pat; pat.parts.push(f); own(pat, col)
        f.geometry.computeBoundingBox()
        return { col, f, hl, ext: -f.geometry.boundingBox.min.y, y: col.position.y, h, color: FIN[i % FIN.length] }
      })
      pat.anim = k => cols.forEach((o, i) => {
        const e = stagger(Math.min(1, k * 1.4), i, cols.length, 0.6), f = Math.max(0, Math.min(1, ((k - 0.4) / 0.6) * 1.6 - (i / cols.length) * 0.6))
        o.col.position.y = o.y - 9 * (1 - e)
        const ez = t => 1 - (1 - Math.max(0, Math.min(1, t))) ** 3
        const open = ez(f / 0.25), rise = ez((f - 0.2) / 0.55), close = ez((f - 0.75) / 0.25), sc = open * (1 - close)
        o.hl.visible = sc > 0.01; o.hl.scale.setScalar(Math.max(sc, 0.01)); o.hl.position.y = o.h / 2 + 0.004
        o.f.visible = rise > 0; o.f.position.y = o.h / 2 - o.ext - 0.05 + (2 * o.ext + 0.054) * rise // up through the opening, to sit on the top
        tint(o.f, o.color, rise)
      }) }

    orb = crystalOrb(T, theme === 'dark')
    orbColor.set(orbTarget()); orb.userData.tint(orbColor)
    scene.add(orb)

    sceneBox = new THREE.Box3()
    for (const w of waypoints) sceneBox.expandByPoint(new THREE.Vector3(w.x, w.y, w.z))
    sceneBox.max.y += 2.5; sceneBox.min.y -= 1
    composer = null
    resize()
    if (theme === 'dark') {
      composer = new EffectComposer(renderer)
      composer.addPass(new RenderPass(scene, camera))
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(renderer.domElement.width, renderer.domElement.height), 0.4, 0.45, 0.32))
      composer.addPass(new OutputPass())
      composer.setSize(canvas.clientWidth, canvas.clientHeight)
    }
  }

  // ─── camera: a fixed view that eases after the orb ──────────────────────────
  const view = { target: new THREE.Vector3() }
  const OFFSET = new THREE.Vector3(40, 34, 40)
  /** Fit the canvas to its box. The focus sits `offset` of the half-width right of center, clear of text on the left, and `offsetY` of the half-height above it. */
  function resize() {
    const box = canvas.parentElement, w = Math.max(1, box.clientWidth), h = Math.max(1, box.clientHeight)
    renderer.setSize(w, h, false)
    composer?.setSize(w, h)
    const hw = (VIEW * w / h) / 2, off = hw * (opts.offset?.() ?? 0)
    camera = camera || new THREE.OrthographicCamera()
    // `offsetY` raises the focus above center by that fraction of the half-height (phones, where the text sits at the bottom).
    const offY = (VIEW / 2) * (opts.offsetY?.() ?? 0)
    camera.left = -hw - off; camera.right = hw - off; camera.top = VIEW / 2 - offY; camera.bottom = -VIEW / 2 - offY
    camera.near = 0.1; camera.far = 500
    camera.updateProjectionMatrix()
  }
  function placeCamera() { camera.position.copy(view.target).add(OFFSET); camera.lookAt(view.target) }

  // ─── motion: the orb and the scenery move separately ────────────────────────
  // The orb travels the path toward a stopping point (where the step buttons or the scroll put it),
  // easing in, holding a constant speed through bends, and easing out; a new stopping point redirects
  // it at once. Each structure plays its mechanism on its own clock when the orb passes its trigger,
  // and plays it back when the orb passes back. The orb waits only where the path is missing until a
  // mechanism finishes: the color stairway and the build's bridge.
  const SPEED = 1.5                 // everything half again as fast as the first studies
  const VMAX = 3 * SPEED, ACC = 7   // the orb's top speed (units/s) and how quickly it gets there or stops
  let goal = 0, sOrb = 0, vOrb = 0, cum = [0], last = performance.now(), clock = 0, visible = true
  /** The stop the orb last came to rest at (-1 while it moves); `onSettle` hears each change. */
  let settledAt = null
  const orbBase = new THREE.Vector3()
  let orbF = 0 // the orb's place along the waypoints
  const N = () => LAST() + 1
  const ANIM_MS = it => (it.finale ? 4200 : it.id === 'patterns' ? 3800 : it.gate ? 3400 : it.id === 'color' ? 2400 : it.id === 'direction' || it.id === 'figma' ? 2600 : 1300) / SPEED
  function pathPoint(f) { const i = Math.min(Math.floor(f), waypoints.length - 1), t = f - i, a = waypoints[i], b = waypoints[Math.min(i + 1, waypoints.length - 1)]; return new THREE.Vector3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t) }
  /** Distance along the path at each waypoint. */
  function prepare() {
    cum = [0]
    for (let i = 1; i < waypoints.length; i++) cum.push(cum[i - 1] + pathPoint(i - 1).distanceTo(pathPoint(i)))
    items.forEach(it => { it.a = it.a ?? 0 })
  }
  function fAt(s) {
    let lo = 0, hi = cum.length - 1
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m }
    return lo + Math.min(1, Math.max(0, (s - cum[lo]) / (cum[hi] - cum[lo] || 1)))
  }
  const sStop = p => cum[stopFor(p)]
  function setGoal(g) { goal = Math.max(0, Math.min(N(), g)) }
  function step(dt) {
    // Where the orb is headed: its stopping point, unless a mechanism it has reached isn't finished yet.
    let target = sStop(goal)
    for (const it of items) if (it.blocks && it.a < 1 && sOrb >= cum[it.trigger] - 1e-3 && target > cum[it.trigger]) target = Math.min(target, cum[it.trigger])
    const d = target - sOrb
    if (reduce) { sOrb = target; vOrb = 0 }
    else {
      const want = Math.sign(d) * Math.min(VMAX * (Math.abs(d) > 10 ? 1.5 : 1), Math.sqrt(2 * ACC * Math.abs(d)))
      const dv = want - vOrb
      vOrb += Math.sign(dv) * Math.min(Math.abs(dv), ACC * 1.6 * dt)
      sOrb += vOrb * dt
      if (Math.abs(target - sOrb) < 2e-3 && Math.abs(vOrb) < 0.08) { sOrb = target; vOrb = 0 }
    }
    orbF = fAt(sOrb); orbBase.copy(pathPoint(orbF))
    const at = vOrb === 0 && Math.abs(sOrb - sStop(goal)) < 1e-3 ? goal : -1
    if (at !== settledAt) { settledAt = at; opts.onSettle?.(at) }
    let p = 0
    for (const it of items) {
      const on = passed(it), want = on ? 1 : 0
      if (on) p++
      it.a = reduce ? want : it.a + Math.sign(want - it.a) * Math.min(Math.abs(want - it.a), (dt * 1000) / ANIM_MS(it))
      it.anim(it.a)
    }
    if (p !== progress) { progress = p; opts.onProgress?.(p) }
    // The orb eases to the color of the last activator it passed.
    orbColor.lerp(new THREE.Color(orbTarget()), reduce ? 1 : 1 - Math.exp(-dt * 5)); orb.userData.tint(orbColor)
  }
  /** Whether the orb has set a step off. Patterns shares the finale's spot, so it waits for its own stop too. */
  function passed(it) { return sOrb >= cum[it.trigger] - 1e-3 && (!it.after || goal > items.indexOf(it)) }
  const orbColor = new THREE.Color()
  function orbTarget() { let c = THEMES[theme].primary; for (const it of items) if (it.color && passed(it)) c = it.color; return c }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt
    step(dt)
    // The view eases after the orb (holding on the first platform until the orb leaves it).
    view.target.lerp(cameraGoal(), reduce ? 1 : 1 - Math.exp(-dt * 2.6 * SPEED))
    U.uFocus.value.copy(view.target) // the fog is centered on the view, not the orb
    orb.position.copy(orbBase)
    orb.userData.spin(clock)
    if (!reduce) orb.position.y += Math.sin(clock * 1.7) * 0.07 + Math.sin(clock * 0.9) * 0.03
    placeCamera()
    composer ? composer.render() : renderer.render(scene, camera)
    if (visible && !stopped) requestAnimationFrame(frame)
  }
  const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !stopped) { last = performance.now(); requestAnimationFrame(frame) } })
  io.observe(canvas)
  /** The view holds on the first platform until the orb walks off it. */
  function cameraGoal() { const a = items[0].arrive; return orbF <= a ? pathPoint(a) : orbBase }

  // ─── state ───────────────────────────────────────────────────────────────────
  let progress = 0, stopped = false
  const LAST = () => items.length - 1
  /** Where the orb stops for step p: on the trigger of the step before; at first, the top of the stair. */
  const stopFor = p => (p === 0 ? items[0].start : items[Math.min(p, LAST() + 1) - 1].trigger)
  /** Draw step p at once: everything before it finished, the orb on its stop. */
  function jumpTo(p) {
    setGoal(p); sOrb = sStop(goal); vOrb = 0
    items.forEach(it => { it.a = passed(it) ? 1 : 0 })
    const keep = reduce; reduce = true; step(0); reduce = keep
    view.target.copy(cameraGoal()); U.uFocus.value.copy(view.target)
  }


  build(); prepare(); jumpTo(opts.goal ?? 0)
  requestAnimationFrame(frame)
  return {
    setGoal,
    jumpTo,
    resize,
    setTheme(t) { if (t === theme) return; theme = t; build(); prepare(); jumpTo(goal) },
    setReduce(b) { reduce = !!b },
    dispose() { stopped = true; io.disconnect(); composer?.dispose?.(); renderer.dispose() },
    ids: () => items.map(it => it.id),
    /** Where an item's activator plate is on screen, in CSS pixels from the canvas's top left, with the camera as it is now. */
    screenOf(id) {
      const it = items.find(i => i.id === id), w = it && waypoints[it.trigger]
      if (!w) return null
      placeCamera(); camera.updateMatrixWorld()
      const v = new THREE.Vector3(w.x, w.y - 0.55, w.z).project(camera)
      return { x: ((v.x + 1) / 2) * canvas.clientWidth, y: ((1 - v.y) / 2) * canvas.clientHeight }
    },
  }
}
