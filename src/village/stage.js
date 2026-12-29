/* ---------- drawing a village with WebGL ---------- */
// This draws solid shapes with a black outline and flat shadows on the ground, and nothing else, which keeps it small and quick to start.
// There's only ever one, moved from map to map, as browsers allow a page just a few and close the oldest without asking.
// It draws only when it's told to, so a map that's standing still uses no battery.
const SUN = unit([-18, 34, 20]);
// Squashes anything flat along the sun's rays, just above the ground.
const SHADOW = [1, 0, 0, 0, -SUN[0] / SUN[1], 0, -SUN[2] / SUN[1], 0, 0, 0, 1, 0, 0, 0.1, 0, 1];
const WHOLE = placed();

// Gives nothing if this device can't. gone: called if the device takes it away, as it can when it's short of memory.
function openStage(gone) {
  const canvas = el("canvas", { class: "stage", "aria-hidden": "true" }),
    gl = canvas.getContext("webgl", { alpha: false, stencil: true, antialias: true });
  if (!gl) return null;
  const part = (type, code) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, code);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram();
  // Three steps of light, as in a cartoon.
  gl.attachShader(
    program,
    part(
      gl.VERTEX_SHADER,
      `attribute vec3 place; attribute vec3 way; attribute vec4 color;
      uniform mat4 view; uniform mat4 at;
      varying vec3 facing; varying vec3 paint;
      void main() { gl_Position = view * at * vec4(place, 1.0); facing = mat3(at[0].xyz, at[1].xyz, at[2].xyz) * way; paint = color.rgb; }`,
    ),
  );
  gl.attachShader(
    program,
    part(
      gl.FRAGMENT_SHADER,
      `precision mediump float;
      varying vec3 facing; varying vec3 paint; uniform vec3 sun; uniform vec4 only;
      void main() {
        float size = length(facing);
        float light = size < 0.01 ? 0.0 : dot(facing / size, sun);
        float shade = size < 0.01 ? 1.0 : light > 0.36 ? 1.0 : light > -0.2 ? 0.93 : 0.82;
        gl_FragColor = only.a > 0.0 ? only : vec4(paint * shade, 1.0);
      }`,
    ),
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const slot = name => gl.getAttribLocation(program, name),
    setting = name => gl.getUniformLocation(program, name),
    [place, way, color] = ["place", "way", "color"].map(slot),
    [view, at, sun, only] = ["view", "at", "sun", "only"].map(setting);
  for (const s of [place, way, color]) gl.enableVertexAttribArray(s);
  gl.uniform3fv(sun, SUN);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const stage = { canvas, lost: false };
  canvas.addEventListener("webglcontextlost", () => {
    stage.lost = true;
    gone();
  });
  // Sends a finished Solid to the graphics chip. free() takes it away again.
  stage.keep = ({ data, solid, edges }) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { buffer, solid, edges };
  };
  stage.free = thing => gl.deleteBuffer(thing.buffer);
  // Whether everything has worked so far. It's slow to ask, so not while anything moves.
  stage.isFine = () => !stage.lost && !gl.getError();
  // Gives everything back to the device.
  stage.quit = () => gl.getExtension("WEBGL_lose_context")?.loseContext();
  stage.resize = (w, h) => {
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
  };
  const use = thing => {
    gl.bindBuffer(gl.ARRAY_BUFFER, thing.buffer);
    gl.vertexAttribPointer(place, 3, gl.FLOAT, false, 20, 0);
    gl.vertexAttribPointer(way, 3, gl.BYTE, true, 20, 12);
    gl.vertexAttribPointer(color, 4, gl.UNSIGNED_BYTE, true, 20, 16);
  };
  const each = (things, does) => {
    for (const t of things) {
      use(t.thing);
      does(t);
    }
  };
  const solidly = t => {
    gl.uniformMatrix4fv(at, false, t.at || WHOLE);
    gl.drawArrays(gl.TRIANGLES, 0, t.thing.solid);
  };
  // land: the ground, which shadows fall on. around: what's beside it. things: everything standing on it. Each is { thing, at }.
  stage.draw = (camera, sky, land, around, things) => {
    if (stage.lost) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(...sky, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    gl.uniformMatrix4fv(view, false, camera);
    gl.uniform4f(only, 0, 0, 0, 0);
    // The ground leaves a mark wherever it's drawn, and a shadow wipes it off, so that two shadows are no darker than one, and none fall on the sea.
    gl.enable(gl.STENCIL_TEST);
    gl.stencilFunc(gl.ALWAYS, 1, 255);
    gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
    each([land], solidly);
    gl.stencilFunc(gl.EQUAL, 1, 255);
    gl.stencilOp(gl.KEEP, gl.KEEP, gl.ZERO);
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    gl.uniform4f(only, 0.1, 0.22, 0.03, 0.3);
    each(things, t => solidly({ thing: t.thing, at: combined(SHADOW, t.at || WHOLE) }));
    gl.uniform4f(only, 0, 0, 0, 0);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.disable(gl.STENCIL_TEST);
    const all = [...around, ...things];
    each(all, solidly);
    // Only the far side of each outline, which shows around the edge of its shape.
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.FRONT);
    each(all, t => {
      gl.uniformMatrix4fv(at, false, t.at || WHOLE);
      gl.drawArrays(gl.TRIANGLES, t.thing.solid, t.thing.edges);
    });
    gl.disable(gl.CULL_FACE);
  };
  return stage;
}
