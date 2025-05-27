import mitt from "mitt";
import {
  Camera,
  DoubleSide,
  Mesh,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Texture,
  TextureLoader,
  Vector2,
  Vector4,
  WebGLRenderer,
} from "three";
import fragmentShader from "./glsl/fragment.glsl";
import vertexShader from "./glsl/vertex.glsl";

export interface iItem {
  dom: HTMLElement;
  mesh: Mesh;
  shader: ShaderMaterial;
  width: number;
  height: number;
  x: number;
  y: number;
  top: number;
  dynamic?: boolean;
}

interface ThreeStoreType {
  scene: Scene | null;
  camera: Camera | null;
  renderer: WebGLRenderer | null;
  geometry: PlaneGeometry;
  shader: ShaderMaterial;
  items: iItem[];
  emitter: ReturnType<typeof mitt>;
  loader: TextureLoader;
  gradient: Texture | null;
}

const threeStore: ThreeStoreType = {
  scene: null,
  camera: null,
  renderer: null,
  geometry: new PlaneGeometry(1, 1, 1, 1),
  shader: new ShaderMaterial({
    uniforms: {
      u_contain: { value: true },
      u_texture: { value: null },
      u_gradient: { value: null },
      u_heatmap: { value: false },
      u_radius: { value: 1.25 },
      u_domXY: { value: new Vector2(0, 0) },
      u_domWH: { value: new Vector2(1, 1) },
      u_resolution: { value: new Vector2(1, 1) },
      u_mouseP: { value: new Vector2(0, 0) },
      u_mouseN: { value: new Vector2(0, 0) },
      u_aspect: { value: 1 },
      u_size: { value: 1 },
      u_scrollOffset: { value: new Vector2(0, 0) },
      u_time: { value: 0 },
      u_strength: { value: 0 },
      u_velocity: { value: 0 },
      u_rands: { value: new Vector4(0, 0, 0, 0) },
      u_direction: { value: 1 },
      u_progress: { value: 0 },
      u_glitchFrequency: { value: 0 },
      u_glitchInterval: { value: 0 },
      u_bands: { value: 0 },
      u_id: { value: 0 },
    },
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    side: DoubleSide,
    transparent: true,
    depthTest: false,
  }),
  items: [],
  emitter: mitt(),
  loader: new TextureLoader(),
  gradient: null,
};

export default threeStore;
