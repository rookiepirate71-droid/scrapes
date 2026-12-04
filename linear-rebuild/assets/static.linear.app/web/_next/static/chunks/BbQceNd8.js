var e=class{static FULLSCREEN_VERTEX_SHADER=`#version 300 es
const vec2 positions[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 position = positions[gl_VertexID];
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;static createProgram(e,n,r){let i=t(e,e.VERTEX_SHADER,n),a=t(e,e.FRAGMENT_SHADER,r),o=e.createProgram();return!i||!a||!o?(e.deleteShader(i),e.deleteShader(a),e.deleteProgram(o),null):(e.attachShader(o,i),e.attachShader(o,a),e.linkProgram(o),e.deleteShader(i),e.deleteShader(a),e.getProgramParameter(o,e.LINK_STATUS)?o:(e.deleteProgram(o),null))}};function t(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}var n=`
const float TAU = 6.283185;
const float SCREEN_LINES = 0.18;
const float SCREEN_FLICKER = 0.04;
const float SCREEN_BLOOM = 0.04;

vec3 crtScreen(vec3 color, float row, float y, float clock, float lit, float pitch, float strength) {
  float phosphor = 0.5 + 0.5 * cos(row * TAU / pitch - clock * 6.0);
  float flicker = 0.5 + 0.5 * sin(clock * 7.3) * sin(clock * 2.1);
  float band = 1.0 - smoothstep(0.0, 0.16, abs(fract(y * 0.5 - clock * 0.11) - 0.5));
  float shade = lit * strength;
  color *= 1.0 - clamp(shade * (SCREEN_LINES * phosphor + SCREEN_FLICKER * flicker), 0.0, 1.0);
  return color + shade * SCREEN_BLOOM * band * vec3(0.55, 0.85, 0.7);
}
`;export{e as n,n as t};