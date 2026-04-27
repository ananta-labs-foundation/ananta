'use client';

import { useEffect, useRef } from 'react';
import { 
  Scene, 
  PerspectiveCamera, 
  WebGLRenderer, 
  Color, 
  AmbientLight, 
  PointLight, 
  Group, 
  Mesh, 
  BufferGeometry, 
  Float32BufferAttribute,
  DoubleSide,
  Vector3,
  ShaderMaterial,
  Clock,
  Box3,
} from 'three';

const HOME_HEADER_GAP_PX = 24;

function box3HasFiniteBounds(box: Box3): boolean {
  return (
    Number.isFinite(box.min.x) &&
    Number.isFinite(box.min.y) &&
    Number.isFinite(box.min.z) &&
    Number.isFinite(box.max.x) &&
    Number.isFinite(box.max.y) &&
    Number.isFinite(box.max.z)
  );
}

const FIT_MARGIN_NDC = 0.06;

function maxProjectedNdcExtent(
  camera: PerspectiveCamera,
  group: Group
): number {
  group.updateMatrixWorld(true);
  const box = new Box3().setFromObject(group);
  if (box.isEmpty() || !box3HasFiniteBounds(box)) return Infinity;

  const corners: ReadonlyArray<readonly [number, number, number]> = [
    [box.min.x, box.min.y, box.min.z],
    [box.max.x, box.min.y, box.min.z],
    [box.min.x, box.max.y, box.min.z],
    [box.max.x, box.max.y, box.min.z],
    [box.min.x, box.min.y, box.max.z],
    [box.max.x, box.min.y, box.max.z],
    [box.min.x, box.max.y, box.max.z],
    [box.max.x, box.max.y, box.max.z],
  ];

  const v = new Vector3();
  let maxAbs = 0;
  for (const [x, y, z] of corners) {
    v.set(x, y, z).project(camera);
    maxAbs = Math.max(maxAbs, Math.abs(v.x), Math.abs(v.y));
  }
  return maxAbs;
}

/** Uniform scale so the group fits the view; never larger than 1 (desktop framing). */
function computeInfinityFitScale(
  camera: PerspectiveCamera,
  group: Group,
  marginNdc: number
): number {
  const limit = 1 - marginNdc;
  group.scale.setScalar(1);
  let extent = maxProjectedNdcExtent(camera, group);
  if (!Number.isFinite(extent) || extent <= 0) return 1;
  if (extent <= limit) return 1;

  let scale = Math.min(1, limit / extent);
  group.scale.setScalar(scale);
  extent = maxProjectedNdcExtent(camera, group);
  if (Number.isFinite(extent) && extent > limit && extent > 0) {
    scale *= limit / extent;
    scale = Math.min(1, scale);
  }
  return scale;
}

function publishHomeHeaderOffset(
  shell: HTMLElement | null,
  canvas: HTMLCanvasElement,
  camera: PerspectiveCamera,
  group: Group,
  gapPx: number
) {
  if (!shell) return;

  const { w, h } = readCanvasLayoutSize(canvas);

  group.updateMatrixWorld(true);
  const box = new Box3().setFromObject(group);
  if (box.isEmpty() || !box3HasFiniteBounds(box)) return;

  const corners: ReadonlyArray<readonly [number, number, number]> = [
    [box.min.x, box.min.y, box.min.z],
    [box.max.x, box.min.y, box.min.z],
    [box.min.x, box.max.y, box.min.z],
    [box.max.x, box.max.y, box.min.z],
    [box.min.x, box.min.y, box.max.z],
    [box.max.x, box.min.y, box.max.z],
    [box.min.x, box.max.y, box.max.z],
    [box.max.x, box.max.y, box.max.z],
  ];

  const v = new Vector3();
  let maxY = 0;
  for (const [x, y, z] of corners) {
    v.set(x, y, z).project(camera);
    const screenY = (-v.y * 0.5 + 0.5) * h;
    if (screenY > maxY) maxY = screenY;
  }

  shell.style.setProperty(
    '--home-header-offset',
    `${Math.ceil(maxY + gapPx)}px`
  );
}

/** Layout size for CSS-sized canvases (avoids 0×0 clientWidth during first paint). */
function readCanvasLayoutSize(canvas: HTMLCanvasElement): { w: number; h: number } {
  const parent = canvas.parentElement;
  if (parent) {
    const rect = parent.getBoundingClientRect();
    const rw = Math.round(rect.width);
    const rh = Math.round(rect.height);
    if (rw > 0 && rh > 0) return { w: rw, h: rh };
  }
  const cw = canvas.clientWidth;
  const ch = canvas.clientHeight;
  if (cw > 0 && ch > 0) return { w: cw, h: ch };
  const vv = typeof window !== 'undefined' ? window.visualViewport : null;
  const vw = vv?.width ?? (typeof window !== 'undefined' ? window.innerWidth : 1);
  const vh = vv?.height ?? (typeof window !== 'undefined' ? window.innerHeight : 1);
  return { w: Math.max(1, Math.floor(vw)), h: Math.max(1, Math.floor(vh)) };
}

export function MobiusScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{
    scene: Scene;
    camera: PerspectiveCamera;
    renderer: WebGLRenderer;
    infinityGroup: Group;
    mobiusStrip: Mesh;
    animationId: number | null;
    clock: Clock;
  } | null>(null);
  
  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new Scene();
    scene.background = new Color(0x0a0a0f);

    const canvas = canvasRef.current;
    canvas.style.width = '';
    canvas.style.height = '';

    const { w: width, h: height } = readCanvasLayoutSize(canvas);

    const camera = new PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new WebGLRenderer({
      canvas,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);

    // Lighting
    const ambientLight = new AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new PointLight(0x6366f1, 2, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new PointLight(0x8b5cf6, 2, 100);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    // Create infinity symbol using the same Möbius geometry for consistency
    const infinityGroup = new Group();
    const infinityGeometry = createInfinityMobiusGeometry(1.5, 0.4, 200, 40);

    // Create flowing sand shader material
    const flowingSandMaterial = createFlowingSandMaterial();

    const infinityMesh = new Mesh(infinityGeometry, flowingSandMaterial);
    infinityGroup.add(infinityMesh);
    scene.add(infinityGroup);

    // Create Möbius strip in infinity shape (same geometry as infinity symbol)
    const mobiusGeometry = createInfinityMobiusGeometry(1.5, 0.4, 200, 40);
    
    // Use the same flowing sand material for visual consistency
    const mobiusStrip = new Mesh(mobiusGeometry, flowingSandMaterial);
    mobiusStrip.visible = false;
    scene.add(mobiusStrip);

    // Create clock for animation
    const clock = new Clock();

    // Store refs
    sceneRef.current = {
      scene,
      camera,
      renderer,
      infinityGroup,
      mobiusStrip,
      animationId: null,
      clock,
    };

    // Animation loop
    const animate = () => {
      if (!sceneRef.current) return;

      const elapsedTime = sceneRef.current.clock.getElapsedTime();
      
      // Update shader time uniform
      if (flowingSandMaterial.uniforms) {
        flowingSandMaterial.uniforms.time.value = elapsedTime;
      }

      sceneRef.current.renderer.render(sceneRef.current.scene, sceneRef.current.camera);
      sceneRef.current.animationId = requestAnimationFrame(animate);
    };

    animate();

    const syncSize = () => {
      if (!sceneRef.current || !canvasRef.current) return;
      const { camera, renderer, infinityGroup } = sceneRef.current;
      const canvas = canvasRef.current;
      const { w, h } = readCanvasLayoutSize(canvas);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const fitScale = computeInfinityFitScale(
        camera,
        infinityGroup,
        FIT_MARGIN_NDC
      );
      infinityGroup.scale.setScalar(fitScale);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);

      const shell = canvas.closest<HTMLElement>('[data-home-layout]');
      publishHomeHeaderOffset(shell, canvas, camera, infinityGroup, HOME_HEADER_GAP_PX);
    };

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(canvas);
    const roTarget = canvas.parentElement;
    if (roTarget) resizeObserver.observe(roTarget);

    window.addEventListener('resize', syncSize);
    const visualViewport = window.visualViewport;
    if (visualViewport) {
      visualViewport.addEventListener('resize', syncSize);
      visualViewport.addEventListener('scroll', syncSize);
    }
    syncSize();
    requestAnimationFrame(() => syncSize());

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncSize);
      if (visualViewport) {
        visualViewport.removeEventListener('resize', syncSize);
        visualViewport.removeEventListener('scroll', syncSize);
      }
      if (sceneRef.current?.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block min-h-0 min-w-0 h-full w-full flex-1 touch-none"
    />
  );
}

// Helper function to create Möbius strip following infinity shape
function createInfinityMobiusGeometry(
  scale: number,
  width: number,
  segments: number,
  heightSegments: number
): BufferGeometry {
  const geometry = new BufferGeometry();
  const vertices: number[] = [];
  const indices: number[] = [];
  const uvs: number[] = [];
  const normals: number[] = [];

  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    
    // Get point on infinity curve
    const x = (Math.cos(t) / (1 + Math.sin(t) * Math.sin(t))) * scale;
    const y = (Math.sin(t) * Math.cos(t) / (1 + Math.sin(t) * Math.sin(t))) * scale;
    
    // Calculate tangent (derivative of the curve)
    const dt = 0.01;
    const x2 = (Math.cos(t + dt) / (1 + Math.sin(t + dt) * Math.sin(t + dt))) * scale;
    const y2 = (Math.sin(t + dt) * Math.cos(t + dt) / (1 + Math.sin(t + dt) * Math.sin(t + dt))) * scale;
    
    const tangent = new Vector3(x2 - x, y2 - y, 0).normalize();
    
    // Möbius twist: rotate by π over the full loop
    const twist = (i / segments) * Math.PI;
    
    // Create perpendicular direction for the strip width
    const perpendicular = new Vector3(-tangent.y, tangent.x, 0);
    const normal = new Vector3(0, 0, 1);
    
    // Apply twist
    const cosTwist = Math.cos(twist);
    const sinTwist = Math.sin(twist);
    const twistedPerp = new Vector3(
      perpendicular.x * cosTwist + normal.x * sinTwist,
      perpendicular.y * cosTwist + normal.y * sinTwist,
      perpendicular.z * cosTwist + normal.z * sinTwist
    );
    const twistedNormal = new Vector3(
      -perpendicular.x * sinTwist + normal.x * cosTwist,
      -perpendicular.y * sinTwist + normal.y * cosTwist,
      -perpendicular.z * sinTwist + normal.z * cosTwist
    );

    for (let j = 0; j <= heightSegments; j++) {
      const v = (j / heightSegments - 0.5) * width;
      
      const px = x + twistedPerp.x * v;
      const py = y + twistedPerp.y * v;
      const pz = twistedPerp.z * v;

      vertices.push(px, py, pz);
      normals.push(twistedNormal.x, twistedNormal.y, twistedNormal.z);
      uvs.push(i / segments, j / heightSegments);
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < heightSegments; j++) {
      const a = i * (heightSegments + 1) + j;
      const b = a + heightSegments + 1;
      const c = a + 1;
      const d = b + 1;

      indices.push(a, b, c);
      indices.push(b, d, c);
    }
  }

  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);

  return geometry;
}

// Create flowing sand shader material
function createFlowingSandMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    uniforms: {
      time: { value: 0.0 },
      flowSpeed: { value: 0.5 },
      noiseScale: { value: 8.0 },
      baseColor: { value: new Color(0xf8f9fa) }, // Off-white base
      emissiveColor: { value: new Color(0xe9ecef) }, // Slightly warmer off-white glow
      emissiveIntensity: { value: 0.4 },
      brightnessMul: { value: 1.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vPosition;
      varying vec3 vNormal;
      
      void main() {
        vUv = uv;
        vPosition = position;
        vNormal = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform float flowSpeed;
      uniform float noiseScale;
      uniform vec3 baseColor;
      uniform vec3 emissiveColor;
      uniform float emissiveIntensity;
      uniform float brightnessMul;
      
      varying vec2 vUv;
      varying vec3 vPosition;
      varying vec3 vNormal;
      
      // Noise functions
      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }
      
      float noise(vec2 st) {
        vec2 i = floor(st);
        vec2 f = fract(st);
        
        float a = random(i);
        float b = random(i + vec2(1.0, 0.0));
        float c = random(i + vec2(0.0, 1.0));
        float d = random(i + vec2(1.0, 1.0));
        
        vec2 u = f * f * (3.0 - 2.0 * f);
        
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }
      
      float fbm(vec2 st) {
        float value = 0.0;
        float amplitude = 0.5;
        float frequency = 0.0;
        
        for (int i = 0; i < 4; i++) {
          value += amplitude * noise(st);
          st *= 2.0;
          amplitude *= 0.5;
        }
        return value;
      }
      
      void main() {
        // Create flowing motion along the infinity path
        vec2 flowUv = vUv;
        
        // Add time-based flow along the U coordinate (circumference)
        flowUv.x += time * flowSpeed;
        
        // Create layered noise for grain-like texture
        float noise1 = fbm(flowUv * noiseScale);
        float noise2 = fbm(flowUv * noiseScale * 2.0 + vec2(time * 0.3));
        float noise3 = fbm(flowUv * noiseScale * 4.0 + vec2(time * 0.1));
        
        // Combine noises for grain density
        float grainDensity = noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2;
        
        // Create flowing pattern with directional bias
        float flowPattern = sin(flowUv.x * 3.14159 * 2.0 + time * flowSpeed * 2.0) * 0.5 + 0.5;
        
        // Mix grain density with flow pattern
        float finalPattern = grainDensity * flowPattern;
        
        // Add subtle brightness variation along the path
        float brightnessVariation = sin(flowUv.x * 3.14159 * 4.0 + time * 0.2) * 0.1 + 0.9;
        
        // Create the flowing sand effect
        vec3 sandColor = baseColor * (0.7 + finalPattern * 0.3) * brightnessVariation;
        
        // Add emissive glow
        vec3 emissive = emissiveColor * emissiveIntensity * (0.5 + finalPattern * 0.5);
        
        // Combine base color with emissive; brightnessMul dims strip when overlay text is visible
        vec3 finalColor = (sandColor + emissive) * brightnessMul;
        
        // Add subtle transparency for depth
        float alpha = 0.95 + finalPattern * 0.05;
        
        gl_FragColor = vec4(finalColor, alpha);
      }
    `,
    transparent: true,
    side: DoubleSide,
  });
}
