'use client';

import { useEffect, useRef, useState } from 'react';
import { 
  Scene, 
  PerspectiveCamera, 
  WebGLRenderer, 
  Color, 
  AmbientLight, 
  PointLight, 
  Group, 
  MeshStandardMaterial, 
  Mesh, 
  BufferGeometry, 
  Float32BufferAttribute,
  DoubleSide,
  Vector3,
  TubeGeometry,
  CatmullRomCurve3,
  ShaderMaterial,
  Clock
} from 'three';

interface MobiusSceneProps {
  scrollProgress: number;
}

/** Keep in sync with `WALK_START`, `TEXT_DELAY`, `WALK_END` in `scrollContent.tsx` */
const SCROLL_WALK_START = 0.25;
const SCROLL_TEXT_DELAY = 0.02;
const SCROLL_WALK_END = 0.9;
const SCROLL_TEXT_START = SCROLL_WALK_START + SCROLL_TEXT_DELAY;

/** Strip brightness multiplier when section text is on screen (1 = unchanged) */
const STRIP_READABILITY_BRIGHTNESS = 0.62;
const READABILITY_FADE_SCROLL = 0.025;

export function MobiusScene({ scrollProgress }: MobiusSceneProps) {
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
  
  const [circulationPosition, setCirculationPosition] = useState(0);
  const [totalRange, setTotalRange] = useState(1);

  // Listen for circulation position updates
  useEffect(() => {
    const handleCirculationUpdate = (event: CustomEvent) => {
      setCirculationPosition(event.detail.position);
      setTotalRange(event.detail.totalRange);
    };
    
    window.addEventListener('mobius-circulation-update', handleCirculationUpdate as EventListener);
    return () => {
      window.removeEventListener('mobius-circulation-update', handleCirculationUpdate as EventListener);
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new Scene();
    scene.background = new Color(0x0a0a0f);

    const camera = new PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    const renderer = new WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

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

    // Handle resize
    const handleResize = () => {
      if (!sceneRef.current) return;
      const { camera, renderer } = sceneRef.current;

      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (sceneRef.current?.animationId) {
        cancelAnimationFrame(sceneRef.current.animationId);
      }
      renderer.dispose();
    };
  }, []);

  // Update scene based on scroll
  useEffect(() => {
    if (!sceneRef.current) return;

    const { camera, infinityGroup, mobiusStrip } = sceneRef.current;

    // Phase 0: Static infinity (0 - 0.08)
    if (scrollProgress < 0.08) {
      infinityGroup.visible = true;
      infinityGroup.scale.setScalar(1);
      infinityGroup.rotation.y = 0;
      mobiusStrip.visible = false;
      camera.position.set(0, 0, 8);
      camera.lookAt(0, 0, 0);
    }
    // Phase 1: Morph infinity to Möbius (0.08 - 0.15)
    else if (scrollProgress < 0.15) {
      const morphProgress = (scrollProgress - 0.08) / 0.07;
      
      if (morphProgress < 0.5) {
        // Fade out infinity while rotating it
        infinityGroup.visible = true;
        infinityGroup.rotation.y = morphProgress * Math.PI * 2;
        infinityGroup.scale.setScalar(1 + morphProgress * 0.5);
        mobiusStrip.visible = false;
      } else {
        // Fade in mobius
        infinityGroup.visible = false;
        mobiusStrip.visible = true;
        const appearProgress = (morphProgress - 0.5) * 2;
        mobiusStrip.scale.setScalar(appearProgress);
        mobiusStrip.rotation.set(0, 0, 0);
      }
      
      camera.position.set(0, 0, 8);
      camera.lookAt(0, 0, 0);
    }
    // Phase 2: Zoom in and land on the strip (0.15 - 0.25)
    else if (scrollProgress < 0.25) {
      infinityGroup.visible = false;
      mobiusStrip.visible = true;
      mobiusStrip.scale.setScalar(1);
      
      const zoomProgress = (scrollProgress - 0.15) / 0.1;
      
      // Move camera closer and position it on the strip
      const startZ = 8;
      const endZ = 3;
      const startY = 0;
      const endY = -0.3;
      
      camera.position.x = 0;
      camera.position.y = startY + (endY - startY) * zoomProgress;
      camera.position.z = startZ + (endZ - startZ) * zoomProgress;
      
      // Rotate strip slightly to show the surface
      mobiusStrip.rotation.x = zoomProgress * 0.2;
      mobiusStrip.rotation.y = 0;
      
      camera.lookAt(0, 0, 0);
    }
    // Phase 3: Walk along the Möbius strip (0.25 - 0.9)
    else if (scrollProgress < 0.9) {
      infinityGroup.visible = false;
      mobiusStrip.visible = true;
      mobiusStrip.scale.setScalar(1);
      mobiusStrip.rotation.set(0, 0, 0);

      // Use circulation position instead of calculating from scrollProgress
      // circulationPosition is in [0, totalRange] where totalRange can be > 1
      const t = circulationPosition * Math.PI * 2; // Convert to radians (can be > 2π)
      const scale = 1.5;
      
      // Current position on the infinity curve
      const x = (Math.cos(t) / (1 + Math.sin(t) * Math.sin(t))) * scale;
      const y = (Math.sin(t) * Math.cos(t) / (1 + Math.sin(t) * Math.sin(t))) * scale;
      
      // Calculate tangent (direction of movement)
      const dt = 0.1;
      const x2 = (Math.cos(t + dt) / (1 + Math.sin(t + dt) * Math.sin(t + dt))) * scale;
      const y2 = (Math.sin(t + dt) * Math.cos(t + dt) / (1 + Math.sin(t + dt) * Math.sin(t + dt))) * scale;
      
      const tangentX = x2 - x;
      const tangentY = y2 - y;
      
      // Möbius twist angle - full twist (π) per circulation
      const twist = circulationPosition * Math.PI;
      
      // Position camera close to the surface, offset perpendicular to the path
      const perpX = -tangentY;
      const perpY = tangentX;
      const perpLength = Math.sqrt(perpX * perpX + perpY * perpY);
      const perpNormX = perpX / perpLength;
      const perpNormY = perpY / perpLength;
      
      // Apply twist to the perpendicular offset
      const offsetDist = 0.15;
      const heightOffset = 0.1;
      const cosTwist = Math.cos(twist);
      const sinTwist = Math.sin(twist);
      
      camera.position.x = x + perpNormX * offsetDist * cosTwist;
      camera.position.y = y + perpNormY * offsetDist * cosTwist;
      camera.position.z = offsetDist * sinTwist + heightOffset;
      
      // Look ahead along the path
      const lookAheadT = t + 0.3;
      const lookX = (Math.cos(lookAheadT) / (1 + Math.sin(lookAheadT) * Math.sin(lookAheadT))) * scale;
      const lookY = (Math.sin(lookAheadT) * Math.cos(lookAheadT) / (1 + Math.sin(lookAheadT) * Math.sin(lookAheadT))) * scale;
      const lookAheadTwist = (circulationPosition * Math.PI * 2 + 0.3) / (Math.PI * 2) * Math.PI;
      const lookZ = offsetDist * Math.sin(lookAheadTwist);
      
      camera.lookAt(lookX, lookY, lookZ);
    }
    // Phase 4: Zoom out back to infinity (0.9 - 1.0)
    else {
      const zoomOutProgress = (scrollProgress - 0.9) / 0.1;
      
      if (zoomOutProgress < 0.3) {
        // Zoom out from strip
        mobiusStrip.visible = true;
        infinityGroup.visible = false;
        
        camera.position.z = 3 + zoomOutProgress * 16.67; // 3 to ~8
        camera.position.y = -0.3 + zoomOutProgress * 10;
        camera.lookAt(0, 0, 0);
      } else if (zoomOutProgress < 0.6) {
        // Fade to infinity
        const fadeProgress = (zoomOutProgress - 0.3) / 0.3;
        mobiusStrip.visible = fadeProgress < 0.5;
        infinityGroup.visible = fadeProgress >= 0.5;
        
        if (fadeProgress >= 0.5) {
          const growProgress = (fadeProgress - 0.5) * 2;
          infinityGroup.scale.setScalar(growProgress);
          infinityGroup.rotation.y = Math.PI * 2 * (1 - growProgress);
        }
        
        camera.position.set(0, 0, 8);
        camera.lookAt(0, 0, 0);
      } else {
        // Final static state
        mobiusStrip.visible = false;
        infinityGroup.visible = true;
        infinityGroup.scale.setScalar(1);
        infinityGroup.rotation.y = 0;
        camera.position.set(0, 0, 8);
        camera.lookAt(0, 0, 0);
      }
    }

    // Dim strip while scroll-section text is visible (same window as `ParticleText` in scrollContent)
    const stripMaterial = mobiusStrip.material as ShaderMaterial;
    if (stripMaterial.uniforms?.brightnessMul) {
      let readabilityMix = 0;
      if (scrollProgress >= SCROLL_TEXT_START && scrollProgress < SCROLL_WALK_END) {
        const fadeIn = Math.min(
          1,
          (scrollProgress - SCROLL_TEXT_START) / READABILITY_FADE_SCROLL
        );
        const fadeOut =
          scrollProgress > SCROLL_WALK_END - READABILITY_FADE_SCROLL
            ? Math.max(
                0,
                (SCROLL_WALK_END - scrollProgress) / READABILITY_FADE_SCROLL
              )
            : 1;
        readabilityMix = fadeIn * fadeOut;
      }
      stripMaterial.uniforms.brightnessMul.value =
        1 + (STRIP_READABILITY_BRIGHTNESS - 1) * readabilityMix;
    }
  }, [scrollProgress, circulationPosition, totalRange]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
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
