"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    // --- Camera Setup ---
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 6;

    // --- Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // --- Geometries & Materials (Interlocking Rings) ---
    const ringGroup = new THREE.Group();
    
    // Procedural Torus geometries to represent rings
    const ringGeo1 = new THREE.TorusGeometry(0.7, 0.06, 32, 128);
    const ringGeo2 = new THREE.TorusGeometry(0.7, 0.06, 32, 128);

    // High metalness/gloss materials for premium reflection
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      metalness: 0.95,
      roughness: 0.12,
      emissive: 0x1F1404,
    });

    const ring1 = new THREE.Mesh(ringGeo1, goldMaterial);
    const ring2 = new THREE.Mesh(ringGeo2, goldMaterial);

    // Position and interlock the rings
    ring1.position.set(-0.35, 0, 0);
    ring1.rotation.set(Math.PI / 4, Math.PI / 6, 0);
    
    ring2.position.set(0.35, 0.05, 0.1);
    ring2.rotation.set(-Math.PI / 4, -Math.PI / 6, Math.PI / 3);

    ringGroup.add(ring1);
    ringGroup.add(ring2);
    
    // Scale and position the entire rings group
    ringGroup.position.set(0, 0.2, 0);
    scene.add(ringGroup);

    // --- Particles System (Luxury Champagne Dust) ---
    const particlesCount = 200;
    const posArray = new Float32Array(particlesCount * 3);
    const scaleArray = new Float32Array(particlesCount);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Spread particles across a wide 3D space
      posArray[i] = (Math.random() - 0.5) * 12; // X
      posArray[i + 1] = (Math.random() - 0.5) * 8; // Y
      posArray[i + 2] = (Math.random() - 0.5) * 6; // Z
      scaleArray[i / 3] = Math.random();
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

    // Circular glowing particle texture using HTML Canvas API
    const createCircleTexture = () => {
      const size = 16;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(
          size / 2,
          size / 2,
          0,
          size / 2,
          size / 2,
          size / 2
        );
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.3, "rgba(245, 239, 228, 0.8)");
        gradient.addColorStop(0.6, "rgba(212, 175, 55, 0.2)");
        gradient.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.08,
      map: createCircleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particlesMesh = new THREE.Points(particlesGeo, particlesMaterial);
    scene.add(particlesMesh);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.8);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const backLight = new THREE.DirectionalLight(0xc6a76d, 1.2);
    backLight.position.set(-5, -3, -5);
    scene.add(backLight);

    const accentLight = new THREE.PointLight(0xd4af37, 2, 8);
    accentLight.position.set(0, 1, 2);
    scene.add(accentLight);

    // --- Interactive Mouse Parallax ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 1000;
      mouseY = (e.clientY - window.innerHeight / 2) / 1000;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- Resize Event ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", handleResize);

    // --- Animation Loop ---
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();

      // Rotates the wedding rings
      ringGroup.rotation.y = elapsedTime * 0.15;
      ringGroup.rotation.x = elapsedTime * 0.05;
      
      // Floating ring group effect
      ringGroup.position.y = Math.sin(elapsedTime * 0.7) * 0.15;

      // Soft particles drift animation
      const positions = particlesGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3;
        // Float upwards
        positions[i3 + 1] += 0.002 * (0.5 + scaleArray[i]);
        // Wave horizontally
        positions[i3] += Math.sin(elapsedTime + i) * 0.001;

        // Reset particle if it leaves screen height limits
        if (positions[i3 + 1] > 4) {
          positions[i3 + 1] = -4;
          positions[i3] = (Math.random() - 0.5) * 12;
        }
      }
      particlesGeo.attributes.position.needsUpdate = true;

      // Smooth mouse camera parallax tracking
      targetX = mouseX;
      targetY = mouseY;
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (-targetY - camera.position.y) * 0.05;
      camera.lookAt(new THREE.Vector3(0, 0, 0));

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      goldMaterial.dispose();
      particlesGeo.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden opacity-50 transition-opacity duration-1000 select-none"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
