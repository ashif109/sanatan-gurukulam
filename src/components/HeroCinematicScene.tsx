import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroCinematicScene() {
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const fgCanvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bgCanvasRef.current || !fgCanvasRef.current || !containerRef.current) return;

    let animationFrameId: number;
    let time = 0;

    // --- SETUP RENDERERS ---
    const bgRenderer = new THREE.WebGLRenderer({ canvas: bgCanvasRef.current, alpha: true, antialias: true, powerPreference: 'high-performance' });
    const fgRenderer = new THREE.WebGLRenderer({ canvas: fgCanvasRef.current, alpha: true, antialias: true, powerPreference: 'high-performance' });

    [bgRenderer, fgRenderer].forEach(renderer => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    });

    const bgScene = new THREE.Scene();
    const fgScene = new THREE.Scene();

    // Use a slightly wide FOV for cinematic feel
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.z = 20;

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight(0xfff5e6, 0.4);
    const dirLight = new THREE.DirectionalLight(0xffd700, 2.5);
    dirLight.position.set(5, 10, 5);
    const rimLight = new THREE.PointLight(0xffa500, 5, 50);
    rimLight.position.set(0, -5, 10);

    bgScene.add(ambientLight.clone(), dirLight.clone());
    fgScene.add(ambientLight, dirLight, rimLight);

    // --- ASSETS / MATERIALS ---
    // Create a soft glowing particle texture procedurally
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255, 215, 0, 1)');
    gradient.addColorStop(0.2, 'rgba(255, 165, 0, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 165, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const particleTex = new THREE.CanvasTexture(canvas);

    // Fog texture
    const fogCanvas = document.createElement('canvas');
    fogCanvas.width = 128; fogCanvas.height = 128;
    const fCtx = fogCanvas.getContext('2d')!;
    const fGrad = fCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    fGrad.addColorStop(0, 'rgba(255, 230, 200, 0.4)');
    fGrad.addColorStop(1, 'rgba(255, 230, 200, 0)');
    fCtx.fillStyle = fGrad;
    fCtx.fillRect(0, 0, 128, 128);
    const fogTex = new THREE.CanvasTexture(fogCanvas);

    // Common Gold Material
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0x442200,
      roughness: 0.2,
      metalness: 0.9,
    });

    // --- BACKGROUND SCENE ELEMENTS ---
    bgScene.fog = new THREE.FogExp2(0x1a0a00, 0.02);

    // Zodiac Wheel (Torus with segments)
    const wheelGroup = new THREE.Group();
    const wheelGeo = new THREE.TorusGeometry(12, 0.4, 16, 100);
    const wheel = new THREE.Mesh(wheelGeo, goldMat);
    wheelGroup.add(wheel);

    // Inner wheel rings
    const innerRingGeo = new THREE.TorusGeometry(9, 0.1, 16, 100);
    wheelGroup.add(new THREE.Mesh(innerRingGeo, goldMat));

    // Spokes
    const spokeGeo = new THREE.CylinderGeometry(0.05, 0.05, 24, 8);
    for (let i = 0; i < 12; i++) {
      const spoke = new THREE.Mesh(spokeGeo, goldMat);
      spoke.rotation.z = (Math.PI / 6) * i;
      wheelGroup.add(spoke);
    }
    wheelGroup.position.set(0, 0, -10);
    bgScene.add(wheelGroup);

    // Volumetric God Rays (Background)
    const raysGeo = new THREE.CylinderGeometry(8, 25, 40, 32, 1, true);
    const raysMat = new THREE.MeshBasicMaterial({
      color: 0xffd700,
      transparent: true,
      opacity: 0.04,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const rays = new THREE.Mesh(raysGeo, raysMat);
    rays.rotation.x = -Math.PI / 6;
    rays.position.set(0, 10, -5);
    bgScene.add(rays);

    // Background Dust
    const bgDustGeo = new THREE.BufferGeometry();
    const bgDustCount = 300;
    const bgDustPos = new Float32Array(bgDustCount * 3);
    for (let i = 0; i < bgDustCount * 3; i++) {
      bgDustPos[i] = (Math.random() - 0.5) * 40;
    }
    bgDustGeo.setAttribute('position', new THREE.BufferAttribute(bgDustPos, 3));
    const bgDustMat = new THREE.PointsMaterial({
      size: 0.3,
      map: particleTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.3,
      depthWrite: false
    });
    const bgDust = new THREE.Points(bgDustGeo, bgDustMat);
    bgScene.add(bgDust);


    // --- FOREGROUND SCENE ELEMENTS ---
    fgScene.fog = new THREE.FogExp2(0x1a0a00, 0.04);

    // 1. Lotus Platform (Hides the bottom cut)
    const lotusGroup = new THREE.Group();

    // Central glowing base
    const baseGeo = new THREE.CylinderGeometry(4, 5, 2, 32);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x221100, roughness: 0.9, metalness: 0.1 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    lotusGroup.add(base);

    // Golden rings on base
    const baseRing = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.1, 16, 64), goldMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 1;
    lotusGroup.add(baseRing);

    // Lotus Petals (procedural arrangement)
    const petalCount = 16;
    const petalGeo = new THREE.SphereGeometry(2.5, 32, 16);
    // flatten the sphere into a petal shape
    petalGeo.scale(1, 0.2, 2.5);

    const petalMat = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0x331100,
      roughness: 0.3,
      metalness: 0.8,
      transparent: true,
      opacity: 0.9,
    });

    const innerPetals = new THREE.Group();
    const outerPetals = new THREE.Group();

    for (let i = 0; i < petalCount; i++) {
      const angle = (Math.PI * 2 / petalCount) * i;
      // Inner layer
      const p1 = new THREE.Mesh(petalGeo, petalMat);
      p1.position.set(Math.cos(angle) * 3, 1, Math.sin(angle) * 3);
      p1.rotation.y = -angle;
      p1.rotation.x = Math.PI / 6; // tilt up
      innerPetals.add(p1);

      // Outer layer
      const p2 = new THREE.Mesh(petalGeo, petalMat);
      p2.position.set(Math.cos(angle + 0.2) * 5, -0.5, Math.sin(angle + 0.2) * 5);
      p2.rotation.y = -angle - 0.2;
      p2.rotation.x = -Math.PI / 12; // droop down slightly
      outerPetals.add(p2);
    }
    lotusGroup.add(innerPetals, outerPetals);

    // Position the lotus perfectly at the bottom to overlap the image cut
    // The image usually hits the bottom of the container. 
    // Y: -7 typically puts it at the bottom of the frustum for a 20 Z camera.
    lotusGroup.position.set(0, -7.5, 5);
    fgScene.add(lotusGroup);


    // 2. Foreground Mist/Fog
    const fgFogGeo = new THREE.PlaneGeometry(15, 15);
    const fgFogMat = new THREE.MeshBasicMaterial({
      map: fogTex,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mistPlanes: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const mist = new THREE.Mesh(fgFogGeo, fgFogMat);
      mist.position.set((Math.random() - 0.5) * 20, -5 + (Math.random() * 4), 8 + Math.random() * 4);
      mist.rotation.z = Math.random() * Math.PI;
      fgScene.add(mist);
      mistPlanes.push(mist);
    }

    // 3. Glowing Embers / Particles
    const emberCount = 150;
    const emberGeo = new THREE.BufferGeometry();
    const emberPos = new Float32Array(emberCount * 3);
    const emberSpeeds = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 20; // x
      emberPos[i * 3 + 1] = -8 + Math.random() * 15; // y
      emberPos[i * 3 + 2] = 5 + Math.random() * 10; // z (in front of image)
      emberSpeeds[i] = 0.01 + Math.random() * 0.03;
    }
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('speed', new THREE.BufferAttribute(emberSpeeds, 1));

    const emberMat = new THREE.PointsMaterial({
      size: 0.15,
      map: particleTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      opacity: 0.8,
      depthWrite: false
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    fgScene.add(embers);

    // 4. Subtle Yantra Fragments (Floating Diamonds)
    const yantraGeo = new THREE.ConeGeometry(0.2, 0.5, 4);
    const yantraGroup = new THREE.Group();
    for (let i = 0; i < 15; i++) {
      const yMesh = new THREE.Mesh(yantraGeo, goldMat);
      yMesh.position.set((Math.random() - 0.5) * 15, -4 + Math.random() * 10, 6 + Math.random() * 6);
      yMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      yantraGroup.add(yMesh);
    }
    fgScene.add(yantraGroup);


    // --- PARALLAX & RESIZE ---
    let mouseX = 0;
    let mouseY = 0;
    const target = new THREE.Vector2();

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      target.set(x, y);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const resize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      bgRenderer.setSize(width, height);
      fgRenderer.setSize(width, height);
    };
    window.addEventListener('resize', resize);
    resize();

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      time += delta;

      // Parallax easing
      mouseX += (target.x - mouseX) * 0.05;
      mouseY += (target.y - mouseY) * 0.05;

      // Camera parallax
      camera.position.x = mouseX * 2;
      camera.position.y = mouseY * 1;
      camera.lookAt(0, 0, 0);

      // Background Animations
      wheelGroup.rotation.z = time * 0.05;
      bgDust.rotation.y = time * 0.02;
      rays.rotation.y = time * -0.01;

      // Foreground Animations
      innerPetals.rotation.y = time * 0.1;
      outerPetals.rotation.y = -time * 0.05;

      // Floating Lotus breathe
      lotusGroup.position.y = -7.5 + Math.sin(time * 0.5) * 0.2;

      // Mist movement
      mistPlanes.forEach((mist, i) => {
        mist.rotation.z += delta * 0.1 * (i % 2 === 0 ? 1 : -1);
        mist.position.x += Math.sin(time * 0.5 + i) * 0.01;
      });

      // Embers
      const positions = embers.geometry.attributes.position.array as Float32Array;
      const speeds = embers.geometry.attributes.speed.array as Float32Array;
      for (let i = 0; i < emberCount; i++) {
        positions[i * 3 + 1] += speeds[i]; // move up
        positions[i * 3] += Math.sin(time + i) * 0.01; // sway

        // reset if too high
        if (positions[i * 3 + 1] > 8) {
          positions[i * 3 + 1] = -8;
        }
      }
      embers.geometry.attributes.position.needsUpdate = true;

      // Yantra fragments rotation
      yantraGroup.children.forEach((child, i) => {
        child.rotation.x += delta * 0.2;
        child.rotation.y += delta * 0.3;
        child.position.y += Math.sin(time * 0.5 + i) * 0.005;
      });

      // Render both scenes
      bgRenderer.render(bgScene, camera);
      fgRenderer.render(fgScene, camera);
    };
    animate();

    // --- CLEANUP ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);

      bgRenderer.dispose();
      fgRenderer.dispose();

      // Clean up geometries/materials to prevent memory leaks
      bgScene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (object.material.isMaterial) object.material.dispose();
        }
      });
      fgScene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (object.material.isMaterial) object.material.dispose();
        }
      });
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-[-20%] pointer-events-none overflow-visible">
      {/* Background Layer (Behind the image) */}
      <canvas
        ref={bgCanvasRef}
        className="absolute inset-0 w-full h-full z-0 opacity-80"
      />
      {/* Foreground Layer (In front of the image) */}
      <canvas
        ref={fgCanvasRef}
        className="absolute inset-0 w-full h-full z-20"
      />
    </div>
  );
}
