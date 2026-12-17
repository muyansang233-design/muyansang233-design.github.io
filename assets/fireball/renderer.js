var e = typeof Float32Array < "u" ? Float32Array : Array;
Math.PI / 180, 180 / Math.PI;
//#endregion
//#region node_modules/gl-matrix/esm/mat4.js
function t() {
	var t = new e(16);
	return e != Float32Array && (t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0), t[0] = 1, t[5] = 1, t[10] = 1, t[15] = 1, t;
}
function n(e) {
	return e[0] = 1, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[5] = 1, e[6] = 0, e[7] = 0, e[8] = 0, e[9] = 0, e[10] = 1, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, e;
}
function r(e, t) {
	if (e === t) {
		var n = t[1], r = t[2], i = t[3], a = t[6], o = t[7], s = t[11];
		e[1] = t[4], e[2] = t[8], e[3] = t[12], e[4] = n, e[6] = t[9], e[7] = t[13], e[8] = r, e[9] = a, e[11] = t[14], e[12] = i, e[13] = o, e[14] = s;
	} else e[0] = t[0], e[1] = t[4], e[2] = t[8], e[3] = t[12], e[4] = t[1], e[5] = t[5], e[6] = t[9], e[7] = t[13], e[8] = t[2], e[9] = t[6], e[10] = t[10], e[11] = t[14], e[12] = t[3], e[13] = t[7], e[14] = t[11], e[15] = t[15];
	return e;
}
function i(e, t) {
	var n = t[0], r = t[1], i = t[2], a = t[3], o = t[4], s = t[5], c = t[6], l = t[7], u = t[8], d = t[9], f = t[10], p = t[11], m = t[12], h = t[13], g = t[14], _ = t[15], v = n * s - r * o, y = n * c - i * o, b = n * l - a * o, x = r * c - i * s, S = r * l - a * s, C = i * l - a * c, w = u * h - d * m, T = u * g - f * m, E = u * _ - p * m, D = d * g - f * h, O = d * _ - p * h, k = f * _ - p * g, A = v * k - y * O + b * D + x * E - S * T + C * w;
	return A ? (A = 1 / A, e[0] = (s * k - c * O + l * D) * A, e[1] = (i * O - r * k - a * D) * A, e[2] = (h * C - g * S + _ * x) * A, e[3] = (f * S - d * C - p * x) * A, e[4] = (c * E - o * k - l * T) * A, e[5] = (n * k - i * E + a * T) * A, e[6] = (g * b - m * C - _ * y) * A, e[7] = (u * C - f * b + p * y) * A, e[8] = (o * O - s * E + l * w) * A, e[9] = (r * E - n * O - a * w) * A, e[10] = (m * S - h * b + _ * v) * A, e[11] = (d * b - u * S - p * v) * A, e[12] = (s * T - o * D - c * w) * A, e[13] = (n * D - r * T + i * w) * A, e[14] = (h * y - m * x - g * v) * A, e[15] = (u * x - d * y + f * v) * A, e) : null;
}
function a(e, t, n) {
	var r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5], l = t[6], u = t[7], d = t[8], f = t[9], p = t[10], m = t[11], h = t[12], g = t[13], _ = t[14], v = t[15], y = n[0], b = n[1], x = n[2], S = n[3];
	return e[0] = y * r + b * s + x * d + S * h, e[1] = y * i + b * c + x * f + S * g, e[2] = y * a + b * l + x * p + S * _, e[3] = y * o + b * u + x * m + S * v, y = n[4], b = n[5], x = n[6], S = n[7], e[4] = y * r + b * s + x * d + S * h, e[5] = y * i + b * c + x * f + S * g, e[6] = y * a + b * l + x * p + S * _, e[7] = y * o + b * u + x * m + S * v, y = n[8], b = n[9], x = n[10], S = n[11], e[8] = y * r + b * s + x * d + S * h, e[9] = y * i + b * c + x * f + S * g, e[10] = y * a + b * l + x * p + S * _, e[11] = y * o + b * u + x * m + S * v, y = n[12], b = n[13], x = n[14], S = n[15], e[12] = y * r + b * s + x * d + S * h, e[13] = y * i + b * c + x * f + S * g, e[14] = y * a + b * l + x * p + S * _, e[15] = y * o + b * u + x * m + S * v, e;
}
function o(e, t, n, r, i) {
	var a = 1 / Math.tan(t / 2);
	if (e[0] = a / n, e[1] = 0, e[2] = 0, e[3] = 0, e[4] = 0, e[5] = a, e[6] = 0, e[7] = 0, e[8] = 0, e[9] = 0, e[11] = -1, e[12] = 0, e[13] = 0, e[15] = 0, i != null && i !== Infinity) {
		var o = 1 / (r - i);
		e[10] = (i + r) * o, e[14] = 2 * i * r * o;
	} else e[10] = -1, e[14] = -2 * r;
	return e;
}
var s = o;
function c(e, t, r, i) {
	var a, o, s, c, l, u, d, f, p, m, h = t[0], g = t[1], _ = t[2], v = i[0], y = i[1], b = i[2], x = r[0], S = r[1], C = r[2];
	return Math.abs(h - x) < 1e-6 && Math.abs(g - S) < 1e-6 && Math.abs(_ - C) < 1e-6 ? n(e) : (d = h - x, f = g - S, p = _ - C, m = 1 / Math.sqrt(d * d + f * f + p * p), d *= m, f *= m, p *= m, a = y * p - b * f, o = b * d - v * p, s = v * f - y * d, m = Math.sqrt(a * a + o * o + s * s), m ? (m = 1 / m, a *= m, o *= m, s *= m) : (a = 0, o = 0, s = 0), c = f * s - p * o, l = p * a - d * s, u = d * o - f * a, m = Math.sqrt(c * c + l * l + u * u), m ? (m = 1 / m, c *= m, l *= m, u *= m) : (c = 0, l = 0, u = 0), e[0] = a, e[1] = c, e[2] = d, e[3] = 0, e[4] = o, e[5] = l, e[6] = f, e[7] = 0, e[8] = s, e[9] = u, e[10] = p, e[11] = 0, e[12] = -(a * h + o * g + s * _), e[13] = -(c * h + l * g + u * _), e[14] = -(d * h + f * g + p * _), e[15] = 1, e);
}
//#endregion
//#region node_modules/gl-matrix/esm/vec3.js
function l() {
	var t = new e(3);
	return e != Float32Array && (t[0] = 0, t[1] = 0, t[2] = 0), t;
}
function u(t, n, r) {
	var i = new e(3);
	return i[0] = t, i[1] = n, i[2] = r, i;
}
function d(e, t, n, r) {
	return e[0] = t, e[1] = n, e[2] = r, e;
}
function f(e, t, n) {
	return e[0] = t[0] * n, e[1] = t[1] * n, e[2] = t[2] * n, e;
}
function p(e, t, n, r) {
	return e[0] = t[0] + n[0] * r, e[1] = t[1] + n[1] * r, e[2] = t[2] + n[2] * r, e;
}
function m(e, t) {
	var n = t[0], r = t[1], i = t[2], a = n * n + r * r + i * i;
	return a > 0 && (a = 1 / Math.sqrt(a)), e[0] = t[0] * a, e[1] = t[1] * a, e[2] = t[2] * a, e;
}
function h(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
(function() {
	var e = l();
	return function(t, n, r, i, a, o) {
		var s, c;
		for (n ||= 3, r ||= 0, c = i ? Math.min(i * n + r, t.length) : t.length, s = r; s < c; s += n) e[0] = t[s], e[1] = t[s + 1], e[2] = t[s + 2], a(e, e, o), t[s] = e[0], t[s + 1] = e[1], t[s + 2] = e[2];
		return t;
	};
})();
//#endregion
//#region node_modules/gl-matrix/esm/vec4.js
function g() {
	var t = new e(4);
	return e != Float32Array && (t[0] = 0, t[1] = 0, t[2] = 0, t[3] = 0), t;
}
function _(t, n, r, i) {
	var a = new e(4);
	return a[0] = t, a[1] = n, a[2] = r, a[3] = i, a;
}
function v(e, t, n) {
	return e[0] = t[0] + n[0], e[1] = t[1] + n[1], e[2] = t[2] + n[2], e[3] = t[3] + n[3], e;
}
function y(e, t, n, r) {
	return e[0] = t[0] + n[0] * r, e[1] = t[1] + n[1] * r, e[2] = t[2] + n[2] * r, e[3] = t[3] + n[3] * r, e;
}
function b(e, t) {
	var n = t[0], r = t[1], i = t[2], a = t[3], o = n * n + r * r + i * i + a * a;
	return o > 0 && (o = 1 / Math.sqrt(o)), e[0] = n * o, e[1] = r * o, e[2] = i * o, e[3] = a * o, e;
}
(function() {
	var e = g();
	return function(t, n, r, i, a, o) {
		var s, c;
		for (n ||= 4, r ||= 0, c = i ? Math.min(i * n + r, t.length) : t.length, s = r; s < c; s += n) e[0] = t[s], e[1] = t[s + 1], e[2] = t[s + 2], e[3] = t[s + 3], a(e, e, o), t[s] = e[0], t[s + 1] = e[1], t[s + 2] = e[2], t[s + 3] = e[3];
		return t;
	};
})();
//#endregion
//#region src/globals.ts
var x;
function S(e) {
	x = e;
}
//#endregion
//#region src/rendering/gl/Drawable.ts
var C = class {
	constructor() {
		this.count = 0, this.idxBound = !1, this.posBound = !1, this.norBound = !1;
	}
	destory() {
		x.deleteBuffer(this.bufIdx), x.deleteBuffer(this.bufPos), x.deleteBuffer(this.bufNor);
	}
	generateIdx() {
		this.idxBound = !0, this.bufIdx = x.createBuffer();
	}
	generatePos() {
		this.posBound = !0, this.bufPos = x.createBuffer();
	}
	generateNor() {
		this.norBound = !0, this.bufNor = x.createBuffer();
	}
	bindIdx() {
		return this.idxBound && x.bindBuffer(x.ELEMENT_ARRAY_BUFFER, this.bufIdx), this.idxBound;
	}
	bindPos() {
		return this.posBound && x.bindBuffer(x.ARRAY_BUFFER, this.bufPos), this.posBound;
	}
	bindNor() {
		return this.norBound && x.bindBuffer(x.ARRAY_BUFFER, this.bufNor), this.norBound;
	}
	elemCount() {
		return this.count;
	}
	drawMode() {
		return x.TRIANGLES;
	}
}, w = class extends C {
	constructor(e, t, n) {
		super(), this.radius = t, this.subdivisions = n, this.center = _(e[0], e[1], e[2], 1);
	}
	create() {
		let e = .5257311121191336, t = .8506508083520399, n = 20 * 4 ** this.subdivisions, r = 10 * 4 ** this.subdivisions + 2, i = /* @__PURE__ */ new ArrayBuffer(n * 3 * Uint32Array.BYTES_PER_ELEMENT + r * 4 * Float32Array.BYTES_PER_ELEMENT + r * 4 * Float32Array.BYTES_PER_ELEMENT), a = /* @__PURE__ */ new ArrayBuffer(n * 3 * Uint32Array.BYTES_PER_ELEMENT), o = [i, a], s = 0, c = n * 3 * Uint32Array.BYTES_PER_ELEMENT, l = c, u = c + r * 4 * Float32Array.BYTES_PER_ELEMENT, d = Array(20), f = [];
		for (let e = 0; e < 20; ++e) d[e] = new Uint32Array(o[s], 0 + e * 3 * Uint32Array.BYTES_PER_ELEMENT, 3);
		let p = Array(12);
		for (let e = 0; e < 12; ++e) p[e] = new Float32Array(i, c + e * 4 * Float32Array.BYTES_PER_ELEMENT, 4);
		p[0].set([
			-.5257311121191336,
			0,
			t,
			0
		]), p[1].set([
			e,
			0,
			t,
			0
		]), p[2].set([
			-.5257311121191336,
			0,
			-.8506508083520399,
			0
		]), p[3].set([
			e,
			0,
			-.8506508083520399,
			0
		]), p[4].set([
			0,
			t,
			e,
			0
		]), p[5].set([
			0,
			t,
			-.5257311121191336,
			0
		]), p[6].set([
			0,
			-.8506508083520399,
			e,
			0
		]), p[7].set([
			0,
			-.8506508083520399,
			-.5257311121191336,
			0
		]), p[8].set([
			t,
			e,
			0,
			0
		]), p[9].set([
			-.8506508083520399,
			e,
			0,
			0
		]), p[10].set([
			t,
			-.5257311121191336,
			0,
			0
		]), p[11].set([
			-.8506508083520399,
			-.5257311121191336,
			0,
			0
		]), d[0].set([
			0,
			4,
			1
		]), d[1].set([
			0,
			9,
			4
		]), d[2].set([
			9,
			5,
			4
		]), d[3].set([
			4,
			5,
			8
		]), d[4].set([
			4,
			8,
			1
		]), d[5].set([
			8,
			10,
			1
		]), d[6].set([
			8,
			3,
			10
		]), d[7].set([
			5,
			3,
			8
		]), d[8].set([
			5,
			2,
			3
		]), d[9].set([
			2,
			7,
			3
		]), d[10].set([
			7,
			10,
			3
		]), d[11].set([
			7,
			6,
			10
		]), d[12].set([
			7,
			11,
			6
		]), d[13].set([
			11,
			0,
			6
		]), d[14].set([
			0,
			1,
			6
		]), d[15].set([
			6,
			1,
			10
		]), d[16].set([
			9,
			0,
			11
		]), d[17].set([
			9,
			11,
			2
		]), d[18].set([
			9,
			2,
			5
		]), d[19].set([
			7,
			2,
			11
		]);
		for (let e = 0; e < this.subdivisions; ++e) {
			s = 1 - s, f.length = d.length * 4;
			let e = 0, t = /* @__PURE__ */ new Map();
			function n(e, n) {
				let r = [e, n].sort().join("_");
				if (!t.has(r)) {
					let a = new Float32Array(i, c + p.length * 4 * Float32Array.BYTES_PER_ELEMENT, 4);
					v(a, p[e], p[n]), b(a, a), t.set(r, p.length), p.push(a);
				}
				return t.get(r);
			}
			for (let t = 0; t < d.length; ++t) {
				let r = d[t][0], i = d[t][1], a = d[t][2], c = n(r, i), l = n(i, a), u = n(a, r), p = f[e] = new Uint32Array(o[s], 0 + e++ * 3 * Uint32Array.BYTES_PER_ELEMENT, 3), m = f[e] = new Uint32Array(o[s], 0 + e++ * 3 * Uint32Array.BYTES_PER_ELEMENT, 3), h = f[e] = new Uint32Array(o[s], 0 + e++ * 3 * Uint32Array.BYTES_PER_ELEMENT, 3), g = f[e] = new Uint32Array(o[s], 0 + e++ * 3 * Uint32Array.BYTES_PER_ELEMENT, 3);
				f.length, p.set([
					r,
					c,
					u
				]), m.set([
					c,
					l,
					u
				]), h.set([
					c,
					i,
					l
				]), g.set([
					u,
					l,
					a
				]);
			}
			let r = d;
			d = f, f = r;
		}
		if (s === 1) {
			let e = new Uint32Array(i, 0, 3 * d.length), t = new Uint32Array(a, 0, 3 * d.length);
			e.set(t);
		}
		for (let e = 0; e < p.length; ++e) y(new Float32Array(i, u + e * 4 * Float32Array.BYTES_PER_ELEMENT, 4), this.center, p[e], this.radius);
		this.buffer = i, this.indices = new Uint32Array(this.buffer, 0, d.length * 3), this.normals = new Float32Array(this.buffer, l, p.length * 4), this.positions = new Float32Array(this.buffer, u, p.length * 4), this.generateIdx(), this.generatePos(), this.generateNor(), this.count = this.indices.length, x.bindBuffer(x.ELEMENT_ARRAY_BUFFER, this.bufIdx), x.bufferData(x.ELEMENT_ARRAY_BUFFER, this.indices, x.STATIC_DRAW), x.bindBuffer(x.ARRAY_BUFFER, this.bufNor), x.bufferData(x.ARRAY_BUFFER, this.normals, x.STATIC_DRAW), x.bindBuffer(x.ARRAY_BUFFER, this.bufPos), x.bufferData(x.ARRAY_BUFFER, this.positions, x.STATIC_DRAW), console.log(`Created icosphere with ${p.length} vertices`);
	}
}, T = null, E = class {
	constructor(e, t) {
		if (this.shader = x.createShader(e), x.shaderSource(this.shader, t), x.compileShader(this.shader), !x.getShaderParameter(this.shader, x.COMPILE_STATUS)) throw x.getShaderInfoLog(this.shader);
	}
}, D = class {
	constructor(e) {
		this.prog = x.createProgram();
		for (let t of e) x.attachShader(this.prog, t.shader);
		if (x.linkProgram(this.prog), !x.getProgramParameter(this.prog, x.LINK_STATUS)) throw x.getProgramInfoLog(this.prog);
		this.attrPos = x.getAttribLocation(this.prog, "vs_Pos"), this.attrNor = x.getAttribLocation(this.prog, "vs_Nor"), this.attrCol = x.getAttribLocation(this.prog, "vs_Col"), this.unifModel = x.getUniformLocation(this.prog, "u_Model"), this.unifModelInvTr = x.getUniformLocation(this.prog, "u_ModelInvTr"), this.unifViewProj = x.getUniformLocation(this.prog, "u_ViewProj"), this.unifColor = x.getUniformLocation(this.prog, "u_Color"), this.unifSineAmplitude = x.getUniformLocation(this.prog, "u_SineAmplitude"), this.unifSineFrequency = x.getUniformLocation(this.prog, "u_SineFrequency"), this.unifVertexSpeedX = x.getUniformLocation(this.prog, "u_VertexSpeedX"), this.unifVertexSpeedY = x.getUniformLocation(this.prog, "u_VertexSpeedY"), this.unifFbmScale = x.getUniformLocation(this.prog, "u_FbmScale"), this.unifFbmOctaves = x.getUniformLocation(this.prog, "u_FbmOctaves"), this.unifTailAmplitude = x.getUniformLocation(this.prog, "u_TailAmplitude"), this.unifGaussianWidth = x.getUniformLocation(this.prog, "u_GaussianWidth"), this.unifMaskedFbmIntensity = x.getUniformLocation(this.prog, "u_MaskedFbmIntensity"), this.unifCameraPos = x.getUniformLocation(this.prog, "u_CameraPos"), this.unifFresnelBias = x.getUniformLocation(this.prog, "u_FresnelBias"), this.unifFresnelScale = x.getUniformLocation(this.prog, "u_FresnelScale"), this.unifFresnelPower = x.getUniformLocation(this.prog, "u_FresnelPower"), this.unifFresnelThreshold = x.getUniformLocation(this.prog, "u_FresnelThreshold"), this.unifCenterFresnelBias = x.getUniformLocation(this.prog, "u_CenterFresnelBias"), this.unifCenterFresnelScale = x.getUniformLocation(this.prog, "u_CenterFresnelScale"), this.unifCenterFresnelPower = x.getUniformLocation(this.prog, "u_CenterFresnelPower"), this.unifCenterFresnelThreshold = x.getUniformLocation(this.prog, "u_CenterFresnelThreshold"), this.unifTime = x.getUniformLocation(this.prog, "u_Time"), this.unifPerlinSpeedX = x.getUniformLocation(this.prog, "u_PerlinSpeedX"), this.unifPerlinSpeedY = x.getUniformLocation(this.prog, "u_PerlinSpeedY"), this.unifPerlinScaleX = x.getUniformLocation(this.prog, "u_PerlinScaleX"), this.unifPerlinScaleY = x.getUniformLocation(this.prog, "u_PerlinScaleY"), this.unifPerlinThreshold = x.getUniformLocation(this.prog, "u_PerlinThreshold"), this.unifPerlinThreshold2 = x.getUniformLocation(this.prog, "u_PerlinThreshold2"), this.unifVoronoiSpeedX = x.getUniformLocation(this.prog, "u_VoronoiSpeedX"), this.unifVoronoiSpeedY = x.getUniformLocation(this.prog, "u_VoronoiSpeedY"), this.unifVoronoiScaleX = x.getUniformLocation(this.prog, "u_VoronoiScaleX"), this.unifVoronoiScaleY = x.getUniformLocation(this.prog, "u_VoronoiScaleY"), this.unifVoronoiEdgeWidth = x.getUniformLocation(this.prog, "u_VoronoiEdgeWidth"), this.unifFireRed = x.getUniformLocation(this.prog, "u_FireRed"), this.unifFireOrange = x.getUniformLocation(this.prog, "u_FireOrange"), this.unifFireYellow = x.getUniformLocation(this.prog, "u_FireYellow"), this.unifFireLayer2Color = x.getUniformLocation(this.prog, "u_FireLayer2Color"), this.unifFresnelCenterColor = x.getUniformLocation(this.prog, "u_FresnelCenterColor"), this.unifAshColor = x.getUniformLocation(this.prog, "u_AshColor"), this.unifAshThreshold = x.getUniformLocation(this.prog, "u_AshThreshold"), this.unifTornadoSpeedX = x.getUniformLocation(this.prog, "u_TornadoSpeedX"), this.unifTornadoSpeedY = x.getUniformLocation(this.prog, "u_TornadoSpeedY"), this.unifTornadoScaleX = x.getUniformLocation(this.prog, "u_TornadoScaleX"), this.unifTornadoScaleY = x.getUniformLocation(this.prog, "u_TornadoScaleY"), this.unifTornadoEdgeWidth = x.getUniformLocation(this.prog, "u_TornadoEdgeWidth"), this.unifTornadoThreshold = x.getUniformLocation(this.prog, "u_TornadoThreshold"), this.unifTornadoColor = x.getUniformLocation(this.prog, "u_TornadoColor"), this.unifFireFadeScalar = x.getUniformLocation(this.prog, "u_FireFadeScalar"), this.unifFireFadePower = x.getUniformLocation(this.prog, "u_FireFadePower"), this.unifFragmentSineFrequency = x.getUniformLocation(this.prog, "u_FragmentSineFrequency"), this.unifFragmentSineAmplitude = x.getUniformLocation(this.prog, "u_FragmentSineAmplitude"), this.unifFragmentSineSpeed = x.getUniformLocation(this.prog, "u_FragmentSineSpeed"), this.unifFragmentSineMaskPower = x.getUniformLocation(this.prog, "u_FragmentSineMaskPower"), this.unifFragmentSineColor = x.getUniformLocation(this.prog, "u_FragmentSineColor");
	}
	use() {
		T !== this.prog && (x.useProgram(this.prog), T = this.prog);
	}
	setModelMatrix(e) {
		if (this.use(), this.unifModel !== -1 && x.uniformMatrix4fv(this.unifModel, !1, e), this.unifModelInvTr !== -1) {
			let n = t();
			r(n, e), i(n, n), x.uniformMatrix4fv(this.unifModelInvTr, !1, n);
		}
	}
	setViewProjMatrix(e) {
		this.use(), this.unifViewProj !== -1 && x.uniformMatrix4fv(this.unifViewProj, !1, e);
	}
	setCameraPosition(e) {
		this.use(), this.unifCameraPos !== null && x.uniform3fv(this.unifCameraPos, e);
	}
	setVertexDeformation(e, t, n, r) {
		this.use(), this.unifSineAmplitude !== null && x.uniform1f(this.unifSineAmplitude, e), this.unifSineFrequency !== null && x.uniform1f(this.unifSineFrequency, t), this.unifFbmScale !== null && x.uniform1f(this.unifFbmScale, n), this.unifFbmOctaves !== null && x.uniform1i(this.unifFbmOctaves, r);
	}
	setTailDeformation(e, t, n) {
		this.use(), this.unifTailAmplitude !== null && x.uniform1f(this.unifTailAmplitude, e), this.unifGaussianWidth !== null && x.uniform1f(this.unifGaussianWidth, t), this.unifMaskedFbmIntensity !== null && x.uniform1f(this.unifMaskedFbmIntensity, n);
	}
	setVertexAnimation(e, t) {
		this.use(), this.unifVertexSpeedX !== null && x.uniform1f(this.unifVertexSpeedX, e), this.unifVertexSpeedY !== null && x.uniform1f(this.unifVertexSpeedY, t);
	}
	setFragmentSineParameters(e, t, n, r, i) {
		this.use(), this.unifFragmentSineFrequency !== null && x.uniform1f(this.unifFragmentSineFrequency, e), this.unifFragmentSineAmplitude !== null && x.uniform1f(this.unifFragmentSineAmplitude, t), this.unifFragmentSineSpeed !== null && x.uniform1f(this.unifFragmentSineSpeed, n), this.unifFragmentSineMaskPower !== null && x.uniform1f(this.unifFragmentSineMaskPower, r), this.unifFragmentSineColor !== null && x.uniform4fv(this.unifFragmentSineColor, i);
	}
	setFresnelParameters(e, t, n, r) {
		this.use(), this.unifFresnelBias !== null && x.uniform1f(this.unifFresnelBias, e), this.unifFresnelScale !== null && x.uniform1f(this.unifFresnelScale, t), this.unifFresnelPower !== null && x.uniform1f(this.unifFresnelPower, n), this.unifFresnelThreshold !== null && x.uniform1f(this.unifFresnelThreshold, r);
	}
	setCenterFresnelParameters(e, t, n, r) {
		this.use(), this.unifCenterFresnelBias !== null && x.uniform1f(this.unifCenterFresnelBias, e), this.unifCenterFresnelScale !== null && x.uniform1f(this.unifCenterFresnelScale, t), this.unifCenterFresnelPower !== null && x.uniform1f(this.unifCenterFresnelPower, n), this.unifCenterFresnelThreshold !== null && x.uniform1f(this.unifCenterFresnelThreshold, r);
	}
	setTime(e) {
		this.use(), this.unifTime !== null && x.uniform1f(this.unifTime, e);
	}
	setPerlinAnimation(e, t) {
		this.use(), this.unifPerlinSpeedX !== null && x.uniform1f(this.unifPerlinSpeedX, e), this.unifPerlinSpeedY !== null && x.uniform1f(this.unifPerlinSpeedY, t);
	}
	setPerlinScale(e, t) {
		this.use(), this.unifPerlinScaleX !== null && x.uniform1f(this.unifPerlinScaleX, e), this.unifPerlinScaleY !== null && x.uniform1f(this.unifPerlinScaleY, t);
	}
	setPerlinThreshold(e, t) {
		this.use(), this.unifPerlinThreshold !== null && x.uniform1f(this.unifPerlinThreshold, e), this.unifPerlinThreshold2 !== null && x.uniform1f(this.unifPerlinThreshold2, t);
	}
	setVoronoiParameters(e, t, n, r, i) {
		this.use(), this.unifVoronoiSpeedX !== null && x.uniform1f(this.unifVoronoiSpeedX, e), this.unifVoronoiSpeedY !== null && x.uniform1f(this.unifVoronoiSpeedY, t), this.unifVoronoiScaleX !== null && x.uniform1f(this.unifVoronoiScaleX, n), this.unifVoronoiScaleY !== null && x.uniform1f(this.unifVoronoiScaleY, r), this.unifVoronoiEdgeWidth !== null && x.uniform1f(this.unifVoronoiEdgeWidth, i);
	}
	setFireColors(e, t, n, r, i) {
		this.use(), this.unifFireRed !== null && x.uniform4fv(this.unifFireRed, e), this.unifFireOrange !== null && x.uniform4fv(this.unifFireOrange, t), this.unifFireYellow !== null && x.uniform4fv(this.unifFireYellow, n), this.unifFresnelCenterColor !== null && x.uniform4fv(this.unifFresnelCenterColor, r), this.unifFireLayer2Color !== null && x.uniform4fv(this.unifFireLayer2Color, i);
	}
	setAshParameters(e, t) {
		this.use(), this.unifAshColor !== null && x.uniform4fv(this.unifAshColor, e), this.unifAshThreshold !== null && x.uniform1f(this.unifAshThreshold, t);
	}
	setTornadoParameters(e, t, n, r, i, a, o) {
		this.use(), this.unifTornadoSpeedX !== null && x.uniform1f(this.unifTornadoSpeedX, e), this.unifTornadoSpeedY !== null && x.uniform1f(this.unifTornadoSpeedY, t), this.unifTornadoScaleX !== null && x.uniform1f(this.unifTornadoScaleX, n), this.unifTornadoScaleY !== null && x.uniform1f(this.unifTornadoScaleY, r), this.unifTornadoEdgeWidth !== null && x.uniform1f(this.unifTornadoEdgeWidth, i), this.unifTornadoThreshold !== null && x.uniform1f(this.unifTornadoThreshold, a), this.unifTornadoColor !== null && x.uniform4fv(this.unifTornadoColor, o);
	}
	setFireFadeParameters(e, t) {
		this.use(), this.unifFireFadeScalar !== null && x.uniform1f(this.unifFireFadeScalar, e), this.unifFireFadePower !== null && x.uniform1f(this.unifFireFadePower, t);
	}
	setGeometryColor(e) {
		this.use(), this.unifColor !== -1 && x.uniform4fv(this.unifColor, e);
	}
	draw(e) {
		this.use(), this.attrPos != -1 && e.bindPos() && (x.enableVertexAttribArray(this.attrPos), x.vertexAttribPointer(this.attrPos, 4, x.FLOAT, !1, 0, 0)), this.attrNor != -1 && e.bindNor() && (x.enableVertexAttribArray(this.attrNor), x.vertexAttribPointer(this.attrNor, 4, x.FLOAT, !1, 0, 0)), e.bindIdx(), x.drawElements(e.drawMode(), e.elemCount(), x.UNSIGNED_INT, 0), this.attrPos != -1 && x.disableVertexAttribArray(this.attrPos), this.attrNor != -1 && x.disableVertexAttribArray(this.attrNor);
	}
}, O = "#version 300 es\n\n//This is a vertex shader. While it is called a \"shader\" due to outdated conventions, this file\n//is used to apply matrix transformations to the arrays of vertex data passed to it.\n//Since this code is run on your GPU, each vertex is transformed simultaneously.\n//If it were run on your CPU, each vertex would have to be processed in a FOR loop, one at a time.\n//This simultaneous transformation allows your program to run much faster, especially when rendering\n//geometry with millions of vertices.\n\nuniform mat4 u_Model;       // The matrix that defines the transformation of the\n                            // object we're rendering. In this assignment,\n                            // this will be the result of traversing your scene graph.\n\nuniform mat4 u_ModelInvTr;  // The inverse transpose of the model matrix.\n                            // This allows us to transform the object's normals properly\n                            // if the object has been non-uniformly scaled.\n\nuniform mat4 u_ViewProj;    // The matrix that defines the camera's transformation.\n                            // We've written a static matrix for you to use for HW2,\n                            // but in HW3 you'll have to generate one yourself\n\nuniform float u_SineAmplitude;\nuniform float u_SineFrequency;\nuniform float u_VertexSpeedX;\nuniform float u_VertexSpeedY;\nuniform float u_FbmScale;\nuniform int u_FbmOctaves;\nuniform float u_Time;\nuniform float u_TailAmplitude;\nuniform float u_GaussianWidth;\nuniform float u_MaskedFbmIntensity;\n\nin vec4 vs_Pos;             // The array of vertex positions passed to the shader\n\nin vec4 vs_Nor;             // The array of vertex normals passed to the shader\n\nin vec4 vs_Col;             // The array of vertex colors passed to the shader.\n\nout vec4 fs_Nor;            // The array of normals that has been transformed by u_ModelInvTr. This is implicitly passed to the fragment shader.\nout vec4 fs_LightVec;       // The direction in which our virtual light lies, relative to each vertex. This is implicitly passed to the fragment shader.\nout vec4 fs_Col;            // The color of each vertex. This is implicitly passed to the fragment shader.\nout vec3 fs_WorldPos;        // The position of each vertex in world space. This is implicitly passed to the fragment shader.\nout float fs_GaussianMask;  // The fire layer uses the inverse of this mask as opacity.\n\nconst vec4 lightPos = vec4(5, 5, 3, 1); //The position of our virtual light, which is used to compute the shading of\n                                        //the geometry in the fragment shader.\n\nconst vec3 backVector = normalize(vec3(-1.0, -1.0, -1.0));\n\n// Perlin Noise Functions =======================================================================\nvec3 gradientHash(vec3 latticePoint)\n{\n    vec3 hashInput = vec3(\n        dot(latticePoint, vec3(127.1, 311.7, 74.7)),\n        dot(latticePoint, vec3(269.5, 183.3, 246.1)),\n        dot(latticePoint, vec3(113.5, 271.9, 124.6))\n    );\n\n    vec3 gradient = -1.0 + 2.0 * fract(sin(hashInput) * 43758.5453123);\n    return normalize(gradient);\n}\n\nvec3 perlinFade(vec3 t)\n{\n    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);\n}\n\nfloat perlinNoise(vec3 samplePosition)\n{\n    vec3 cell = floor(samplePosition);\n    vec3 localPosition = fract(samplePosition);\n    vec3 blend = perlinFade(localPosition);\n\n    float n000 = dot(gradientHash(cell + vec3(0.0, 0.0, 0.0)), localPosition - vec3(0.0, 0.0, 0.0));\n    float n100 = dot(gradientHash(cell + vec3(1.0, 0.0, 0.0)), localPosition - vec3(1.0, 0.0, 0.0));\n    float n010 = dot(gradientHash(cell + vec3(0.0, 1.0, 0.0)), localPosition - vec3(0.0, 1.0, 0.0));\n    float n110 = dot(gradientHash(cell + vec3(1.0, 1.0, 0.0)), localPosition - vec3(1.0, 1.0, 0.0));\n    float n001 = dot(gradientHash(cell + vec3(0.0, 0.0, 1.0)), localPosition - vec3(0.0, 0.0, 1.0));\n    float n101 = dot(gradientHash(cell + vec3(1.0, 0.0, 1.0)), localPosition - vec3(1.0, 0.0, 1.0));\n    float n011 = dot(gradientHash(cell + vec3(0.0, 1.0, 1.0)), localPosition - vec3(0.0, 1.0, 1.0));\n    float n111 = dot(gradientHash(cell + vec3(1.0, 1.0, 1.0)), localPosition - vec3(1.0, 1.0, 1.0));\n\n    float nx00 = mix(n000, n100, blend.x);\n    float nx10 = mix(n010, n110, blend.x);\n    float nx01 = mix(n001, n101, blend.x);\n    float nx11 = mix(n011, n111, blend.x);\n    float nxy0 = mix(nx00, nx10, blend.y);\n    float nxy1 = mix(nx01, nx11, blend.y);\n    float rawNoise = mix(nxy0, nxy1, blend.z);\n\n    return clamp(rawNoise * 0.5 + 0.5, 0.0, 1.0);\n}\n// ====================================================================================================\n\n// Fractal Brownian Motion (FBM) ======================================================================================\nfloat fbm(vec3 samplePosition)\n{\n    float value = 0.0;\n    float octaveAmplitude = 0.5;\n    float amplitudeSum = 0.0;\n\n    for (int octave = 0; octave < 8; ++octave) {\n        if (octave >= u_FbmOctaves) {\n            break;\n        }\n\n        value += perlinNoise(samplePosition) * octaveAmplitude;\n        amplitudeSum += octaveAmplitude;\n        samplePosition *= 2.0;\n        octaveAmplitude *= 0.5;\n    }\n\n    return value / max(amplitudeSum, 0.0001);\n}\n// ====================================================================================================\n\n// Make the expansion strongest at the center of the selected cap and smoothly\n// reduce it away from the back direction.\nfloat GaussianMask(vec3 vertexPosition, float width)\n{\n    vec3 direction = normalize(vertexPosition);\n    float cosAngle = clamp(dot(direction, backVector), -1.0, 1.0);\n    float angle = acos(cosAngle);\n    float safeWidth = max(width, 0.0001);\n    float normalizedDistance = angle / safeWidth;\n    return exp(-0.5 * normalizedDistance * normalizedDistance);\n}\n\n// ======================================================================================\n\nvoid main()\n{\n    fs_Col = vs_Col;                         // Pass the vertex colors to the fragment shader for interpolation\n\n    // Noramal\n    vec3 objectNormal = normalize(vs_Nor.xyz);\n\n    // Apply the Gaussian expansion before evaluating the animated fBM.\n    float gaussianMask = GaussianMask(vs_Pos.xyz, u_GaussianWidth);\n    float vertexGaussianMask = gaussianMask;\n    fs_GaussianMask = vertexGaussianMask;\n    float tailDisplacement =\n        vertexGaussianMask\n        * u_TailAmplitude;\n    vec3 expandedPosition =\n        vs_Pos.xyz\n        + tailDisplacement * objectNormal;\n\n    // Position used to sample the animated fBM.\n    vec2 vertexVelocity = vec2(u_VertexSpeedX, u_VertexSpeedY);\n    vec3 animatedPosition = expandedPosition;\n    animatedPosition.xy += vertexVelocity * u_Time;\n\n    // FBM amplitude\n    float fbmAmplitude = fbm(animatedPosition * u_FbmScale);\n    float maskedFbmIntensity = mix(\n        1.0,\n        u_MaskedFbmIntensity,\n        vertexGaussianMask\n    );\n    fbmAmplitude *= maskedFbmIntensity;\n\n    // Sine wave displacement\n    float vertexSpeed = length(vertexVelocity);\n    vec2 waveDirection = vertexSpeed > 0.0001\n        ? vertexVelocity / vertexSpeed\n        : vec2(0.0, 1.0);\n    float sineCurve = sin(\n        dot(animatedPosition.xy, waveDirection) * u_SineFrequency);\n\n    // Displace the vertex position along its normal based on the sine wave and FBM amplitude\n    float displacement = sineCurve * u_SineAmplitude * fbmAmplitude;\n    vec4 displacedPosition = vec4(\n        expandedPosition + displacement * objectNormal,\n        vs_Pos.w\n    );\n\n    mat3 invTranspose = mat3(u_ModelInvTr);\n    fs_Nor = vec4(invTranspose * vec3(vs_Nor), 0);          // Pass the vertex normals to the fragment shader for interpolation.\n                                                            // Transform the geometry's normals by the inverse transpose of the\n                                                            // model matrix. This is necessary to ensure the normals remain\n                                                            // perpendicular to the surface after the surface is transformed by\n                                                            // the model matrix.\n\n\n\n    vec4 modelposition = u_Model * displacedPosition;   // Temporarily store the transformed vertex positions for use below\n\n    fs_LightVec = lightPos - modelposition;  // Compute the direction in which the light source lies\n    fs_WorldPos = modelposition.xyz;          // Pass the vertex positions to the fragment shader for interpolation\n\n    gl_Position = u_ViewProj * modelposition;// gl_Position is a built-in variable of OpenGL which is\n                                             // used to render the final positions of the geometry's vertices\n}\n", k = "#version 300 es\n\n// This is a fragment shader. If you've opened this file first, please\n// open and read lambert.vert.glsl before reading on.\n// Unlike the vertex shader, the fragment shader actually does compute\n// the shading of geometry. For every pixel in your program's output\n// screen, the fragment shader is run for every bit of geometry that\n// particular pixel overlaps. By implicitly interpolating the position\n// data passed into the fragment shader by the vertex shader, the fragment shader\n// can compute what color to apply to its pixel based on things like vertex\n// position, light position, and vertex color.\nprecision highp float;\n\n// Fresnel\nuniform vec4 u_Color; // The color with which to render this instance of geometry.\nuniform vec3 u_CameraPos;\nuniform float u_FresnelBias;\nuniform float u_FresnelScale;\nuniform float u_FresnelPower;\nuniform float u_FresnelThreshold;\nuniform float u_CenterFresnelBias;\nuniform float u_CenterFresnelScale;\nuniform float u_CenterFresnelPower;\nuniform float u_CenterFresnelThreshold;\nuniform float u_Time;\nuniform float u_VoronoiSpeedX;\nuniform float u_VoronoiSpeedY;\nuniform float u_VoronoiScaleX;\nuniform float u_VoronoiScaleY;\nuniform float u_VoronoiEdgeWidth;\nuniform float u_TornadoSpeedX;\nuniform float u_TornadoSpeedY;\nuniform float u_TornadoScaleX;\nuniform float u_TornadoScaleY;\nuniform float u_TornadoEdgeWidth;\nuniform float u_TornadoThreshold;\nuniform float u_PerlinSpeedX;\nuniform float u_PerlinSpeedY;\nuniform float u_PerlinScaleX;\nuniform float u_PerlinScaleY;\nuniform float u_PerlinThreshold;\nuniform float u_PerlinThreshold2;\n\n// These are the interpolated values out of the rasterizer, so you can't know\n// their specific values without knowing the vertices that contributed to them\nin vec4 fs_Nor;\nin vec4 fs_LightVec;\nin vec4 fs_Col;\nin vec3 fs_WorldPos;\nin float fs_GaussianMask;\n\nout vec4 out_Col; // This is the final output color that you will see on your\n                  // screen for the pixel that is currently being processed.\n\n// Colors\nuniform vec4 u_FireRed;\nuniform vec4 u_FireOrange;\nuniform vec4 u_FresnelCenterColor;\nuniform vec4 u_AshColor;\nuniform float u_AshThreshold;\nuniform vec4 u_TornadoColor;\nuniform float u_FireFadeScalar;\nuniform float u_FireFadePower;\n\n// Fresnel Mask =======================================================================\nfloat FresnelMask(vec3 viewDir, vec3 normal, float bias, float scale, float power) {\n    float normalDotView = clamp(dot(normalize(viewDir), normalize(normal)), 0.0, 1.0);\n    float result = bias + scale * pow(1.0 - normalDotView, power);\n    return clamp(result, 0.0, 1.0);\n}\n// =====================================================================================\n\n// Perlin Noise Functions =======================================================================\nvec3 gradientHash(vec3 latticePoint)\n{\n    vec3 hashInput = vec3(\n        dot(latticePoint, vec3(127.1, 311.7, 74.7)),\n        dot(latticePoint, vec3(269.5, 183.3, 246.1)),\n        dot(latticePoint, vec3(113.5, 271.9, 124.6))\n    );\n\n    vec3 gradient = -1.0 + 2.0 * fract(sin(hashInput) * 43758.5453123);\n    return normalize(gradient);\n}\n\nvec3 perlinFade(vec3 t)\n{\n    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);\n}\n\nfloat perlinNoise(vec3 samplePosition)\n{\n    vec3 cell = floor(samplePosition);\n    vec3 localPosition = fract(samplePosition);\n    vec3 blend = perlinFade(localPosition);\n\n    float n000 = dot(gradientHash(cell + vec3(0.0, 0.0, 0.0)), localPosition - vec3(0.0, 0.0, 0.0));\n    float n100 = dot(gradientHash(cell + vec3(1.0, 0.0, 0.0)), localPosition - vec3(1.0, 0.0, 0.0));\n    float n010 = dot(gradientHash(cell + vec3(0.0, 1.0, 0.0)), localPosition - vec3(0.0, 1.0, 0.0));\n    float n110 = dot(gradientHash(cell + vec3(1.0, 1.0, 0.0)), localPosition - vec3(1.0, 1.0, 0.0));\n    float n001 = dot(gradientHash(cell + vec3(0.0, 0.0, 1.0)), localPosition - vec3(0.0, 0.0, 1.0));\n    float n101 = dot(gradientHash(cell + vec3(1.0, 0.0, 1.0)), localPosition - vec3(1.0, 0.0, 1.0));\n    float n011 = dot(gradientHash(cell + vec3(0.0, 1.0, 1.0)), localPosition - vec3(0.0, 1.0, 1.0));\n    float n111 = dot(gradientHash(cell + vec3(1.0, 1.0, 1.0)), localPosition - vec3(1.0, 1.0, 1.0));\n\n    float nx00 = mix(n000, n100, blend.x);\n    float nx10 = mix(n010, n110, blend.x);\n    float nx01 = mix(n001, n101, blend.x);\n    float nx11 = mix(n011, n111, blend.x);\n    float nxy0 = mix(nx00, nx10, blend.y);\n    float nxy1 = mix(nx01, nx11, blend.y);\n    float rawNoise = mix(nxy0, nxy1, blend.z);\n\n    return clamp(rawNoise * 0.5 + 0.5, 0.0, 1.0);\n}\n// =====================================================================================\n\n// Voronoi Noise ======================================================================================\nvec3 voronoiHash(vec3 cell)\n{\n    vec3 hashInput = vec3(\n        dot(cell, vec3(127.1, 311.7, 74.7)),\n        dot(cell, vec3(269.5, 183.3, 246.1)),\n        dot(cell, vec3(113.5, 271.9, 124.6))\n    );\n\n    return fract(sin(hashInput) * 43758.5453123);\n}\n\n// Return F2 - F1: the distance difference between the second-nearest\n// and nearest feature points. Values approach zero along cell borders.\nfloat voronoiNoise(vec3 samplePosition)\n{\n    vec3 cell = floor(samplePosition);\n    vec3 localPosition = fract(samplePosition);\n    float nearestDistanceSquared = 1e10;\n    float secondNearestDistanceSquared = 1e10;\n\n    for (int z = -1; z <= 1; ++z) {\n        for (int y = -1; y <= 1; ++y) {\n            for (int x = -1; x <= 1; ++x) {\n                vec3 neighbor = vec3(float(x), float(y), float(z));\n                vec3 featurePoint = voronoiHash(cell + neighbor);\n                vec3 toFeaturePoint = neighbor + featurePoint - localPosition;\n                float distanceSquared = dot(toFeaturePoint, toFeaturePoint);\n\n                if (distanceSquared < nearestDistanceSquared) {\n                    secondNearestDistanceSquared = nearestDistanceSquared;\n                    nearestDistanceSquared = distanceSquared;\n                } else if (distanceSquared < secondNearestDistanceSquared) {\n                    secondNearestDistanceSquared = distanceSquared;\n                }\n            }\n        }\n    }\n\n    return sqrt(secondNearestDistanceSquared)\n        - sqrt(nearestDistanceSquared);\n}\n\n// ====================================================================================================\n\nvoid main()\n{\n    // Material base color (before shading)\n        vec4 diffuseColor = u_FireRed; // Use the fire red color as the base color for the fireball\n\n        // Calculate the diffuse term for Lambert shading\n        float diffuseTerm = dot(normalize(fs_Nor), normalize(fs_LightVec));\n        // Avoid negative lighting values\n        diffuseTerm = clamp(diffuseTerm, 0.0, 1.0);\n\n        float ambientTerm = 0.2;\n\n        float lightIntensity = diffuseTerm + ambientTerm;   //Add a small float value to the color multiplier\n                                                            //to simulate ambient lighting. This ensures that faces that are not\n                                                            //lit by our point light are not completely black.\n\n        // Fresnel Mask\n        float fresnel = FresnelMask(\n            normalize(u_CameraPos - fs_WorldPos),\n            normalize(fs_Nor.xyz),\n            u_FresnelBias,\n            u_FresnelScale,\n            u_FresnelPower\n        );\n        float centerFresnel = FresnelMask(\n            normalize(u_CameraPos - fs_WorldPos),\n            normalize(fs_Nor.xyz),\n            u_CenterFresnelBias,\n            u_CenterFresnelScale,\n            u_CenterFresnelPower\n        );\n        float centerFresnelMask =\n            (1.0 - step(u_CenterFresnelThreshold, centerFresnel))\n            * (1.0 - centerFresnel);\n\n        // Voronoi Noise mask;\n        vec3 voronoiSamplePosition = fs_WorldPos;\n        voronoiSamplePosition.xy *= vec2(u_VoronoiScaleX, u_VoronoiScaleY);\n        voronoiSamplePosition.xy += vec2(u_VoronoiSpeedX, u_VoronoiSpeedY) * u_Time;\n        float voronoi = voronoiNoise(voronoiSamplePosition);\n        float ashMask = smoothstep(\n            u_AshThreshold - u_VoronoiEdgeWidth,\n            u_AshThreshold,\n            voronoi\n        );\n\n        // A second, independently seeded Voronoi layer named Tornado.\n        vec3 tornadoSamplePosition = fs_WorldPos;\n        tornadoSamplePosition.xy *= vec2(u_TornadoScaleX, u_TornadoScaleY);\n        tornadoSamplePosition.xy += vec2(u_TornadoSpeedX, u_TornadoSpeedY) * u_Time;\n        tornadoSamplePosition += vec3(17.3, 41.7, 9.2);\n        float tornado = voronoiNoise(tornadoSamplePosition);\n        float tornadoMask = smoothstep(\n            u_TornadoThreshold - u_TornadoEdgeWidth,\n            u_TornadoThreshold,\n            tornado\n        );\n        float poweredGaussianMask = pow(\n            clamp(fs_GaussianMask, 0.0, 1.0),\n            max(u_FireFadePower, 0.0001)\n        );\n        float gaussianFade = clamp(\n            poweredGaussianMask * u_FireFadeScalar,\n            0.0,\n            1.0\n        );\n        float gaussianOpacity = 1.0 - gaussianFade;\n        ashMask *= gaussianOpacity;\n        tornadoMask *= gaussianOpacity;\n\n        // Match the Fire Layer's Perlin mask, then invert it so the Lambert\n        // layer disappears exactly where the yellow fire layer is visible.\n        vec3 perlinSamplePosition = fs_WorldPos;\n        perlinSamplePosition.xy *= vec2(u_PerlinScaleX, u_PerlinScaleY);\n        perlinSamplePosition.xy += vec2(u_PerlinSpeedX, u_PerlinSpeedY) * u_Time;\n        float perlinValue = 1.0 - perlinNoise(perlinSamplePosition);\n        float fireLayer1Mask =\n            1.0 - step(u_PerlinThreshold, perlinValue);\n        float fireLayer2Mask =\n            1.0 - step(u_PerlinThreshold2, perlinValue);\n        float firePerlinMask = max(fireLayer1Mask, fireLayer2Mask);\n        float inverseFirePerlinMask = 1.0 - firePerlinMask;\n        float opacityMask = mix(\n            1.0,\n            inverseFirePerlinMask,\n            clamp(fs_GaussianMask, 0.0, 1.0)\n        );\n\n        if (opacityMask < 0.5) {\n            discard;\n        }\n\n\n        // Final Color Calculation\n        float fireFresnelMask = step(u_FresnelThreshold, fresnel);\n        fresnel *= fireFresnelMask;\n\n        float inverseStripeMask = 1.0 - fresnel;\n\n        vec3 fireBallColor =\n            diffuseColor.rgb\n            * fresnel;\n\n        vec3 fireBallInnerColor =\n            u_FireOrange.rgb\n            * inverseStripeMask;\n\n        fireBallColor += fireBallInnerColor;\n        fireBallColor = mix(\n            fireBallColor,\n            u_FresnelCenterColor.rgb,\n            centerFresnelMask\n        );\n\n        // Ash Dots\n\n        fireBallColor = mix(\n            fireBallColor,\n            u_AshColor.rgb,\n            ashMask\n        );\n\n        // Tornado Voronoi layer\n        fireBallColor = mix(\n            fireBallColor,\n            u_TornadoColor.rgb,\n            tornadoMask\n        );\n\n\n        vec3 finalColor = fireBallColor;\n\n        out_Col = vec4(\n            finalColor,\n            1.0\n        );\n}\n", A = "#version 300 es\n\nprecision highp float;\n\nin vec3 fs_WorldPos;\nin float fs_GaussianMask;\n\nuniform vec4 u_FireYellow;\nuniform vec4 u_FireLayer2Color;\nuniform float u_Time;\nuniform float u_PerlinSpeedX;\nuniform float u_PerlinSpeedY;\nuniform float u_PerlinScaleX;\nuniform float u_PerlinScaleY;\nuniform float u_PerlinThreshold;\nuniform float u_PerlinThreshold2;\nuniform float u_FireFadeScalar;\nuniform float u_FireFadePower;\n\nout vec4 out_Col;\n\n// Perlin Noise Functions =======================================================================\nvec3 gradientHash(vec3 latticePoint)\n{\n    vec3 hashInput = vec3(\n        dot(latticePoint, vec3(127.1, 311.7, 74.7)),\n        dot(latticePoint, vec3(269.5, 183.3, 246.1)),\n        dot(latticePoint, vec3(113.5, 271.9, 124.6))\n    );\n\n    vec3 gradient = -1.0 + 2.0 * fract(sin(hashInput) * 43758.5453123);\n    return normalize(gradient);\n}\n\nvec3 perlinFade(vec3 t)\n{\n    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);\n}\n\nfloat perlinNoise(vec3 samplePosition)\n{\n    vec3 cell = floor(samplePosition);\n    vec3 localPosition = fract(samplePosition);\n    vec3 blend = perlinFade(localPosition);\n\n    float n000 = dot(gradientHash(cell + vec3(0.0, 0.0, 0.0)), localPosition - vec3(0.0, 0.0, 0.0));\n    float n100 = dot(gradientHash(cell + vec3(1.0, 0.0, 0.0)), localPosition - vec3(1.0, 0.0, 0.0));\n    float n010 = dot(gradientHash(cell + vec3(0.0, 1.0, 0.0)), localPosition - vec3(0.0, 1.0, 0.0));\n    float n110 = dot(gradientHash(cell + vec3(1.0, 1.0, 0.0)), localPosition - vec3(1.0, 1.0, 0.0));\n    float n001 = dot(gradientHash(cell + vec3(0.0, 0.0, 1.0)), localPosition - vec3(0.0, 0.0, 1.0));\n    float n101 = dot(gradientHash(cell + vec3(1.0, 0.0, 1.0)), localPosition - vec3(1.0, 0.0, 1.0));\n    float n011 = dot(gradientHash(cell + vec3(0.0, 1.0, 1.0)), localPosition - vec3(0.0, 1.0, 1.0));\n    float n111 = dot(gradientHash(cell + vec3(1.0, 1.0, 1.0)), localPosition - vec3(1.0, 1.0, 1.0));\n\n    float nx00 = mix(n000, n100, blend.x);\n    float nx10 = mix(n010, n110, blend.x);\n    float nx01 = mix(n001, n101, blend.x);\n    float nx11 = mix(n011, n111, blend.x);\n    float nxy0 = mix(nx00, nx10, blend.y);\n    float nxy1 = mix(nx01, nx11, blend.y);\n    float rawNoise = mix(nxy0, nxy1, blend.z);\n\n    return clamp(rawNoise * 0.5 + 0.5, 0.0, 1.0);\n}\n// ====================================================================================================\n\nvoid main()\n{\n    vec3 samplePosition = fs_WorldPos;\n    samplePosition.xy *= vec2(u_PerlinScaleX, u_PerlinScaleY);\n    samplePosition.xy += vec2(u_PerlinSpeedX, u_PerlinSpeedY) * u_Time;\n\n    float perlinValue = 1.0 - perlinNoise(samplePosition);\n    float layer1Mask = 1.0 - step(u_PerlinThreshold, perlinValue);\n    float layer2Mask = 1.0 - step(u_PerlinThreshold2, perlinValue);\n    float opacity = max(layer1Mask, layer2Mask);\n\n    if (opacity < 0.5) {\n        discard;\n    }\n\n    // Layer 2 supplies the wider/base color. Layer 1 is drawn on top wherever\n    // its threshold is active.\n    vec4 fireLayerColor = mix(\n        u_FireLayer2Color,\n        u_FireYellow,\n        layer1Mask\n    );\n\n    float poweredGaussianMask = pow(\n        clamp(fs_GaussianMask, 0.0, 1.0),\n        max(u_FireFadePower, 0.0001)\n    );\n    float gaussianFade = clamp(\n        poweredGaussianMask * u_FireFadeScalar,\n        0.0,\n        1.0\n    );\n    float gaussianOpacity = 1.0 - gaussianFade;\n    out_Col = vec4(\n        fireLayerColor.rgb,\n        fireLayerColor.a * gaussianOpacity\n    );\n}\n", j = "#version 300 es\n\nprecision highp float;\n\nin vec3 fs_WorldPos;\nin float fs_GaussianMask;\n\nuniform float u_Time;\nuniform float u_FragmentSineFrequency;\nuniform float u_FragmentSineAmplitude;\nuniform float u_FragmentSineSpeed;\nuniform float u_FragmentSineMaskPower;\nuniform vec4 u_FragmentSineColor;\n\nout vec4 out_Col;\nconst vec3 backVector = normalize(vec3(-1.0, -1.0, -1.0));\n\nvoid main()\n{\n    float backPosition = dot(fs_WorldPos, backVector);\n    float sineValue = u_FragmentSineAmplitude * sin(\n        backPosition * u_FragmentSineFrequency\n        + u_Time * u_FragmentSineSpeed\n    );\n\n    if (sineValue < 0.0) {\n        discard;\n    }\n\n    float inverseGaussianMask = pow(\n        1.0 - fs_GaussianMask,\n        u_FragmentSineMaskPower\n    );\n\n    out_Col = vec4(\n        u_FragmentSineColor.rgb,\n        u_FragmentSineColor.a * sineValue * inverseGaussianMask\n    );\n}\n";
//#endregion
//#region portfolio/renderer.ts
function M(e, t, n, r = 1) {
	return _(e / 255, t / 255, n / 255, r);
}
function N(e, n = 6) {
	let r = e.getContext("webgl2", {
		antialias: !0,
		alpha: !0
	});
	if (!r) throw Error("WebGL 2 unavailable");
	S(r);
	let i = new E(r.VERTEX_SHADER, O);
	function o(e, a, o) {
		let s = new w(l(), a, n);
		s.create();
		let c = new D([i, new E(r.FRAGMENT_SHADER, o)]);
		return c.setModelMatrix(t()), c.setVertexAnimation(1.8, 0), {
			name: e,
			mesh: s,
			program: c
		};
	}
	let g = o("core", 1, k), _ = o("flame", 1.1, A), v = [
		g,
		_,
		o("waves", 1.2, j)
	];
	for (let { program: e } of [g, _]) e.setPerlinAnimation(2.8, 6), e.setPerlinScale(4.6, 1.6), e.setFireFadeParameters(1.3, .4), e.setFireColors(M(118, 0, 0), M(255, 122, 0), M(255, 255, 255), M(255, 207, 0), M(255, 219, 0));
	g.program.setFresnelParameters(.38, 1, 3.1, .57), g.program.setCenterFresnelParameters(0, 2, 4.1, .02), g.program.setVoronoiParameters(0, 7, 9.6, 4.2, .1), g.program.setAshParameters(M(80, 18, 18), .6), g.program.setTornadoParameters(0, 12, 10, .6, .42, .6, M(109, 0, 0));
	let y = M(255, 255, 255, .06), b = M(255, 255, 255, .48), x = l(), C = l(), T = u(0, -1, 0), N = m(l(), u(-1, -1, -1)), P = l(), F = t(), I = t(), L = .7;
	return r.enable(r.DEPTH_TEST), r.enable(r.BLEND), r.blendFuncSeparate(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA, r.ONE, r.ONE_MINUS_SRC_ALPHA), function({ time: t, yaw: n, pitch: i, tail: o, ripple: l, coverage: u, view: g }) {
		let _ = e.width / e.height, S = Math.sqrt(3) * .2 * o;
		f(C, N, S);
		let w = n - Math.PI / 4;
		d(x, Math.sin(w) * Math.cos(i), Math.sin(i), Math.cos(w) * Math.cos(i)), p(P, T, x, -h(T, x)), m(P, P);
		let E = Math.abs(h(N, P)) / (.92 * Math.tan(L / 2)), D = (1.2 + o - S) * (E + h(N, x)) + .5, O = Math.max(5.7 + 1.35 * Math.max(0, o - 1.5), D) * Math.max(1, 1.32 / _);
		p(x, C, x, O), c(F, x, C, T), s(I, L, _, .1, 32), a(I, I, F), r.viewport(0, 0, e.width, e.height), r.clear(r.COLOR_BUFFER_BIT | r.DEPTH_BUFFER_BIT);
		for (let { name: e, mesh: n, program: i } of v) (g === "final" || g === e) && (i.setTime(t), i.setViewProjMatrix(I), i.setCameraPosition(x), i.setVertexDeformation(l, 9.2, 13, 1), i.setTailDeformation(o, .35, 2), e === "waves" ? i.setFragmentSineParameters(8.2, .61, -30, 3.8, g === "waves" ? b : y) : i.setPerlinThreshold(.32, u), r.depthMask(e === "core"), i.draw(n));
		r.depthMask(!0);
	};
}
//#endregion
export { N as createFireball };
