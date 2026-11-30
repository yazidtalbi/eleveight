import {
  ACESFilmicToneMapping, Box2, Color, DirectionalLight, ExtrudeGeometry, Float32BufferAttribute,
  MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PerspectiveCamera,
  PlaneGeometry, PMREMGenerator, Scene, SRGBColorSpace, TextureLoader, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

const settings = {
  geometry: {
    width: 4,
    depthRatio: 0.08,
    bevelSizeRatio: 0.011,
    bevelThicknessRatio: 0.009,
    curveSegments: 128,
    bevelSegments: 5,
    creaseAngle: MathUtils.degToRad(43),
  },
  palette: {
    navy: '#081d44',
    blue: '#246ec8',
    highlight: '#499eef',
  },
  material: {
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.12,
    clearcoat: 0.24,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.65,
  },
  reflection: {
    source: '/images/hero-office-reflection.webp',
    scale: [0.76, 0.76],
    offset: [0.055, 0.025],
    travel: 0.085,
    strength: 0.45,
    intensity: 0.87,
    softness: 1.15,
    saturation: 0.68,
  },
  lighting: {
    studioBackground: '#26364c',
    exposure: 0.76,
    panels: [
      { size: [3.2, 5.9], position: [-3.6, 1.8, 3.1], color: '#e8f5ff', intensity: 3.2 },
      { size: [6.2, 1.4], position: [0.1, 4.6, 1.4], color: '#f5faff', intensity: 2.5 },
      { size: [1.25, 4.2], position: [4, -0.1, 1.3], color: '#77d8ed', intensity: 2.2 },
      { size: [3.2, 2.2], position: [-0.7, -3.5, -2.5], color: '#608fbd', intensity: 0.95 },
    ],
  },
  motion: {
    restX: -0.14,
    restY: -0.31,
    restZ: -0.018,
    rangeX: 0.12,
    rangeY: 0.23,
    damping: 8,
    entrance: { duration: 0.9, x: 0.04, y: 0.14, z: -0.025 },
  },
  camera: { fov: 32, height: 4.65, minWidth: 4.72 },
  renderer: { maxPixelRatio: 1.7 },
} as const;

function createGeometry(svg: string) {
  const { geometry: options } = settings;
  // SVGLoader keeps the closed outline and its openings in the same shape.
  const shapes = new SVGLoader().parse(svg).paths.flatMap(path => path.toShapes());
  const bounds = new Box2().setFromPoints(shapes.flatMap(shape => shape.getPoints(options.curveSegments)));
  const width = bounds.max.x - bounds.min.x;
  if (shapes.length === 0 || !Number.isFinite(width) || width <= 0) throw new Error('Invalid hero symbol outline');

  const geometry = new ExtrudeGeometry(shapes, {
    depth: width * options.depthRatio,
    steps: 1,
    curveSegments: options.curveSegments,
    bevelEnabled: true,
    bevelSize: width * options.bevelSizeRatio,
    bevelThickness: width * options.bevelThicknessRatio,
    bevelSegments: options.bevelSegments,
  });
  const flat = geometry.getAttribute('normal').array.slice();
  const smooth = toCreasedNormals(geometry, options.creaseAngle).getAttribute('normal');
  for (const group of geometry.groups) {
    if (group.materialIndex === 0) {
      const start = group.start * 3;
      const end = (group.start + group.count) * 3;
      smooth.array.set(flat.subarray(start, end), start);
    }
  }

  geometry.center();
  const scale = options.width / width;
  geometry.scale(scale, scale, scale);
  geometry.rotateX(Math.PI);

  // Bake the color into mesh space so the gradient follows the symbol as it tilts.
  const { navy, blue, highlight } = settings.palette;
  const dark = new Color(navy);
  const mid = new Color(blue);
  const accent = new Color(highlight);
  const color = new Color();
  const position = geometry.getAttribute('position');
  const colors = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) {
    const progress = MathUtils.clamp(0.5 + (position.getY(i) * 0.87 + position.getX(i) * 0.33) / options.width, 0, 1);
    if (progress < 0.58) color.copy(dark).lerp(mid, MathUtils.smoothstep(progress, 0, 0.58));
    else color.copy(mid).lerp(accent, MathUtils.smoothstep(progress, 0.58, 1));
    color.toArray(colors, i * 3);
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  return geometry;
}

function createEnvironment(renderer: WebGLRenderer) {
  const studio = new Scene();
  studio.background = new Color(settings.lighting.studioBackground);
  const panels = settings.lighting.panels.map(panel => {
    const mesh = new Mesh(
      new PlaneGeometry(...panel.size),
      new MeshBasicMaterial({ color: new Color(panel.color).multiplyScalar(panel.intensity), toneMapped: false }),
    );
    mesh.position.fromArray(panel.position);
    mesh.lookAt(0, 0, 0);
    studio.add(mesh);
    return mesh;
  });
  const generator = new PMREMGenerator(renderer);
  try {
    return generator.fromScene(studio, 0.04);
  } finally {
    generator.dispose();
    for (const panel of panels) {
      panel.geometry.dispose();
      panel.material.dispose();
    }
  }
}

function createReflectiveFace(onLoad: () => void) {
  const material = new MeshPhysicalMaterial(settings.material);
  const { reflection, motion } = settings;
  const restNormal = new Vector3(
    Math.sin(motion.restY),
    -Math.sin(motion.restX) * Math.cos(motion.restY),
    Math.cos(motion.restX) * Math.cos(motion.restY),
  );
  const ready = { value: 0 };
  const texture = new TextureLoader().load(reflection.source, () => {
    ready.value = 1;
    onLoad();
  }, undefined, () => {
    // The physical material already provides the brand gradient if the photo is unavailable.
  });
  texture.colorSpace = SRGBColorSpace;
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, {
      building: { value: texture },
      buildingReady: ready,
      reflectionScale: { value: new Vector2(...reflection.scale).divideScalar(settings.geometry.width) },
      reflectionOffset: { value: new Vector2(...reflection.offset) },
      reflectionNormal: { value: restNormal },
      reflectionTravel: { value: reflection.travel },
      reflectionStrength: { value: reflection.strength },
      reflectionIntensity: { value: reflection.intensity },
      reflectionSoftness: { value: reflection.softness },
      reflectionSaturation: { value: reflection.saturation },
    });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vReflectionPosition;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvReflectionPosition = position.xy;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec2 vReflectionPosition;
        uniform sampler2D building;
        uniform float buildingReady, reflectionTravel, reflectionStrength, reflectionIntensity;
        uniform float reflectionSoftness, reflectionSaturation;
        uniform vec2 reflectionScale, reflectionOffset;
        uniform vec3 reflectionNormal;
      `)
      .replace('#include <opaque_fragment>', `
        if (buildingReady > 0.5) {
          vec3 viewRay = inverseTransformDirection(-vViewPosition, viewMatrix);
          vec3 worldNormal = inverseTransformDirection(normal, viewMatrix);
          vec3 shift = reflect(viewRay, worldNormal) - reflect(viewRay, reflectionNormal);
          vec2 uv = 0.5 + vReflectionPosition * reflectionScale + reflectionOffset + shift.xy * reflectionTravel;
          vec3 photo = texture2D(building, uv, reflectionSoftness).rgb;
          float luminance = dot(photo, vec3(0.2126, 0.7152, 0.0722));
          vec3 reflectionColor = mix(vec3(luminance), photo, reflectionSaturation);
          float grazing = 1.0 - clamp(dot(-viewRay, worldNormal), 0.0, 1.0);
          float reflectionMix = reflectionStrength * mix(0.68, 1.0, grazing);
          outgoingLight = mix(outgoingLight, reflectionColor * reflectionIntensity, reflectionMix);
        }
        #include <opaque_fragment>
      `);
  };
  return { material, texture };
}

export function mountGlassSymbol(
  host: HTMLElement,
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  svg: string,
) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor('#051630', 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = settings.lighting.exposure;

  const geometry = createGeometry(svg);
  const edgeMaterial = new MeshPhysicalMaterial(settings.material);
  const face = createReflectiveFace(schedule);
  const scene = new Scene();
  const environment = createEnvironment(renderer);
  scene.environment = environment.texture;
  const key = new DirectionalLight('#edf6ff', 1.25);
  key.position.set(-3, 5, 6);
  scene.add(key);

  const { motion, camera: framing } = settings;
  const camera = new PerspectiveCamera(framing.fov, 1, 0.1, 40);
  const symbol = new Mesh(geometry, [face.material, edgeMaterial]);
  symbol.rotation.set(motion.restX, motion.restY, motion.restZ);
  scene.add(symbol);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const area = host.closest<HTMLElement>('.home-hero') ?? host;
  let visible = true;
  let destroyed = false;
  let frame = 0;
  let previousTime = 0;
  let entranceElapsed = 0;
  let targetX: number = motion.restX;
  let targetY: number = motion.restY;

  function schedule() {
    if (visible && !destroyed && !frame) frame = requestAnimationFrame(draw);
  }

  function draw(time: number) {
    frame = 0;
    if (!visible || destroyed) return;
    const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 1 / 60;
    previousTime = time;
    const { entrance } = motion;
    if (reduced.matches) {
      entranceElapsed = entrance.duration;
      symbol.rotation.set(motion.restX, motion.restY, motion.restZ);
    } else if (entranceElapsed < entrance.duration) {
      const remaining = (1 - entranceElapsed / entrance.duration) ** 3;
      symbol.rotation.set(
        motion.restX + entrance.x * remaining,
        motion.restY + entrance.y * remaining,
        motion.restZ + entrance.z * remaining,
      );
      entranceElapsed = Math.min(entrance.duration, entranceElapsed + delta);
      if (entranceElapsed === entrance.duration) {
        symbol.rotation.set(motion.restX, motion.restY, motion.restZ);
      }
    } else {
      symbol.rotation.x = MathUtils.damp(symbol.rotation.x, targetX, motion.damping, delta);
      symbol.rotation.y = MathUtils.damp(symbol.rotation.y, targetY, motion.damping, delta);
    }
    renderer.render(scene, camera);
    if (host.dataset.state !== 'ready') host.dataset.state = 'ready';
    const trackingPointer = !reduced.matches && Math.abs(symbol.rotation.x - targetX) + Math.abs(symbol.rotation.y - targetY) > 0.001;
    if (entranceElapsed < entrance.duration || trackingPointer) schedule();
    else previousTime = 0;
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, settings.renderer.maxPixelRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const heightToFit = Math.max(framing.height, framing.minWidth / camera.aspect);
    camera.position.z = heightToFit / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)));
    camera.updateProjectionMatrix();
    schedule();
  }

  function reset() {
    targetX = motion.restX;
    targetY = motion.restY;
    schedule();
  }

  function followPointer(event: PointerEvent) {
    if (reduced.matches || event.pointerType === 'touch' || !visible || entranceElapsed < motion.entrance.duration) return;
    const bounds = host.getBoundingClientRect();
    const x = MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1);
    const y = MathUtils.clamp((event.clientY - bounds.top) / bounds.height * 2 - 1, -1, 1);
    targetX = motion.restX + y * motion.rangeX;
    targetY = motion.restY + x * motion.rangeY;
    schedule();
  }

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
  }

  const sizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
    else {
      stopFrame();
      reset();
    }
  });
  sizeObserver.observe(host);
  visibilityObserver.observe(host);
  area.addEventListener('pointermove', followPointer, { passive: true });
  area.addEventListener('pointerleave', reset);
  reduced.addEventListener('change', reset);
  resize();

  return () => {
    destroyed = true;
    delete host.dataset.state;
    stopFrame();
    sizeObserver.disconnect();
    visibilityObserver.disconnect();
    area.removeEventListener('pointermove', followPointer);
    area.removeEventListener('pointerleave', reset);
    reduced.removeEventListener('change', reset);
    environment.dispose();
    face.texture.dispose();
    face.material.dispose();
    edgeMaterial.dispose();
    geometry.dispose();
    renderer.dispose();
  };
}
