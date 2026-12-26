import { useEffect, useRef } from 'react'

// Contour lines over a slowly warping field, like ocean currents on a
// chart. Plain WebGL 1, no dependencies. Loaded lazily by Hero.

const vertexSource = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const fragmentSource = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_pointer;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.y;
  vec2 pointer = (u_pointer - 0.5) * 0.35;
  float t = u_time * 0.035;

  vec2 p = uv * 1.6 + pointer;
  vec2 warp = vec2(fbm(p + vec2(t, -t * 0.6)), fbm(p + vec2(5.2 - t * 0.4, 1.3 + t)));
  float field = fbm(p + 1.8 * warp + pointer * 0.6);

  // Iso-lines of the field. fwidth keeps them one pixel-ish thick.
  // Distance to the nearest integer band, in band units.
  float bands = field * 18.0;
  float w = fwidth(bands);
  float line = 1.0 - smoothstep(0.0, w * 1.5, 0.5 - abs(fract(bands) - 0.5));
  // Every fifth line is a thicker, warmer "major" contour.
  float bands5 = bands / 5.0;
  float w5 = fwidth(bands5);
  float major = 1.0 - smoothstep(0.0, w5 * 2.0, 0.5 - abs(fract(bands5) - 0.5));

  vec3 deep = vec3(0.059, 0.180, 0.208);   // #0F2E35
  vec3 shallow = vec3(0.106, 0.290, 0.302); // lighter teal
  vec3 turmeric = vec3(0.949, 0.702, 0.239); // #F2B33D
  vec3 mangrove = vec3(0.498, 0.784, 0.706); // #7FC8B4

  vec3 col = mix(deep, shallow, smoothstep(0.25, 0.85, field));
  // Fade lines toward the left so the headline stays readable.
  float side = smoothstep(0.05, 0.95, gl_FragCoord.x / u_res.x);
  col = mix(col, mangrove, line * 0.16 * (0.35 + 0.65 * side));
  col = mix(col, turmeric, major * 0.55 * (0.25 + 0.75 * side));

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function HeroShader({ animate = true, onReady }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return
    gl.getExtension('OES_standard_derivatives')

    const fragment = '#extension GL_OES_standard_derivatives : enable\n' + fragmentSource
    const vs = compile(gl, gl.VERTEX_SHADER, vertexSource)
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment)
    if (!vs || !fs) return
    const program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, 'u_res')
    const uTime = gl.getUniformLocation(program, 'u_time')
    const uPointer = gl.getUniformLocation(program, 'u_pointer')

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    let frame = 0
    let visible = true
    let start = performance.now()
    let elapsed = 0

    const resize = () => {
      // Render below device resolution: the field is soft, lines stay crisp enough.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const draw = () => {
      resize()
      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, elapsed / 1000 + 40)
      gl.uniform2f(uPointer, pointer.x, pointer.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = (now) => {
      elapsed = now - start
      draw()
      frame = requestAnimationFrame(loop)
    }

    const play = () => {
      if (!animate || frame || !visible || document.hidden) return
      start = performance.now() - elapsed
      frame = requestAnimationFrame(loop)
    }
    const pause = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = (e.clientX - rect.left) / rect.width
      pointer.ty = 1 - (e.clientY - rect.top) / rect.height
    }
    const onVisibility = () => (document.hidden ? pause() : play())
    const onResize = () => {
      if (!frame) draw()
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else pause()
    })
    io.observe(canvas)

    draw()
    onReady?.()
    if (animate) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      play()
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)

    return () => {
      pause()
      io.disconnect()
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buffer)
    }
  }, [animate, onReady])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
