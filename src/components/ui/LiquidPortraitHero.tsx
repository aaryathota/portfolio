// Adapted from "Ember Portrait Hero" on 21st.dev (pasted by the owner).
// Kept: the full-bleed subject under a small WebGL fluid simulation, the
// curtain reveal, line-mask statement, slow parallax and the running band.
// Changed: no own nav bar (the site nav owns that), the project's fonts and
// tokens instead of new font packages, Aarya's real copy and WhatsApp CTA, a
// focus point so a portrait-format photo can stand in until the landscape
// portrait exists, and the simulation pauses while off-screen.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

// Strength of the distortion (0 to 100) and radius of the pointer in pixels.
const INTENSITY = 42
const CURSOR_SIZE = 60

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")"

// --- Shaders of the fluid simulation ---------------------------------------

const VERT = `
precision highp float;
attribute vec2 a_position;
uniform vec2 u_texel;
varying vec2 vUv, vL, vR, vT, vB;
void main () {
  vUv = .5 * (a_position + 1.);
  vL = vUv - vec2(u_texel.x, 0.);
  vR = vUv + vec2(u_texel.x, 0.);
  vT = vUv + vec2(0., u_texel.y);
  vB = vUv - vec2(0., u_texel.y);
  gl_Position = vec4(a_position, 0., 1.);
}`

const F_ADVECT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D u_velocity, u_input;
uniform vec2 u_texel, u_out_texel;
uniform float u_dt, u_dissipation;
vec4 bilerp (sampler2D s, vec2 uv, vec2 ts) {
  vec2 st = uv / ts - .5;
  vec2 i = floor(st); vec2 f = fract(st);
  vec4 a = texture2D(s, (i + vec2(.5,.5)) * ts);
  vec4 b = texture2D(s, (i + vec2(1.5,.5)) * ts);
  vec4 c = texture2D(s, (i + vec2(.5,1.5)) * ts);
  vec4 d = texture2D(s, (i + vec2(1.5,1.5)) * ts);
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
void main () {
  vec2 coord = vUv - u_dt * bilerp(u_velocity, vUv, u_texel).xy * u_texel;
  gl_FragColor = u_dissipation * bilerp(u_input, coord, u_out_texel);
}`

const F_DIVERGENCE = `
precision highp float;
varying vec2 vL, vR, vT, vB;
uniform sampler2D u_velocity;
void main () {
  float L = texture2D(u_velocity, vL).x;
  float R = texture2D(u_velocity, vR).x;
  float T = texture2D(u_velocity, vT).y;
  float B = texture2D(u_velocity, vB).y;
  gl_FragColor = vec4(.25 * (R - L + T - B), 0., 0., 1.);
}`

const F_PRESSURE = `
precision highp float;
varying vec2 vUv, vL, vR, vT, vB;
uniform sampler2D u_pressure, u_divergence;
void main () {
  float L = texture2D(u_pressure, vL).x;
  float R = texture2D(u_pressure, vR).x;
  float T = texture2D(u_pressure, vT).x;
  float B = texture2D(u_pressure, vB).x;
  float div = texture2D(u_divergence, vUv).x;
  gl_FragColor = vec4((L + R + B + T - div) * .25, 0., 0., 1.);
}`

const F_GRADIENT = `
precision highp float;
varying vec2 vUv, vL, vR, vT, vB;
uniform sampler2D u_pressure, u_velocity;
void main () {
  float L = texture2D(u_pressure, vL).x;
  float R = texture2D(u_pressure, vR).x;
  float T = texture2D(u_pressure, vT).x;
  float B = texture2D(u_pressure, vB).x;
  vec2 v = texture2D(u_velocity, vUv).xy - vec2(R - L, T - B);
  gl_FragColor = vec4(v, 0., 1.);
}`

const F_SPLAT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D u_input;
uniform float u_ratio, u_size;
uniform vec3 u_value;
uniform vec2 u_point;
void main () {
  vec2 p = vUv - u_point;
  p.x *= u_ratio;
  vec3 splat = .6 * pow(2., -dot(p, p) / u_size) * u_value;
  gl_FragColor = vec4(texture2D(u_input, vUv).xyz + splat, 1.);
}`

/* Output: the image fills the surface like object-cover (with an
   object-position focus) and is displaced along the current. */
const F_OUTPUT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D u_output, u_velocity, u_image;
uniform float u_ratio, u_img_ratio, u_power;
uniform vec2 u_focus;
void main () {
  float offset = texture2D(u_output, vUv).r;
  vec2 velocity = texture2D(u_velocity, vUv).xy + .001;

  vec2 f = vec2(1.);
  if (u_ratio > u_img_ratio) f.y = u_img_ratio / u_ratio;
  else f.x = u_ratio / u_img_ratio;
  vec2 uv;
  uv.x = (vUv.x - .5) * f.x + (u_focus.x * (1. - f.x) + f.x * .5);
  uv.y = (vUv.y - .5) * f.y + 1. - (u_focus.y * (1. - f.y) + f.y * .5);

  uv -= 2. * u_power * normalize(velocity) * offset;
  vec2 c = clamp(uv, 0., 1.);
  gl_FragColor = vec4(texture2D(u_image, vec2(c.x, 1. - c.y)).rgb, 1.);
}`

export type PortraitSource = { src: string; focus: [number, number] }

function LiquidStage({ source, alt, reduced }: { source: PortraitSource; alt: string; reduced: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  /* The <img> only steps back once the simulation has really drawn a frame.
     Without WebGL (or float textures, common on phones) it simply stays. */
  const [live, setLive] = useState(false)

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    if (!box || !canvas || reduced) return
    const gl = canvas.getContext('webgl', { alpha: true }) as WebGLRenderingContext | null
    if (!gl) return
    if (!gl.getExtension('OES_texture_float') || !gl.getExtension('OES_texture_float_linear')) return
    gl.getExtension('WEBGL_color_buffer_float')
    let valid = true
    gl.clearColor(0, 0, 0, 0)

    const power = INTENSITY / 100
    const cursorPower = 5 + (power - 0.1) * 50

    const shaders: WebGLShader[] = []
    const programs: WebGLProgram[] = []
    const compile = (src: string, type: number) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      shaders.push(sh)
      return sh
    }
    const build = (fs: string) => {
      const p = gl.createProgram()!
      programs.push(p)
      gl.attachShader(p, compile(VERT, gl.VERTEX_SHADER))
      gl.attachShader(p, compile(fs, gl.FRAGMENT_SHADER))
      gl.bindAttribLocation(p, 0, 'a_position')
      gl.linkProgram(p)
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) valid = false
      const u: Record<string, WebGLUniformLocation | null> = {}
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number
      for (let i = 0; i < n; i++) {
        const a = gl.getActiveUniform(p, i)
        if (a) u[a.name] = gl.getUniformLocation(p, a.name)
      }
      return { p, u }
    }

    const quad = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW)
    const idx = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.enableVertexAttribArray(0)

    type Target = { fbo: WebGLFramebuffer; tex: WebGLTexture; w: number; h: number; attach: (i: number) => number }
    let targets: Target[] = []
    const makeTarget = (w: number, h: number): Target => {
      const tex = gl.createTexture()!
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.FLOAT, null)
      const fbo = gl.createFramebuffer()!
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) valid = false
      gl.viewport(0, 0, w, h)
      gl.clear(gl.COLOR_BUFFER_BIT)
      const t: Target = {
        fbo,
        tex,
        w,
        h,
        attach(i: number) {
          gl.activeTexture(gl.TEXTURE0 + i)
          gl.bindTexture(gl.TEXTURE_2D, tex)
          return i
        },
      }
      targets.push(t)
      return t
    }
    const makePair = (w: number, h: number) => {
      let a = makeTarget(w, h)
      let b = makeTarget(w, h)
      return {
        tx: 1 / w,
        ty: 1 / h,
        read: () => a,
        write: () => b,
        swap() {
          const t = a
          a = b
          b = t
        },
      }
    }
    const blit = (target?: Target) => {
      if (target) {
        gl.viewport(0, 0, target.w, target.h)
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo)
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0)
    }

    const splat = build(F_SPLAT)
    const diverge = build(F_DIVERGENCE)
    const pressureP = build(F_PRESSURE)
    const gradient = build(F_GRADIENT)
    const advect = build(F_ADVECT)
    const display = build(F_OUTPUT)

    const freeTargets = () => {
      targets.forEach((t) => {
        gl.deleteFramebuffer(t.fbo)
        gl.deleteTexture(t.tex)
      })
      targets = []
    }
    let color = makePair(2, 2)
    let velocity = makePair(2, 2)
    let divergence = makeTarget(2, 2)
    let pressure = makePair(2, 2)

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const w = box.clientWidth || 400
      const h = box.clientHeight || 400
      canvas.width = Math.max(2, Math.round(w * dpr))
      canvas.height = Math.max(2, Math.round(h * dpr))
      const base = 200
      freeTargets()
      const fw = Math.max(8, Math.round(base * (w / h)))
      color = makePair(fw, base)
      velocity = makePair(fw, base)
      divergence = makeTarget(fw, base)
      pressure = makePair(fw, base)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(box)

    /* Listened to on the window: the statement and band sit above the surface
       and would otherwise swallow the events. Position decides instead. */
    const pointer = { x: 0, y: 0, dx: 0, dy: 0, moved: false }
    let inside = false
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (!(x >= 0 && y >= 0 && x <= r.width && y <= r.height)) {
        inside = false
        pointer.moved = false
        return
      }
      if (!inside) {
        inside = true
        pointer.x = x
        pointer.y = y
        return
      }
      pointer.dx = 6 * (x - pointer.x)
      pointer.dy = 6 * (y - pointer.y)
      pointer.x = x
      pointer.y = y
      pointer.moved = true
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let imageTex: WebGLTexture | null = null
    let imgRatio = 1
    const img = new Image()
    img.onload = () => {
      imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight)
      imageTex = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, imageTex)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    }
    img.src = source.src

    let raf = 0
    let visible = true
    let displayed = false
    let lost = false
    const onLost = (e: Event) => {
      e.preventDefault()
      lost = true
      cancelAnimationFrame(raf)
      setLive(false)
    }
    canvas.addEventListener('webglcontextlost', onLost)
    const dt = 1 / 60
    const frame = () => {
      if (lost || !valid) {
        setLive(false)
        return
      }
      if (!visible) return
      if (!imageTex) {
        raf = requestAnimationFrame(frame)
        return
      }
      const ratio = box.clientWidth / Math.max(1, box.clientHeight)

      if (pointer.moved) {
        pointer.moved = false
        const u = pointer.x / Math.max(1, box.clientWidth)
        const v = 1 - pointer.y / Math.max(1, box.clientHeight)
        const rr = CURSOR_SIZE / Math.max(1, box.clientHeight)

        gl.useProgram(splat.p)
        gl.uniform1f(splat.u.u_ratio, ratio)
        gl.uniform2f(splat.u.u_point, u, v)
        gl.uniform1f(splat.u.u_size, rr * rr)
        gl.uniform1i(splat.u.u_input, velocity.read().attach(1))
        gl.uniform3f(splat.u.u_value, pointer.dx, -pointer.dy, 0)
        blit(velocity.write())
        velocity.swap()

        gl.uniform1i(splat.u.u_input, color.read().attach(1))
        gl.uniform3f(splat.u.u_value, cursorPower * 0.001, 0, 0)
        blit(color.write())
        color.swap()
      }

      gl.useProgram(diverge.p)
      gl.uniform2f(diverge.u.u_texel, velocity.tx, velocity.ty)
      gl.uniform1i(diverge.u.u_velocity, velocity.read().attach(1))
      blit(divergence)

      gl.useProgram(pressureP.p)
      gl.uniform2f(pressureP.u.u_texel, velocity.tx, velocity.ty)
      gl.uniform1i(pressureP.u.u_divergence, divergence.attach(1))
      for (let i = 0; i < 10; i++) {
        gl.uniform1i(pressureP.u.u_pressure, pressure.read().attach(2))
        blit(pressure.write())
        pressure.swap()
      }

      gl.useProgram(gradient.p)
      gl.uniform2f(gradient.u.u_texel, velocity.tx, velocity.ty)
      gl.uniform1i(gradient.u.u_pressure, pressure.read().attach(1))
      gl.uniform1i(gradient.u.u_velocity, velocity.read().attach(2))
      blit(velocity.write())
      velocity.swap()

      gl.useProgram(advect.p)
      gl.uniform2f(advect.u.u_texel, velocity.tx, velocity.ty)
      gl.uniform2f(advect.u.u_out_texel, velocity.tx, velocity.ty)
      gl.uniform1i(advect.u.u_velocity, velocity.read().attach(1))
      gl.uniform1i(advect.u.u_input, velocity.read().attach(1))
      gl.uniform1f(advect.u.u_dt, dt)
      gl.uniform1f(advect.u.u_dissipation, 0.97)
      blit(velocity.write())
      velocity.swap()

      gl.uniform2f(advect.u.u_out_texel, color.tx, color.ty)
      gl.uniform1i(advect.u.u_input, color.read().attach(2))
      gl.uniform1f(advect.u.u_dt, 8 * dt)
      gl.uniform1f(advect.u.u_dissipation, 0.98)
      blit(color.write())
      color.swap()

      gl.useProgram(display.p)
      gl.uniform1f(display.u.u_ratio, ratio)
      gl.uniform1f(display.u.u_img_ratio, imgRatio)
      gl.uniform1f(display.u.u_power, power)
      gl.uniform2f(display.u.u_focus, source.focus[0], source.focus[1])
      gl.uniform1i(display.u.u_velocity, velocity.read().attach(2))
      gl.uniform1i(display.u.u_output, color.read().attach(1))
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, imageTex)
      gl.uniform1i(display.u.u_image, 0)
      blit()
      if (!displayed) {
        displayed = true
        setLive(true)
      }
      raf = requestAnimationFrame(frame)
    }

    // pause the simulation while the hero is off-screen
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(frame)
    })
    io.observe(box)

    return () => {
      setLive(false)
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      img.onload = null
      if (imageTex) gl.deleteTexture(imageTex)
      freeTargets()
      programs.forEach((p) => gl.deleteProgram(p))
      shaders.forEach((s) => gl.deleteShader(s))
      gl.deleteBuffer(quad)
      gl.deleteBuffer(idx)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [source, reduced])

  return (
    <div ref={boxRef} className="relative h-full w-full">
      <img
        src={source.src}
        alt={alt}
        draggable={false}
        decoding="async"
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover ${live ? 'opacity-0' : ''}`}
        style={{ objectPosition: `${source.focus[0] * 100}% ${source.focus[1] * 100}%` }}
      />
      {!reduced && (
        <canvas ref={canvasRef} aria-hidden className={`absolute inset-0 block h-full w-full ${live ? 'opacity-100' : 'opacity-0'}`} />
      )}
    </div>
  )
}

/* Poster layout: the photo is the whole background, a short statement sits
   top-left, what I do and two links sit top-right, and the name runs across
   the bottom edge in one heavy word. Nothing overlaps the photo but type. */
interface LiquidPortraitHeroProps {
  photo: PortraitSource
  ground: string
  alt: string
  start: boolean
  reduced: boolean
  titleId: string
  name: string
  lines: ReactNode[]
  srTitle: string
  intro: ReactNode
  links: ReactNode
}

const CONTOURS = [
  'M-40 210 C 180 120, 330 300, 520 220 S 860 60, 1060 170 S 1380 330, 1500 240',
  'M-40 300 C 200 210, 360 400, 560 320 S 900 150, 1100 260 S 1390 420, 1500 330',
  'M-40 690 C 160 600, 340 760, 540 700 S 880 560, 1080 650 S 1360 800, 1500 720',
  'M-40 780 C 190 700, 380 850, 580 790 S 920 650, 1120 740 S 1380 880, 1500 810',
  'M1180 -40 C 1100 120, 1290 260, 1210 420 S 1080 640, 1250 940',
  'M180 -40 C 260 140, 90 280, 170 450 S 330 700, 150 940',
]

export function LiquidPortraitHero(p: LiquidPortraitHeroProps) {
  const { reduced } = p
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Only an offset, never a scale: the WebGL surface is a finished raster.
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%'])
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const go = p.start || reduced
  const show = (delay: number, y = 12) =>
    reduced
      ? { initial: false as const }
      : { initial: { opacity: 0, y }, animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y }, transition: { duration: 0.8, delay, ease } }

  return (
    <section ref={ref} aria-labelledby={p.titleId} className="relative min-h-[max(600px,100svh)] w-full min-w-0 overflow-hidden" style={{ background: p.ground }}>
      {/* the photo as a full-bleed background, uncovered from below */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={reduced ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={go ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.4, delay: 0.1, ease }}
      >
        <motion.div className="absolute inset-x-0 -top-[6%] h-[112%]" style={reduced ? undefined : { y: imageY }}>
          <LiquidStage source={p.photo} alt={p.alt} reduced={reduced} />
        </motion.div>
      </motion.div>

      {/* dark at the top for the text, a little at the foot under the name */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(8,9,5,0.7) 0%, rgba(8,9,5,0.28) 30%, rgba(8,9,5,0.08) 55%, rgba(8,9,5,0.35) 100%)' }}
      />

      {/* thin contour lines over the photo, after the Lando Norris site: drawn in once, then still */}
      <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
        <g fill="none" stroke="rgb(241 237 226 / 0.16)" strokeWidth="1.1" vectorEffect="non-scaling-stroke">
          {CONTOURS.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={go ? { pathLength: 1, opacity: 1 } : undefined}
              transition={{ duration: 2.4, delay: 0.6 + i * 0.12, ease }}
            />
          ))}
        </g>
      </svg>

      {/* phones: the text runs over the face, so the top half gets more shade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] md:hidden"
        style={{ background: 'linear-gradient(180deg, rgba(8,9,5,0.55) 0%, rgba(8,9,5,0.5) 55%, rgba(8,9,5,0) 100%)' }}
      />

      <div className="relative mx-auto grid w-full max-w-[100rem] gap-6 px-5 pt-[6.5rem] md:grid-cols-[1fr_minmax(0,30rem)] md:gap-10 md:px-10 md:pt-28">
        <h1 id={p.titleId} className="font-serif text-[clamp(38px,10vw,46px)] font-normal leading-[0.98] tracking-[-0.015em] text-ivory md:text-[clamp(40px,3.6vw,60px)]">
          <span className="sr-only">{p.srTitle}</span>
          {p.lines.map((line, i) => (
            <span key={i} aria-hidden className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduced ? false : { y: '110%' }}
                animate={go ? { y: '0%' } : undefined}
                transition={{ duration: 0.95, delay: 0.55 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="flex flex-col gap-5 md:pt-2" {...show(0.85)}>
          {p.intro}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">{p.links}</div>
        </motion.div>
      </div>

      {/* the name, set edge to edge along the bottom */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 px-3 pb-3 md:px-6 md:pb-5" style={reduced ? undefined : { y: nameY }}>
        <div className="overflow-hidden">
          <motion.svg
            viewBox="0 0 1000 232"
            className="block h-auto w-full fill-ivory"
            initial={reduced ? false : { y: '105%' }}
            animate={go ? { y: '0%' } : undefined}
            transition={{ duration: 1.2, delay: 0.35, ease }}
          >
            <text
              x="0"
              y="229"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              style={{ font: '900 316px var(--font-poster)', letterSpacing: '-0.01em' }}
            >
              {p.name}
            </text>
          </motion.svg>
        </div>
      </motion.div>

      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: GRAIN, backgroundSize: '140px 140px' }} />
    </section>
  )
}
