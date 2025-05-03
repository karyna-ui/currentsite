import mitt from "mitt";
import {
  Camera,
  Mesh,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector2,
  Vector4,
  WebGLRenderer,
} from "three";
import fragmentShader from "./glsl/fragment.glsl";
import vertexShader from "./glsl/vertex.glsl";

interface iItem {
  dom: HTMLElement;
  mesh: Mesh;
  shader: ShaderMaterial;
  width: number;
  height: number;
  x: number;
  y: number;
  top: number;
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
}

const loader = new TextureLoader();
const gradient = loader.loadAsync("/textures/gradient-map.png");

const threeStore: ThreeStoreType = {
  scene: null,
  camera: null,
  renderer: null,
  geometry: new PlaneGeometry(1, 1, 1, 1),
  shader: new ShaderMaterial({
    uniforms: {
      u_texture: { value: null },
      u_gradient: { value: gradient },
      u_domXY: { value: new Vector2(0, 0) },
      u_domWH: { value: new Vector2(1, 1) },
      u_resolution: { value: new Vector2(1, 1) },
      u_scrollOffset: { value: new Vector2(0, 0) },
      u_time: { value: 0 },
      u_strength: { value: 0 },
      u_rands: { value: new Vector4(0, 0, 0, 0) },
      u_id: { value: 0 },
    },
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    transparent: true,
    depthTest: false,
  }),
  items: [],
  emitter: mitt(),
  loader: new TextureLoader(),
};

export default threeStore;
