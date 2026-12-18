/* Two-dimensional Lennard-Jones particles with a gentle heat bath and gravity.
   Solid, liquid and gas are not scripted: they come out of the forces between particles. */
(function (g) {
  class MD {
    constructor(n, w, h, T, grav) { this.n = n; this.w = w; this.h = h; this.T = T; this.gr = grav; this.th = 0; this.x = new Float64Array(n); this.y = new Float64Array(n); this.u = new Float64Array(n); this.v = new Float64Array(n); this.a = new Float64Array(n); this.b = new Float64Array(n); this.lattice(); }
    lattice(cols) {
      const r0 = 1.115, c = cols || Math.round(Math.sqrt(this.n * 1.9)), rows = Math.ceil(this.n / c); let k = 0;
      for (let r = 0; r < rows && k < this.n; r++) for (let i = 0; i < c && k < this.n; i++, k++) { this.x[k] = this.w / 2 + (i - (c - 1) / 2 + (r % 2 ? .5 : 0) - .25) * r0; this.y[k] = this.h - .62 - r * r0 * .866; }
      const s = Math.sqrt(this.T); for (let i = 0; i < this.n; i++) { this.u[i] = s * gauss(); this.v[i] = s * gauss(); }
      this.force();
    }
    force() {
      const { n, x, y, a, b, w, h } = this, gx = -this.gr * Math.sin(this.th), gy = this.gr * Math.cos(this.th), K = 180;
      for (let i = 0; i < n; i++) { a[i] = gx; b[i] = gy; const q = x[i], p = y[i]; if (q < .55) a[i] += K * (.55 - q); if (q > w - .55) a[i] -= K * (q - w + .55); if (p < .55) b[i] += K * (.55 - p); if (p > h - .55) b[i] -= K * (p - h + .55); }
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const dx = x[i] - x[j]; if (dx > 2.5 || dx < -2.5) continue; const dy = y[i] - y[j], r2 = dx * dx + dy * dy; if (r2 > 6.25) continue;
        const q = 1 / Math.max(r2, .6), s = q * q * q, f = Math.min(24 * q * s * (2 * s - 1), 400); a[i] += f * dx; b[i] += f * dy; a[j] -= f * dx; b[j] -= f * dy;
      }
    }
    step(m, dt = .007, gam = .6) {
      const { n, x, y, u, v, a, b } = this, c = Math.exp(-gam * dt), s = Math.sqrt(this.T * (1 - c * c));
      while (m--) {
        for (let i = 0; i < n; i++) { u[i] += .5 * dt * a[i]; v[i] += .5 * dt * b[i]; x[i] += dt * u[i]; y[i] += dt * v[i]; }
        this.force();
        for (let i = 0; i < n; i++) { u[i] = c * (u[i] + .5 * dt * a[i]) + s * gauss(); v[i] = c * (v[i] + .5 * dt * b[i]) + s * gauss(); }
      }
    }
  }
  let sp = null; function gauss() { if (sp !== null) { const t = sp; sp = null; return t; } let p, q, r; do { p = 2 * Math.random() - 1; q = 2 * Math.random() - 1; r = p * p + q * q; } while (r >= 1 || !r); const f = Math.sqrt(-2 * Math.log(r) / r); sp = q * f; return p * f; }
  if (typeof module !== 'undefined') module.exports = MD; else g.MD = MD;
})(typeof window !== 'undefined' ? window : globalThis);
