import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface DecisionCore3DProps {
  interactive?: boolean;
  className?: string;
  stage?: 'uncertainty' | 'analysis' | 'decision';
}

export const DecisionCore3D: React.FC<DecisionCore3DProps> = ({
  interactive = true,
  className = '',
  stage = 'analysis',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for the entire decision core
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Inner Faceted Core (Decision Nucleus)
    const innerGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const innerMat = new THREE.MeshPhongMaterial({
      color: stage === 'decision' ? 0x10b981 : stage === 'uncertainty' ? 0xf59e0b : 0x00f5ff,
      wireframe: false,
      transparent: true,
      opacity: 0.25,
      shininess: 90,
      flatShading: true,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    // 2. Wireframe Overlay (Neural Assumption Grid)
    const wireGeo = new THREE.IcosahedronGeometry(1.62, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // 3. Orbiting Geometric Rings (Decision Horizons)
    const ringGeo1 = new THREE.TorusGeometry(2.3, 0.015, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.6, 0.012, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = Math.PI / 6;
    coreGroup.add(ring2);

    // 4. Floating Risk / Assumption Nodes (Dotted Cloud)
    const particleCount = 80;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.0 + Math.random() * 1.5;

      positions[i] = r * Math.sin(phi) * Math.cos(theta);
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i + 2] = r * Math.cos(phi);
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.7,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    coreGroup.add(particles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00f5ff, 2.5, 20);
    pointLight1.position.set(4, 4, 4);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8b5cf6, 2, 20);
    pointLight2.position.set(-4, -4, -2);
    scene.add(pointLight2);

    // Mouse Parallax Interaction
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotY = x * 0.6;
      targetRotX = -y * 0.6;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth mouse lerp
      currentRotX += (targetRotX - currentRotX) * 0.05;
      currentRotY += (targetRotY - currentRotY) * 0.05;

      // Base rotations
      coreGroup.rotation.y += 0.3 * delta;
      coreGroup.rotation.x = currentRotX + Math.sin(elapsed * 0.5) * 0.1;
      coreGroup.rotation.y = currentRotY + coreGroup.rotation.y;

      // Opposing rotations for rings
      ring1.rotation.z += 0.4 * delta;
      ring2.rotation.z -= 0.3 * delta;

      // Breathing scale for inner core
      const breath = 1 + Math.sin(elapsed * 1.5) * 0.04;
      innerCore.scale.set(breath, breath, breath);
      wireMesh.scale.set(breath, breath, breath);

      // Particle subtle rotation
      particles.rotation.y -= 0.15 * delta;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, [interactive, stage]);

  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none ${className}`}>
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full min-h-[340px] max-h-[550px] relative z-10" />

      {/* Fallback if WebGL disabled */}
      {!hasWebGL && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 flex items-center justify-center animate-pulse">
            <div className="w-32 h-32 rounded-full border border-cyber-indigo/40 bg-cyber-indigo/10 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyber-cyan to-cyber-indigo opacity-80" />
            </div>
          </div>
        </div>
      )}

      {/* HUD Telemetry Overlay */}
      <div className="absolute top-4 left-4 z-20 pointer-events-none hidden sm:block">
        <div className="flex items-center space-x-2 text-[11px] font-mono text-cyan-400/70">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>DECISION_CORE::STABILIZED</span>
        </div>
        <div className="text-[10px] font-mono text-slate-500 mt-0.5">
          PHASE: {stage.toUpperCase()} // UNCERTAINTY_RESOLVER
        </div>
      </div>

      <div className="absolute bottom-4 right-4 z-20 pointer-events-none hidden sm:block text-right">
        <div className="text-[10px] font-mono text-slate-500">
          RISK MATRIX VECTOR [34.82, -12.04, 88.19]
        </div>
        <div className="text-[10px] font-mono text-cyan-400/60 mt-0.5">
          STATUS: READY FOR INTERROGATION
        </div>
      </div>
    </div>
  );
};
