// The StarkLLM knot in 3D, plain WebGL (no library), for the hero of concepts C and D.
// Geometry: the curve of the F mark (logo-work/final.py: x = sin t + 2 sin 2t, y = cos t - 2 cos 2t, z = -sin 3t, SVG y
// down), turned 180 degrees about x for GL's y-up axis and centred, as a tube with a perfectly round cross-section whose
// diameter is the band width of the mark (34 at scale 48). 960 x 56 segments, smooth normals: no visible facets.
// Material (9 Dec 2026: graded to a calmer, less yellow gold, plus a soft light circulating through the band):
// the golds of the app's mark (logo-gold.svg: #5c3808 deep, #cc911e gold, #ffe59e light) under a soft
// wrapped key light, a warm fill, a pale gold fresnel rim and a gentle specular highlight that travels along the band.
// Motion: slow sway, a slight idle "breathing" and a pointer follow with critically damped springs, all driven by
// real elapsed time, so it is equally calm at 30, 60 or 144 frames per second. Sleeps when off screen.

const VS = `attribute vec3 p;attribute vec3 n;attribute float u;uniform mat4 mv;uniform mat4 pr;
varying vec3 vn;varying vec3 vp;varying float vu;
void main(){vec4 q=mv*vec4(p,1.);vp=q.xyz;vn=mat3(mv)*n;vu=u;gl_Position=pr*q;}`;

const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vn;varying vec3 vp;varying float vu;uniform float t;
const vec3 DEEP=vec3(.361,.220,.031);const vec3 BRAND=vec3(.800,.569,.118);const vec3 LITE=vec3(1.,.898,.620);
void main(){
  vec3 N=normalize(vn);if(!gl_FrontFacing)N=-N;vec3 V=normalize(-vp);
  vec3 K=normalize(vec3(-.45,.75,.62));vec3 F=normalize(vec3(.75,-.35,.45));
  float w=clamp((dot(N,K)+.35)/1.35,0.,1.);w=w*w*(3.-2.*w);
  vec3 c=mix(DEEP,BRAND,smoothstep(.05,.7,w));
  c=mix(c,LITE,smoothstep(.72,1.,w)*.5);
  c*=.62+.42*w;
  c+=BRAND*max(dot(N,F),0.)*.10;
  float fr=pow(1.-max(dot(N,V),0.),3.);c+=LITE*fr*.42;
  float s=pow(max(dot(N,normalize(K+V)),0.),80.);
  float d=fract(vu-t*.03+.5)-.5;float sweep=exp(-d*d*60.);
  c+=vec3(1.,.97,.88)*s*(.34+.7*sweep);
  c=clamp(c,0.,1.);float L=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(L),c,.82);
  float L2=max(dot(c,vec3(.2126,.7152,.0722)),.001);c*=1.+.6*(L2*(3.-2.*L2)-1.);c=clamp(c*vec3(1.,.96,.92),0.,1.);
  float e=fract(vu-t*.055+.5)-.5;float glow=exp(-e*e*18.)*smoothstep(0.,2.5,t);
  c+=vec3(1.,.93,.80)*glow*(.22+.42*w+.8*s);
  gl_FragColor=vec4(clamp(c,0.,1.),1.);
}`;

function knotMesh(S = 960, R = 56) {
  const P = (t: number) => [Math.sin(t) + 2 * Math.sin(2 * t), -(Math.cos(t) - 2 * Math.cos(2 * t)), Math.sin(3 * t)];
  const D = (t: number) => [Math.cos(t) + 4 * Math.cos(2 * t), -(-Math.sin(t) + 4 * Math.sin(2 * t)), 3 * Math.cos(3 * t)];
  const rad = 0.354;
  const pos = new Float32Array((S + 1) * (R + 1) * 3), nor = new Float32Array(pos.length), uu = new Float32Array((S + 1) * (R + 1));
  let o = 0, q = 0;
  for (let i = 0; i <= S; i++) {
    const t = (i / S) * Math.PI * 2;
    const c = P(t);
    let T = D(t); const tl = Math.hypot(T[0], T[1], T[2]); T = T.map((v) => v / tl);
    // B = T x Z (never zero: the curve never runs along z), N = B x T: a frame without twist that closes on itself
    let B = [T[1], -T[0], 0]; const bl = Math.hypot(B[0], B[1]); B = B.map((v) => v / bl);
    const N = [B[1] * T[2] - B[2] * T[1], B[2] * T[0] - B[0] * T[2], B[0] * T[1] - B[1] * T[0]];
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      for (let k = 0; k < 3; k++) { const n = B[k] * ca + N[k] * sa; nor[o + k] = n; pos[o + k] = c[k] + n * rad; }
      o += 3; uu[q++] = i / S;
    }
  }
  for (let k = 0; k < 3; k++) {
    let lo = Infinity, hi = -Infinity;
    for (let i = k; i < pos.length; i += 3) { lo = Math.min(lo, pos[i]); hi = Math.max(hi, pos[i]); }
    const mid = (lo + hi) / 2;
    for (let i = k; i < pos.length; i += 3) pos[i] -= mid;
  }
  const idx = new Uint16Array(S * R * 6);
  let x = 0;
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) {
    const a = i * (R + 1) + j, b = a + R + 1;
    idx[x++] = a; idx[x++] = b; idx[x++] = a + 1; idx[x++] = b; idx[x++] = b + 1; idx[x++] = a + 1;
  }
  return { pos, nor, uu, idx };
}

const persp = (fov: number, asp: number, n: number, f: number) => {
  const q = 1 / Math.tan(fov / 2), nf = 1 / (n - f);
  return new Float32Array([q / asp, 0, 0, 0, 0, q, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]);
};
/** rotate about y by a, then about x by b, scale s, move back by z (column-major) */
const modelView = (a: number, b: number, s: number, z: number) => {
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
  // R = Rx(b) * Ry(a)
  return new Float32Array([
    s * ca, s * sb * sa, -s * cb * sa, 0,
    0, s * cb, s * sb, 0,
    s * sa, -s * sb * ca, s * cb * ca, 0,
    0, 0, -z, 1,
  ]);
};

/** A critically damped spring towards a target: no overshoot, the same feel at any frame rate. */
const spring = (k: number) => {
  let x = 0, v = 0;
  return (target: number, dt: number) => {
    const w = k, f = 1 + 2 * dt * w, oo = w * w, hoo = dt * oo, det = 1 / (f + dt * hoo);
    v = (v + hoo * (target - x)) * det; // implicit (stable) step
    x = x + dt * v;
    return x;
  };
};

/** opts.onFirst: called in the same frame as the first picture (fade the canvas in then). opts.still: draw frame 0
 *  only and keep it as canvas.dataset.png (used once to render public/assets/knot-3d-*.webp, the first paint). */
/** pitch of the rest pose (frame 0); the pre-rendered public/assets/knot-3d-*.webp show exactly this pose */
const PITCH0 = 0.07 + Math.sin(1.3) * 0.08;

export function runKnot(canvas: HTMLCanvasElement, ptr: { x: number; y: number }, opts: { onFirst?: () => void; still?: boolean } = {}): boolean {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'default', preserveDrawingBuffer: !!opts.still });
  if (!gl) return false;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog);
  const mesh = knotMesh();
  const buf = (data: Float32Array, name: string, size: number) => {
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  buf(mesh.pos, 'p', 3); buf(mesh.nor, 'n', 3); buf(mesh.uu, 'u', 1);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);
  const uMv = gl.getUniformLocation(prog, 'mv'), uPr = gl.getUniformLocation(prog, 'pr'), uT = gl.getUniformLocation(prog, 't');
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  // drawing buffer at devicePixelRatio (at most 2) for crisp, anti-aliased edges
  let w = 1, h = 1;
  const size = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, Math.round(canvas.clientWidth * dpr)); h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniformMatrix4fv(uPr, false, persp(0.6, w / h, 0.1, 50));
  };
  new ResizeObserver(size).observe(canvas);
  size();

  const sx = spring(2.4), sy = spring(2.4);
  let on = true, raf = 0, last = performance.now(), time = 0, first = true;
  const frame = (now: number) => {
    // the first frame is frame 0 exactly (time 0), the same picture as the pre-rendered image under the canvas
    const dt = first ? 0 : Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; time += dt;
    const px = sx(ptr.x, dt), py = sy(ptr.y, dt);
    // the rest pose is the pose of frame 0 (the same as the pre-rendered picture and the flat mark); the pointer or a
    // drag turns it by up to about 30 degrees of yaw and 17 of pitch, and the springs bring it back without overshoot
    const yaw = px * 0.52;
    const pitch = PITCH0 + py * 0.3;
    const breathe = 1;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(uMv, false, modelView(yaw, pitch, breathe, 12.9));
    gl.uniform1f(uT, time);
    gl.drawElements(gl.TRIANGLES, mesh.idx.length, gl.UNSIGNED_SHORT, 0);
    if (first) {
      first = false;
      if (opts.still) { canvas.dataset.png = canvas.toDataURL('image/png'); on = false; return; }
      opts.onFirst?.();
    }
    if (on) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!on && !opts.still) { on = true; last = performance.now(); raf = requestAnimationFrame(frame); } };
  const sleep = () => { on = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? wake() : sleep())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : wake()));
  raf = requestAnimationFrame(frame);
  return true;
}
