import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ProjectDecisionObject3DProps {
  scrollProgress: number; // 0.0 to 1.0
  activePhase: number;    // 0: Project, 1: Problem, 2: Analysis, 3: Test, 4: Decision
}

export const ProjectDecisionObject3D: React.FC<ProjectDecisionObject3DProps> = ({
  scrollProgress,
  activePhase,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const phaseRef = useRef(activePhase);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    phaseRef.current = activePhase;
  }, [activePhase]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070c, 0.05);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Master Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Fragmented Plates Assembly (Represents the complex digital project)
    const plateCount = 14;
    const platesGroup = new THREE.Group();
    masterGroup.add(platesGroup);

    const plateMeshes: THREE.Mesh[] = [];
    const plateOriginalPositions: THREE.Vector3[] = [];
    const plateDirections: THREE.Vector3[] = [];

    const plateGeo = new THREE.CylinderGeometry(0.65, 0.75, 0.08, 6);
    const plateMat = new THREE.MeshPhysicalMaterial({
      color: 0x182030,
      emissive: 0x07111e,
      roughness: 0.25,
      metalness: 0.85,
      clearcoat: 0.5,
      transparent: true,
      opacity: 0.85,
      wireframe: false,
    });

    const plateWireMat = new THREE.LineBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.35,
    });

    for (let i = 0; i < plateCount; i++) {
      const pMesh = new THREE.Mesh(plateGeo, plateMat.clone());
      
      // Calculate spherical positions around center
      const phi = Math.acos(-1 + (2 * i) / plateCount);
      const theta = Math.sqrt(plateCount * Math.PI) * phi;
      const radius = 1.9;

      const pos = new THREE.Vector3(
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi),
        radius * Math.cos(phi)
      );

      pMesh.position.copy(pos);
      pMesh.lookAt(0, 0, 0);

      // Add wireframe edge highlight
      const edges = new THREE.EdgesGeometry(plateGeo);
      const line = new THREE.LineSegments(edges, plateWireMat.clone());
      pMesh.add(line);

      platesGroup.add(pMesh);
      plateMeshes.push(pMesh);
      plateOriginalPositions.push(pos.clone());
      plateDirections.push(pos.clone().normalize());
    }

    // 2. Central Nucleus (The Decision Crystal)
    const nucleusGeo = new THREE.OctahedronGeometry(1.2, 0);
    const nucleusMat = new THREE.MeshPhysicalMaterial({
      color: 0x00f5ff,
      emissive: 0x002b3d,
      roughness: 0.1,
      metalness: 0.9,
      transmission: 0.6,
      transparent: true,
      opacity: 0.8,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    masterGroup.add(nucleus);

    const nucleusWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(nucleusGeo),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })
    );
    nucleus.add(nucleusWire);

    // 3. Precision Concentric Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.8, 0.012, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00f5ff, transparent: true, opacity: 0.3 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.5;
    masterGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.2, 0.008, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.25 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 3;
    masterGroup.add(ring2);

    // 4. Subtle Ambient Particle Constellation
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const pCoords = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pCoords[i] = (Math.random() - 0.5) * 14;
      pCoords[i + 1] = (Math.random() - 0.5) * 14;
      pCoords[i + 2] = (Math.random() - 0.5) * 10;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pCoords, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.03,
      color: 0x88aaff,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lighting
    const keyLight = new THREE.DirectionalLight(0x00f5ff, 2.8);
    keyLight.position.set(5, 5, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x818cf8, 2.0);
    fillLight.position.set(-5, -4, -3);
    scene.add(fillLight);

    const amberLight = new THREE.PointLight(0xf43f5e, 0, 15);
    amberLight.position.set(0, 0, 0);
    scene.add(amberLight);

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotY = mouseX * 0.4;
      targetRotX = -mouseY * 0.4;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Resize
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation variables
    let clock = new THREE.Clock();
    let animId: number;
    let currentPhaseProgress = 0;

    const render = () => {
      animId = requestAnimationFrame(render);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const sp = scrollRef.current; // 0.0 to 1.0

      // Smooth mouse lerp
      masterGroup.rotation.y += (targetRotY + elapsed * 0.15 - masterGroup.rotation.y) * 0.04;
      masterGroup.rotation.x += (targetRotX + Math.sin(elapsed * 0.4) * 0.1 - masterGroup.rotation.x) * 0.04;

      // PHASE-DRIVEN GEOMETRIC TRANSFORMATION:
      // Phase 0 (0.00 - 0.20): Hero / Initial Project (Intact complex shell)
      // Phase 1 (0.20 - 0.40): Problem (Turbulent oscillation, jitter, crimson stress)
      // Phase 2 (0.40 - 0.60): Analysis (Exploded layers along vertical/horizontal axis)
      // Phase 3 (0.60 - 0.80): Test (Simplification: massive shell shrinks/recedes, tiny focal core shines)
      // Phase 4 (0.80 - 1.00): Decision (Stabilized crystalline monolith)

      if (sp < 0.20) {
        // --- PHASE 1: PROJECT (HERO) ---
        const t = sp / 0.20;
        camera.position.z = THREE.MathUtils.lerp(8.5, 7.8, t);
        amberLight.intensity = 0;

        plateMeshes.forEach((mesh, idx) => {
          const orig = plateOriginalPositions[idx];
          mesh.position.lerp(orig, 0.08);
          mesh.rotation.x = Math.sin(elapsed + idx) * 0.1;
          mesh.rotation.y = Math.cos(elapsed + idx) * 0.1;
          
          const mat = mesh.material as THREE.MeshPhysicalMaterial;
          mat.color.setHex(0x141b2a);
          mat.emissive.setHex(0x06101c);
          mat.opacity = 0.85;
        });

        nucleus.scale.setScalar(1 + Math.sin(elapsed * 2) * 0.05);
        (nucleus.material as THREE.MeshPhysicalMaterial).color.setHex(0x00f5ff);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x002b3d);
        ring1.scale.setScalar(1);
        ring2.scale.setScalar(1);
      } else if (sp >= 0.20 && sp < 0.42) {
        // --- PHASE 2: PROBLEM (TURBULENCE & STRESS) ---
        const t = (sp - 0.20) / 0.22;
        camera.position.z = THREE.MathUtils.lerp(7.8, 7.2, t);
        amberLight.intensity = t * 3.5;

        // High frequency chaotic jitter
        const jitterMagnitude = 0.35 * (1 + Math.sin(elapsed * 12) * 0.5);

        plateMeshes.forEach((mesh, idx) => {
          const orig = plateOriginalPositions[idx];
          const dir = plateDirections[idx];
          const offset = dir.clone().multiplyScalar(jitterMagnitude + Math.sin(elapsed * 8 + idx) * 0.25);
          mesh.position.lerp(orig.clone().add(offset), 0.12);
          
          mesh.rotation.x += Math.sin(elapsed * 10 + idx) * 0.08;
          mesh.rotation.z += Math.cos(elapsed * 10 + idx) * 0.08;

          // Stress color transition: Slate to Hot Amber/Rose
          const mat = mesh.material as THREE.MeshPhysicalMaterial;
          mat.color.setHex(0x450a0a);
          mat.emissive.setHex(0x991b1b);
          mat.opacity = 0.95;
        });

        nucleus.scale.setScalar(0.9 + Math.sin(elapsed * 14) * 0.15);
        (nucleus.material as THREE.MeshPhysicalMaterial).color.setHex(0xf43f5e);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x881337);

        ring1.rotation.z += 0.04;
        ring2.rotation.z -= 0.04;
      } else if (sp >= 0.42 && sp < 0.65) {
        // --- PHASE 3: ANALYSIS (EXPLODED LAYER STRATA) ---
        const t = (sp - 0.42) / 0.23;
        camera.position.z = THREE.MathUtils.lerp(7.2, 8.2, t);
        amberLight.intensity = THREE.MathUtils.lerp(3.5, 0.5, t);

        // Explode plates into clean horizontal stratified shelves (Dissection)
        plateMeshes.forEach((mesh, idx) => {
          const orig = plateOriginalPositions[idx];
          // Separate into 3 distinct vertical strata levels
          const level = idx % 3; // 0, 1, 2
          const yOffset = (level - 1) * 2.2;
          const radialSpread = 2.8;

          const target = new THREE.Vector3(
            orig.x * radialSpread,
            yOffset + orig.y * 0.4,
            orig.z * radialSpread
          );

          mesh.position.lerp(target, 0.06);
          mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, 0, 0.08);
          mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, elapsed * 0.2, 0.08);
          mesh.rotation.z = THREE.MathUtils.lerp(mesh.rotation.z, 0, 0.08);

          const mat = mesh.material as THREE.MeshPhysicalMaterial;
          mat.color.setHex(0x0f172a);
          mat.emissive.setHex(0x0284c7);
          mat.opacity = 0.75;
        });

        nucleus.scale.setScalar(1.3);
        (nucleus.material as THREE.MeshPhysicalMaterial).color.setHex(0x38bdf8);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x0369a1);

        // Flatten rings into scanning planes
        ring1.rotation.x = THREE.MathUtils.lerp(ring1.rotation.x, Math.PI / 2, 0.05);
        ring2.rotation.x = THREE.MathUtils.lerp(ring2.rotation.x, Math.PI / 2, 0.05);
      } else if (sp >= 0.65 && sp < 0.85) {
        // --- PHASE 4: TEST (RADICAL SIMPLIFICATION & CONCENTRATION) ---
        const t = (sp - 0.65) / 0.20;
        camera.position.z = THREE.MathUtils.lerp(8.2, 7.5, t);
        amberLight.intensity = 0;

        // Massive complex outer shell recedes, fades, and disperses
        plateMeshes.forEach((mesh, idx) => {
          const orig = plateOriginalPositions[idx];
          const dispersed = orig.clone().multiplyScalar(4.5);
          mesh.position.lerp(dispersed, 0.05);
          
          const mat = mesh.material as THREE.MeshPhysicalMaterial;
          mat.opacity = THREE.MathUtils.lerp(0.75, 0.12, t);
        });

        // The tiny, razor-sharp Test Core emerges intensely
        const coreScale = THREE.MathUtils.lerp(1.3, 0.75, t);
        nucleus.scale.setScalar(coreScale);
        (nucleus.material as THREE.MeshPhysicalMaterial).color.setHex(0x00f5ff);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x00f5ff);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 2.0;

        ring1.scale.setScalar(0.9);
        ring2.scale.setScalar(0.7);
      } else {
        // --- PHASE 5: DECISION (STABILIZED CRYSTALLINE MONOLITH) ---
        camera.position.z = 7.0;
        amberLight.intensity = 0;

        // Recombine cleanly into a single tight protective crystal diamond
        plateMeshes.forEach((mesh, idx) => {
          const phi = Math.acos(-1 + (2 * idx) / plateCount);
          const theta = Math.sqrt(plateCount * Math.PI) * phi;
          const tightRadius = 1.35;

          const tightPos = new THREE.Vector3(
            tightRadius * Math.cos(theta) * Math.sin(phi),
            tightRadius * Math.sin(theta) * Math.sin(phi),
            tightRadius * Math.cos(phi)
          );

          mesh.position.lerp(tightPos, 0.08);
          mesh.lookAt(0, 0, 0);

          const mat = mesh.material as THREE.MeshPhysicalMaterial;
          mat.color.setHex(0x064e3b);
          mat.emissive.setHex(0x059669);
          mat.opacity = 0.9;
        });

        // The nucleus locks into serene golden-green diamond
        nucleus.scale.setScalar(1.0);
        (nucleus.material as THREE.MeshPhysicalMaterial).color.setHex(0x10b981);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissive.setHex(0x047857);
        (nucleus.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.8;

        ring1.rotation.z += 0.01;
        ring2.rotation.z -= 0.01;
      }

      // Rotate particle stars gently
      particles.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      plateGeo.dispose();
      plateMat.dispose();
      plateWireMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
