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

/* Same build as the reference: the photo is the whole background, one soft
   gradient carries the top and bottom edges, and the statement sits centred in
   front of it. Nothing is layered over the words. */
export type HeroLine = ReactNode

interface LiquidPortraitHeroProps {
  photo: PortraitSource
  ground: string
  alt: string
  start: boolean
  reduced: boolean
  titleId: string
  lines: HeroLine[]
  badge: ReactNode
  cta: ReactNode
  note?: ReactNode
  crafts: string[]
  monogram: string
  corner: string
}

export function LiquidPortraitHero(p: LiquidPortraitHeroProps) {
  const { reduced } = p
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Only an offset, never a scale: the WebGL surface is a finished raster.
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '5%'])
  const go = p.start || reduced
  const show = (delay: number, y = 12) =>
    reduced
      ? { initial: false as const }
      : { initial: { opacity: 0, y }, animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y }, transition: { duration: 0.75, delay, ease } }

  return (
    <section ref={ref} aria-labelledby={p.titleId} className="relative w-full min-w-0 overflow-hidden" style={{ background: p.ground }}>
      {/* the subject as a full-bleed background, uncovered from below */}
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

      {/* one soft gradient: dark at the two edges, the middle almost free */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,9,5,0.62) 0%, rgba(8,9,5,0.2) 24%, rgba(8,9,5,0.24) 60%, rgba(8,9,5,0.72) 100%)',
        }}
      />

      <div className="relative mx-auto flex min-h-[max(600px,100svh)] w-full max-w-6xl flex-col px-5 pb-6 pt-24 md:px-10 md:pb-8 md:pt-28">
        <div className="flex flex-1 flex-col items-center justify-center">
          <motion.div className="relative z-20" {...show(0.1)}>
            {p.badge}
          </motion.div>

          <h1
            id={p.titleId}
            className="relative z-20 mt-8 max-w-4xl text-center font-sans text-[clamp(28px,7.6vw,34px)] font-semibold leading-[1.1] tracking-[-0.03em] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.25)] md:mt-10 md:text-[clamp(40px,3.4vw,52px)]"
          >
            {p.lines.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block text-balance"
                  initial={reduced ? false : { y: '110%' }}
                  animate={go ? { y: '0%' } : undefined}
                  transition={{ duration: 0.95, delay: 0.55 + i * 0.12, ease }}
                >
                  {line}
                  {i < p.lines.length - 1 && ' '}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div className="relative z-20 mt-7 flex flex-col items-center gap-3" {...show(0.85, 16)}>
            {p.cta}
            {p.note}
          </motion.div>
        </div>

        {/* running band: two identical halves, so the run never breaks */}
        <motion.div
          className="relative z-20 mt-8 flex items-center gap-6 overflow-hidden"
          initial={reduced ? false : { opacity: 0 }}
          animate={go ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8, delay: 1, ease }}
        >
          <motion.span
            aria-hidden
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full font-mono text-[9px] uppercase tracking-[0.1em] text-white/60 ring-1 ring-white/25"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          >
            {p.monogram}
          </motion.span>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_7%,#000_93%,transparent_100%)]">
            <motion.ul
              aria-label="What I do"
              className="flex w-max gap-12"
              animate={reduced ? undefined : { x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              {[0, 1].map((half) =>
                p.crafts.map((c) => (
                  <li key={`${half}-${c}`} aria-hidden={half === 1 || undefined} className="whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.2em] text-white/65">
                    {c}
                  </li>
                )),
              )}
            </motion.ul>
          </div>
          <span className="hidden shrink-0 font-mono text-[11.5px] uppercase tracking-[0.18em] text-white/55 sm:block">{p.corner}</span>
        </motion.div>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-overlay" style={{ backgroundImage: GRAIN, backgroundSize: '140px 140px' }} />
    </section>
  )
}
