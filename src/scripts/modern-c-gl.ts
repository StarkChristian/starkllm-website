// Concept C: the StarkLLM trefoil band knot in plain WebGL (no library). A round tube follows the curve of the mark; violet shading with a soft rim light. Turns slowly, follows the pointer, sleeps when off screen.

const VS = `attribute vec3 p;attribute vec3 n;attribute float u;uniform mat4 mv;uniform mat4 pr;varying vec3 vn;varying vec3 vp;varying float vu;
void main(){vec4 q=mv*vec4(p,1.);vp=q.xyz;vn=mat3(mv)*n;vu=u;gl_Position=pr*q;}`;
const FS = `precision mediump float;varying vec3 vn;varying vec3 vp;varying float vu;uniform float t;
void main(){vec3 N=normalize(vn);if(!gl_FrontFacing)N=-N;vec3 V=normalize(-vp);
vec3 L1=normalize(vec3(-.45,.75,.55));vec3 L2=normalize(vec3(.7,-.3,.4));
float d1=max(dot(N,L1),0.);float d2=max(dot(N,L2),0.);
float s=pow(max(dot(N,normalize(L1+V)),0.),70.);float f=pow(1.-max(dot(N,V),0.),2.5);
float g=.5+.5*sin(vu*18.85+t*.8);
vec3 deep=vec3(.20,.04,.52);vec3 brand=vec3(.55,.08,.99);vec3 lav=vec3(.78,.62,1.);
vec3 c=mix(deep,brand,d1);c=mix(c,lav,.22*g*d1);
c=c*(.32+.9*d1)+vec3(.35,.45,1.)*d2*.25+s*vec3(1.,.96,1.)+f*vec3(.72,.55,1.)*.85;
gl_FragColor=vec4(c,1.);}`;

function knotMesh(S = 520, R = 22) {
  // the curve of the logo (logo-work/final.py: x = sin t + 2 sin 2t, y = cos t - 2 cos 2t, z = -sin 3t, SVG y down),
  // turned 180 degrees about x for GL's y up, so the crossings lie as in the mark
  const P = (t: number) => [Math.sin(t) + 2 * Math.sin(2 * t), -(Math.cos(t) - 2 * Math.cos(2 * t)), Math.sin(3 * t)];
  const pos: number[] = [], nor: number[] = [], uu: number[] = [], idx: number[] = [];
  const rx = 0.354, ry = 0.354; // a round tube, as wide as the band of the mark (W 34 at scale 48)
  for (let i = 0; i <= S; i++) {
    const t = (i / S) * Math.PI * 2;
    const c = P(t), c2 = P(t + 1e-3);
    let T = [c2[0] - c[0], c2[1] - c[1], c2[2] - c[2]];
    const tl = Math.hypot(T[0], T[1], T[2]); T = T.map((v) => v / tl);
    // B = T x Z (never zero: the curve never runs along z), N = B x T
    let B = [T[1], -T[0], 0]; const bl = Math.hypot(B[0], B[1]); B = B.map((v) => v / bl);
    const N = [B[1] * T[2] - B[2] * T[1], B[2] * T[0] - B[0] * T[2], B[0] * T[1] - B[1] * T[0]];
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      for (let k = 0; k < 3; k++) pos.push(c[k] + B[k] * rx * ca + N[k] * ry * sa);
      const n = [0, 1, 2].map((k) => B[k] * (ca / rx) + N[k] * (sa / ry));
      const nl = Math.hypot(n[0], n[1], n[2]);
      nor.push(n[0] / nl, n[1] / nl, n[2] / nl);
      uu.push(i / S);
    }
  }
  // centre the knot on the origin (the curve of the mark is not centred in y)
  for (let k = 0; k < 3; k++) {
    let lo = Infinity, hi = -Infinity;
    for (let i = k; i < pos.length; i += 3) { lo = Math.min(lo, pos[i]); hi = Math.max(hi, pos[i]); }
    const mid = (lo + hi) / 2;
    for (let i = k; i < pos.length; i += 3) pos[i] -= mid;
  }
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) {
    const a = i * (R + 1) + j, b = a + R + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uu: new Float32Array(uu), idx: new Uint16Array(idx) };
}

const persp = (fov: number, asp: number, n: number, f: number) => {
  const q = 1 / Math.tan(fov / 2), nf = 1 / (n - f);
  return new Float32Array([q / asp, 0, 0, 0, 0, q, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]);
};
// model-view: rotate X(b) * Y(a) * Z(c), then move back by z
const modelView = (a: number, b: number, c: number, z: number) => {
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
  // Rz
  const z1 = [cc, sc, 0, -sc, cc, 0, 0, 0, 1];
  // Ry * Rz
  const y = [ca, 0, -sa, 0, 1, 0, sa, 0, ca];
  const mul = (A: number[], Bm: number[]) => { const o = new Array(9).fill(0); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) o[j * 3 + i] += A[k * 3 + i] * Bm[j * 3 + k]; return o; };
  const x = [1, 0, 0, 0, cb, sb, 0, -sb, cb];
  const r = mul(x, mul(y, z1));
  return new Float32Array([r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, -z, 1]);
};

export function runKnot(canvas: HTMLCanvasElement, ptr: { x: number; y: number }): boolean {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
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

  let w = 0, h = 0;
  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    w = Math.max(1, Math.round(canvas.clientWidth * dpr)); h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
  };
  new ResizeObserver(size).observe(canvas);
  size();

  let on = true, raf = 0, last = performance.now(), time = 0;
  const cur = { x: 0, y: 0 };
  const frame = (now: number) => {
    const dt = Math.min(0.033, (now - last) / 1000); last = now; time += dt;
    const k = 1 - Math.exp(-dt * 2.2); // exponential damping: the knot eases towards the pointer, frame-rate independent
    cur.x += (ptr.x - cur.x) * k; cur.y += (ptr.y - cur.y) * k;
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(uPr, false, persp(0.62, w / h, 0.1, 50));
    gl.uniformMatrix4fv(uMv, false, modelView(Math.sin(time * 0.21) * 0.26 + cur.x * 0.32, 0.08 + Math.sin(time * 0.17 + 1.3) * 0.1 + cur.y * 0.22, 0, 12.6));
    gl.uniform1f(uT, time);
    gl.drawElements(gl.TRIANGLES, mesh.idx.length, gl.UNSIGNED_SHORT, 0);
    if (on) raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!on) { on = true; last = performance.now(); raf = requestAnimationFrame(frame); } };
  const sleep = () => { on = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? wake() : sleep())).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : wake()));
  raf = requestAnimationFrame(frame);
  return true;
}
