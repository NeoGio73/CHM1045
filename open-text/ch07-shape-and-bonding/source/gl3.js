/* A small 3D drawing kit: one WebGL context shared by every figure on the page, each figure copied to its own canvas.
   No outside library, so the page works offline. */
var GL3 = (function () {
  "use strict";
  var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }, add = function (a, b, k) { k = k == null ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; },
      dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }, cross = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; },
      len = function (a) { return Math.sqrt(dot(a, a)); }, mul = function (a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }, unit = function (a) { return mul(a, 1 / (len(a) || 1)); };
  var perp = function (d) { return unit(cross(d, Math.abs(d[1]) < 0.9 * len(d) ? [0, 1, 0] : [1, 0, 0])); };
  function hex(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }

  // ---- mesh builder ----
  function Mesh() { this.p = []; this.n = []; this.c = []; this.i = []; }
  Mesh.prototype.v = function (p, n, c) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c[0], c[1], c[2]); return this.p.length / 3 - 1; };
  Mesh.prototype.sphere = function (o, r, col) {
    var N = 26, M = 18, b = this.p.length / 3, i, j; col = hex(col);
    for (j = 0; j <= M; j++) for (i = 0; i <= N; i++) { var t = Math.PI * j / M, f = 2 * Math.PI * i / N, d = [Math.sin(t) * Math.cos(f), Math.cos(t), Math.sin(t) * Math.sin(f)]; this.v(add(o, d, r), d, col); }
    for (j = 0; j < M; j++) for (i = 0; i < N; i++) { var a = b + j * (N + 1) + i; this.i.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
    return this;
  };
  // a surface of revolution about the line from a along d; prof(t) gives [distance along the line, radius]
  Mesh.prototype.turn = function (a, d, prof, steps, col) {
    var N = 22, u = unit(d), e1 = perp(u), e2 = cross(u, e1), b = this.p.length / 3, i, j; col = hex(col);
    for (j = 0; j <= steps; j++) {
      var t = j / steps, q = prof(t), h = 1e-3, q1 = prof(Math.max(0, t - h)), q2 = prof(Math.min(1, t + h)), dx = q2[0] - q1[0], dr = q2[1] - q1[1], L = Math.sqrt(dx * dx + dr * dr) || 1;
      for (i = 0; i <= N; i++) { var f = 2 * Math.PI * i / N, rad = add(mul(e1, Math.cos(f)), e2, Math.sin(f)); this.v(add(add(a, u, q[0]), rad, q[1]), unit(add(mul(rad, dx / L), u, -dr / L)), col); }
    }
    for (j = 0; j < steps; j++) for (i = 0; i < N; i++) { var k = b + j * (N + 1) + i; this.i.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1); }
    return this;
  };
  Mesh.prototype.stick = function (a, b, r, col) { var L = len(sub(b, a)); return this.turn(a, sub(b, a), function (t) { return [L * t, r]; }, 1, col); };
  Mesh.prototype.cone = function (a, b, r, col) { var L = len(sub(b, a)); this.turn(a, sub(b, a), function (t) { return [L * t, r * (1 - t)]; }, 6, col); return this.turn(a, sub(b, a), function (t) { return [0, r * t]; }, 1, col); };
  Mesh.prototype.drop = function (o, d, L, W, col) { return this.turn(o, d, function (t) { return [L * t, W * Math.sin(Math.PI * Math.pow(t, 1.45))]; }, 26, col); };
  Mesh.prototype.dashes = function (a, b, r, col) { var d = sub(b, a), n = Math.max(3, Math.round(len(d) / 0.3)); if (n % 2 === 0) n++; for (var s = 0; s < n; s += 2) this.stick(add(a, d, s / n), add(a, d, (s + 1) / n), r, col); return this; };
  // chemist's dipole arrow: crossed tail at the positive end, head at the negative end. Arrows are listed in s.arr and drawn
  // fresh for every view, so that the crossbar always looks like a straight bar and never like a ring or a dot.
  function arrows(s, view, d) {
    var m = new Mesh(), eye = add(s.O || [0, 0, 0], view.r.slice(6, 9), d);
    s.arr.forEach(function (w) {
      var r = w.r, v = sub(w.b, w.a), L = len(v), u = unit(v), neck = add(w.a, u, L - Math.min(r * 6.5, L * 0.36)), p = add(w.a, u, r * 2.8), e = cross(u, sub(eye, p)), l = r * 3.3, k = r * 0.95; e = len(e) < 1e-3 ? perp(u) : unit(e);
      m.stick(w.a, neck, r, w.col).cone(neck, w.b, r * 3, w.col).turn(add(p, e, -l), e, function (t) { return t < 0.05 ? [0, k * t / 0.05] : t > 0.95 ? [2 * l, k * (1 - t) / 0.05] : [2 * l * (t - 0.05) / 0.9, k]; }, 20, w.col);
    });
    return m;
  }
  Mesh.prototype.arc = function (o, a, b, r, w, col) {
    a = unit(a); b = unit(b); var th = Math.acos(Math.max(-1, Math.min(1, dot(a, b)))), e = th > 3.1 ? perp(a) : unit(sub(b, mul(a, dot(a, b)))), n = 22, prev = null;
    for (var k = 0; k <= n; k++) { var t = th * k / n, q = add(add(o, a, r * Math.cos(t)), e, r * Math.sin(t)); if (prev) this.stick(prev, q, w, col); prev = q; }
    return add(add(o, a, (r + 0.42) * Math.cos(th / 2)), e, (r + 0.42) * Math.sin(th / 2));   // where the label goes
  };

  // ---- packed surfaces (16-bit coordinates over +-8 angstrom) ----
  function bytes(s, T) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }
  var RED = [0.80, 0.16, 0.13], MID = [0.95, 0.94, 0.90], BLU = [0.13, 0.33, 0.80];
  function surface(s, colorOf, turnX) {
    var q = bytes(s.p, Int16Array), idx = bytes(s.i, Uint16Array), e = bytes(s.e, Int16Array), m = new Mesh(), n = q.length / 3, P = new Float32Array(q.length), N = new Float32Array(q.length), k, t, vol = 0;
    for (k = 0; k < n; k++) { var x = q[3 * k] * 8 / 32767, y = q[3 * k + 1] * 8 / 32767, z = q[3 * k + 2] * 8 / 32767; if (turnX) { var y0 = y; y = -z; z = y0; } P[3 * k] = x; P[3 * k + 1] = y; P[3 * k + 2] = z; }
    var at = function (j) { return [P[3 * j], P[3 * j + 1], P[3 * j + 2]]; };
    for (t = 0; t < idx.length; t += 3) vol += dot(at(idx[t]), cross(at(idx[t + 1]), at(idx[t + 2])));
    for (t = 0; t < idx.length; t += 3) {
      var a = idx[t], b = vol < 0 ? idx[t + 2] : idx[t + 1], c = vol < 0 ? idx[t + 1] : idx[t + 2], A = at(a), nn = cross(sub(at(b), A), sub(at(c), A));
      [a, b, c].forEach(function (j) { N[3 * j] += nn[0]; N[3 * j + 1] += nn[1]; N[3 * j + 2] += nn[2]; }); m.i.push(a, b, c);
    }
    for (k = 0; k < n; k++) m.v(at(k), unit([N[3 * k], N[3 * k + 1], N[3 * k + 2]]), colorOf(e[k] / 40000));
    return m;
  }
  function potential(range) { return function (v) { var t = Math.max(-1, Math.min(1, v / range)), w = Math.abs(t), c = t < 0 ? RED : BLU; return [0, 1, 2].map(function (i) { return MID[i] + (c[i] - MID[i]) * w; }); }; }
  function phase(plus, minus) { var a = hex(plus), b = hex(minus); return function (v) { return v > 0 ? a : b; }; }

  // ---- the shared WebGL context ----
  var cv = null, gl = null, pr, U = {}, A = {}, dead = false;
  function init() {
    if (gl || dead) return;
    try { cv = document.createElement("canvas"); gl = cv.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true }); } catch (e) { gl = null; }
    if (!gl) { dead = true; return; }
    var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec3 p,n,c;uniform mat3 R;uniform vec3 O;uniform vec4 V;varying vec3 vn,vc,vp;void main(){vec3 q=R*(p-O);q.z-=V.x;vn=R*n;vc=c;vp=q;gl_Position=vec4(q.x*V.y/V.z,q.y*V.y,(-q.z*(V.w+.1)-.2*V.w)/(V.w-.1),-q.z);}"));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, "precision mediump float;varying vec3 vn,vc,vp;uniform float a;void main(){vec3 n=normalize(vn);if(!gl_FrontFacing)n=-n;vec3 e=normalize(-vp),l=normalize(vec3(-.45,.7,.75));float d=max(dot(n,l),0.),h=.5+.5*n.y,s=pow(max(dot(n,normalize(l+e)),0.),38.);vec3 k=vc*(.42+.2*h+.5*d)+vec3(.22*s);float rim=a<1.?.35*pow(1.-abs(dot(n,e)),2.):0.;gl_FragColor=vec4(k,min(1.,a+rim));}"));
    gl.linkProgram(pr); gl.useProgram(pr);
    ["R", "O", "V", "a"].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); }); ["p", "n", "c"].forEach(function (k) { A[k] = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(A[k]); });
    gl.enable(gl.DEPTH_TEST); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  function upload(m) {
    if (m.b) return m.b; var mk = function (T, d) { var b = gl.createBuffer(); gl.bindBuffer(T, b); gl.bufferData(T, d, gl.STATIC_DRAW); return b; };
    var d = new Float32Array(m.p.length * 3), k = m.p.length / 3; for (var j = 0; j < k; j++) for (var q = 0; q < 3; q++) { d[9 * j + q] = m.p[3 * j + q]; d[9 * j + 3 + q] = m.n[3 * j + q]; d[9 * j + 6 + q] = m.c[3 * j + q]; }
    if (k > 65535) throw new Error("mesh too large");
    return (m.b = { v: mk(gl.ARRAY_BUFFER, d), i: mk(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.i)), n: m.i.length });
  }
  function put(m) { var b = upload(m); gl.bindBuffer(gl.ARRAY_BUFFER, b.v); ["p", "n", "c"].forEach(function (k, j) { gl.vertexAttribPointer(A[k], 3, gl.FLOAT, false, 36, 12 * j); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i); gl.drawElements(gl.TRIANGLES, b.n, gl.UNSIGNED_SHORT, 0); }
  var F = 1 / Math.tan(14 * Math.PI / 180);
  function camera(s, view, w, h) { var asp = w / h, d = s.R * F / Math.min(1, asp) / view.zoom * 1.04 + s.R * 0.25; return { d: d, asp: asp }; }
  function free(s) { if (!gl || !s) return; [s.op].concat(s.tr.map(function (t) { return t.m; })).forEach(function (m) { if (m && m.b) { gl.deleteBuffer(m.b.v); gl.deleteBuffer(m.b.i); m.b = null; } }); }
  function draw(s, view, ctx, w, h, dpr) {
    init(); if (!gl) return false; if (s.live) s.live(view);   // let a scene follow the view before it is drawn
    var W = Math.round(w * dpr), H = Math.round(h * dpr), c = camera(s, view, w, h); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    var r = view.r; gl.uniformMatrix3fv(U.R, false, [r[0], r[3], r[6], r[1], r[4], r[7], r[2], r[5], r[8]]); gl.uniform3fv(U.O, s.O || [0, 0, 0]); gl.uniform4f(U.V, c.d, F, c.asp, c.d + s.R * 3);
    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.uniform1f(U.a, 1); if (s.op.i.length) put(s.op);
    if (s.arr && s.arr.length) { var am = arrows(s, view, c.d); put(am); gl.deleteBuffer(am.b.v); gl.deleteBuffer(am.b.i); }
    if (s.tr.length) { gl.enable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.depthMask(false); [gl.FRONT, gl.BACK].forEach(function (f) { gl.cullFace(f); s.tr.forEach(function (t) { gl.uniform1f(U.a, t.a); put(t.m); }); }); gl.depthMask(true); }
    ctx.clearRect(0, 0, W, H); ctx.drawImage(cv, 0, 0); return true;
  }
  function project(s, view, p, w, h) { var c = camera(s, view, w, h), q = sub(p, s.O || [0, 0, 0]), r = view.r, x = r[0] * q[0] + r[1] * q[1] + r[2] * q[2], y = r[3] * q[0] + r[4] * q[1] + r[5] * q[2], z = r[6] * q[0] + r[7] * q[1] + r[8] * q[2] - c.d; return [(x * F / c.asp / -z * 0.5 + 0.5) * w, (-y * F / -z * 0.5 + 0.5) * h, -z - c.d]; }
  function rot(ax, t) { var c = Math.cos(t), s = Math.sin(t); return ax === "x" ? [1, 0, 0, 0, c, -s, 0, s, c] : ax === "y" ? [c, 0, s, 0, 1, 0, -s, 0, c] : [c, -s, 0, s, c, 0, 0, 0, 1]; }
  function mm(a, b) { var o = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) o.push(a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j]); return o; }
  function view(rx, ry, rz) { var D = Math.PI / 180; return { r: mm(rot("x", (rx || 0) * D), mm(rot("y", (ry || 0) * D), rot("z", (rz || 0) * D))), zoom: 1 }; }
  return { sub: sub, add: add, mul: mul, dot: dot, cross: cross, len: len, unit: unit, perp: perp, hex: hex, Mesh: Mesh, surface: surface, potential: potential, phase: phase, draw: draw, project: project, rot: rot, mm: mm, view: view, free: free,
    scene: function (R) { return { op: new Mesh(), tr: [], labels: [], R: R || 3, O: [0, 0, 0] }; }, ok: function () { init(); return !!gl; } };
})();
