export const ambientFragmentShader = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform vec3 uHighlightColor;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = uv - vec2(0.5, 0.52);
    p.x *= aspect;

    // Subtle atmospheric horizon beam inspired by dark fintech builder hero visuals
    float driftA = sin(uTime * 0.22) * 0.14;
    float driftB = cos(uTime * 0.18) * 0.10;

    vec2 lightA = vec2(0.32 + driftA, 0.34 + driftB * 0.5);
    vec2 lightB = vec2(-0.42 - driftA * 0.6, -0.28 + driftB);

    float glowA = exp(-dot(p - lightA, p - lightA) * 2.1);
    float glowB = exp(-dot(p - lightB, p - lightB) * 1.9);

    // Restrained diagonal architectural sheen
    float beam = exp(-pow((p.x * 0.65 + p.y * 1.15) - sin(uTime * 0.15) * 0.12, 2.0) * 10.0);
    beam *= smoothstep(1.3, 0.0, length(p));

    // Fine anti-banding film grain
    float grain = (hash(uv * uResolution * 0.35 + fract(uTime * 0.1)) - 0.5) * 0.018;

    vec3 color = uBaseColor;
    color = mix(color, uAccentColor, clamp(glowA * 0.26 + beam * 0.09, 0.0, 0.34));
    color = mix(color, uHighlightColor, clamp(glowB * 0.12 + pow(glowA, 2.2) * 0.14, 0.0, 0.22));
    color += grain;

    gl_FragColor = vec4(color, 1.0);
  }
`;
