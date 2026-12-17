import { mat4, vec3, vec4 } from 'gl-matrix';
import { setGL } from '../src/globals';
import Icosphere from '../src/geometry/Icosphere';
import ShaderProgram, { Shader } from '../src/rendering/gl/ShaderProgram';
import vertex from '../src/shaders/lambert-vert.glsl?raw';
import core from '../src/shaders/lambert-frag.glsl?raw';
import flame from '../src/shaders/fire-layer-frag.glsl?raw';
import waves from '../src/shaders/sine-layer-frag.glsl?raw';

type View = 'final' | 'core' | 'flame' | 'waves';
interface Frame {
  time: number;
  yaw: number;
  pitch: number;
  tail: number;
  ripple: number;
  coverage: number;
  view: View;
}

function color(r: number, g: number, b: number, a = 1) {
  return vec4.fromValues(r / 255, g / 255, b / 255, a);
}

// Keep the original meshes, programs and art direction. Use fewer subdivisions
// on the site so the browser doesn't build four million triangles on page load.
export function createFireball(canvas: HTMLCanvasElement, subdivisions = 6) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (!gl) throw new Error('WebGL 2 unavailable');
  setGL(gl);
  const vert = new Shader(gl.VERTEX_SHADER, vertex);
  function layer(name: View, radius: number, frag: string) {
    const mesh = new Icosphere(vec3.create(), radius, subdivisions);
    mesh.create();
    const program = new ShaderProgram([vert, new Shader(gl.FRAGMENT_SHADER, frag)]);
    program.setModelMatrix(mat4.create());
    program.setVertexAnimation(1.8, 0);
    return { name, mesh, program };
  }
  const body = layer('core', 1, core);
  const fire = layer('flame', 1.1, flame);
  const wave = layer('waves', 1.2, waves);
  const layers = [body, fire, wave];

  // Fixed values are from the original controls in src/main.ts.
  for (const { program } of [body, fire]) {
    program.setPerlinAnimation(2.8, 6);
    program.setPerlinScale(4.6, 1.6);
    program.setFireFadeParameters(1.3, 0.4);
    program.setFireColors(color(118, 0, 0), color(255, 122, 0), color(255, 255, 255),
      color(255, 207, 0), color(255, 219, 0));
  }
  body.program.setFresnelParameters(0.38, 1, 3.1, 0.57);
  body.program.setCenterFresnelParameters(0, 2, 4.1, 0.02);
  body.program.setVoronoiParameters(0, 7, 9.6, 4.2, 0.1);
  body.program.setAshParameters(color(80, 18, 18), 0.6);
  body.program.setTornadoParameters(0, 12, 10, 0.6, 0.42, 0.6, color(109, 0, 0));

  const white = color(255, 255, 255, 0.06);
  const whiteSolo = color(255, 255, 255, 0.48);
  const eye = vec3.create(), center = vec3.create(), up = vec3.fromValues(0, -1, 0);
  const axis = vec3.normalize(vec3.create(), vec3.fromValues(-1, -1, -1));
  const screenUp = vec3.create();
  const camera = mat4.create(), projection = mat4.create();
  const fov = 0.70;
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return function draw({ time, yaw, pitch, tail, ripple, coverage, view }: Frame) {
    const aspect = canvas.width / canvas.height;
    // Project the tip onto the camera's up axis. Leave room when the tail
    // swings vertically toward the camera, keeping the default framing otherwise.
    const offset = Math.sqrt(3) * 0.20 * tail;
    vec3.scale(center, axis, offset);
    const angle = yaw - Math.PI / 4;
    vec3.set(eye, Math.sin(angle) * Math.cos(pitch), Math.sin(pitch), Math.cos(angle) * Math.cos(pitch));
    vec3.scaleAndAdd(screenUp, up, eye, -vec3.dot(up, eye));
    vec3.normalize(screenUp, screenUp);
    const projected = Math.abs(vec3.dot(axis, screenUp)) / (0.92 * Math.tan(fov / 2));
    const tipDistance = (1.2 + tail - offset) * (projected + vec3.dot(axis, eye)) + 0.5;
    const distance = Math.max(5.7 + 1.35 * Math.max(0, tail - 1.5), tipDistance) * Math.max(1, 1.32 / aspect);
    vec3.scaleAndAdd(eye, center, eye, distance);
    mat4.lookAt(camera, eye, center, up);
    mat4.perspective(projection, fov, aspect, 0.1, 32);
    mat4.multiply(projection, projection, camera);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    for (const { name, mesh, program } of layers) {
      if (view !== 'final' && view !== name) continue;
      program.setTime(time);
      program.setViewProjMatrix(projection);
      program.setCameraPosition(eye);
      program.setVertexDeformation(ripple, 9.2, 13, 1);
      program.setTailDeformation(tail, 0.35, 2);
      if (name === 'waves') {
        // Only the isolated study boosts the nearly transparent outer shell.
        program.setFragmentSineParameters(8.2, 0.61, -30, 3.8, view === 'waves' ? whiteSolo : white);
      } else {
        program.setPerlinThreshold(0.32, coverage);
      }
      gl.depthMask(name === 'core');
      program.draw(mesh);
    }
    gl.depthMask(true);
  };
}
