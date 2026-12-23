import { Color, ShaderMaterial, Vector2 } from 'three';
import { ambientFragmentShader } from '@/shaders/fragment/ambient.frag.glsl';
import { ambientVertexShader } from '@/shaders/vertex/ambient.vert.glsl';

export interface AmbientMaterialUniforms {
  uTime: { value: number };
  uResolution: { value: Vector2 };
  uBaseColor: { value: Color };
  uAccentColor: { value: Color };
  uHighlightColor: { value: Color };
}

/**
 * Factory for the subtle obsidian + electric-blue hero atmosphere ShaderMaterial.
 * Call `material.dispose()` when tearing down the WebGL scene.
 */
export function createAmbientMaterial(
  width: number,
  height: number,
): ShaderMaterial {
  const uniforms: AmbientMaterialUniforms = {
    uTime: { value: 0 },
    uResolution: { value: new Vector2(width, height) },
    uBaseColor: { value: new Color('#040507') },
    uAccentColor: { value: new Color('#214fe0') },
    uHighlightColor: { value: new Color('#82a7ff') },
  };

  return new ShaderMaterial({
    vertexShader: ambientVertexShader,
    fragmentShader: ambientFragmentShader,
    uniforms: { ...uniforms },
    depthWrite: false,
  });
}
