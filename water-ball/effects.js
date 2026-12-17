const text = async path => {
  const response = await fetch(new URL(path, import.meta.url), { cache: 'no-cache' });
  if (!response.ok) throw new Error(`无法读取 VFX 资源：${path}`);
  return response.text();
};

export class WaterEffects {
  constructor(renderer) { this.renderer = renderer; this.gl = renderer.gl; }
  async init(scene) {
    const [vertex, fragment, curtain, parameters] = await Promise.all([
      text('./shaders/vfx.vert.glsl'), text('./shaders/vfx.frag.glsl'),
      text('./shaders/curtain.glsl'), text('./source/curtain-water-parameters.json').then(JSON.parse)
    ]);
    const defines = Object.entries(parameters).filter(([, value]) => typeof value === 'number')
      .map(([name, value]) => `#define P_${name.replace(/[^a-zA-Z0-9_]/g, '_')} ${Number(value).toFixed(10)}`).join('\n')
      + `\n#define P_Param vec3(${parameters.Param.R},${parameters.Param.G},${parameters.Param.B})`;
    this.programs = [0, 1, 2].map(kind => this.renderer.program(
      vertex.replace('// EFFECT', `#define EFFECT_KIND ${kind}`).replace('// PARAMETERS', defines).replace('// CURTAIN', curtain),
      fragment.replace('// EFFECT', `#define EFFECT_KIND ${kind}`).replace('// SCENE', scene)
        .replace('// PARAMETERS', defines).replace('// CURTAIN', curtain)
    ));
    const gl = this.gl;
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0,0, 1,0, 0,1, 1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
    gl.bindVertexArray(null);
    this.textures = await Promise.all([
      ['uBubble', 'vfx-bubble.png', true], ['uEyeNormal', 'vfx-sphere-normal.png', false], ['uSplash', 'vfx-splash-atlas.png', true]
    ].map(async ([uniform, file, srgb], index) => ({ uniform, unit: index + 9,
      texture: await this.renderer.loadTexture(new URL(`./assets/${file}?v=1`, import.meta.url), srgb) })));
    gl.bindTexture(gl.TEXTURE_2D, this.textures[0].texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.sceneTexture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.sceneTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return this;
  }
  render(camera, { time, progress, isolate, width, height, curtainView = 0, spriteInspect = false, dropView = 0, dropAge = .35, normal = 1, foam = 1, displacement = 1 }) {
    const gl = this.gl, renderer = this.renderer;
    // Curtain first, then free droplets and splash. Particle depth writes stay off.
    for (const [kind, stage, count] of [[2,10,1], [0,9,36], [1,11,120]]) {
      const strength = isolate ? (isolate === stage ? 1 : 0) : Math.max(0, Math.min(1, progress - stage + 1));
      if (!strength) continue;
      gl.activeTexture(gl.TEXTURE8); gl.bindTexture(gl.TEXTURE_2D, this.sceneTexture);
      gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, width, height, 0);
      const p = this.programs[kind]; gl.useProgram(p.program);
      const uniform = name => renderer.uniform(p, name);
      gl.uniformMatrix4fv(uniform('uViewProjection'), false, camera.matrix);
      for (const [name, value] of Object.entries({ uCamera:camera.eye, uForward:camera.forward, uRight:camera.right, uUp:camera.up })) gl.uniform3fv(uniform(name), value);
      gl.uniform2f(uniform('uResolution'), width, height);
      gl.uniform1f(uniform('uTime'), time); gl.uniform1f(uniform('uStrength'), strength);
      gl.uniform1f(uniform('uNormalStrength'), normal); gl.uniform1f(uniform('uFoamStrength'), foam);
      gl.uniform1f(uniform('uDisplacement'), displacement);
      gl.uniform1i(uniform('uCurtainView'), curtainView);
      gl.uniform1i(uniform('uSpriteInspect'), Number(spriteInspect));
      gl.uniform1i(uniform('uDropView'), dropView);
      gl.uniform1f(uniform('uDropAge'), Math.max(0,Math.min(1,dropAge)));
      gl.uniform1i(uniform('uSceneColor'), 8);
      for (const t of [...renderer.textures, ...this.textures]) {
        gl.activeTexture(gl.TEXTURE0 + t.unit); gl.bindTexture(gl.TEXTURE_2D, t.texture);
        gl.uniform1i(uniform(t.uniform), t.unit);
      }
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.depthMask(false);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(this.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, spriteInspect?1:count);
      gl.bindVertexArray(null); gl.disable(gl.BLEND); gl.depthMask(true);
    }
  }
}
