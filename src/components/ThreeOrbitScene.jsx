import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeOrbitScene() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    element.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);

    const coreGeometry = new THREE.IcosahedronGeometry(1.12, 2);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x9d7aff,
      metalness: 0.32,
      roughness: 0.19,
      transmission: 0.16,
      transparent: true,
      opacity: 0.76,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      wireframe: true
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    world.add(core);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xc5a9ff,
      transparent: true,
      opacity: 0.58
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.009, 8, 180), ringMaterial);
    ringA.rotation.set(0.9, 0.35, 0.2);
    world.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.006, 8, 180), ringMaterial.clone());
    ringB.material.opacity = 0.34;
    ringB.rotation.set(1.25, -0.5, 0.7);
    world.add(ringB);

    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.15 + Math.random() * 1.45;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 2.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xd8c5ff, size: 0.022, transparent: true, opacity: 0.72 })
    );
    world.add(particles);

    const ambient = new THREE.AmbientLight(0xbba5ff, 1.7);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0xffffff, 26, 18);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    const resize = () => {
      const width = Math.max(element.clientWidth, 1);
      const height = Math.max(element.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const onPointer = event => {
      const bounds = element.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.24;
    };
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      world.rotation.y += 0.0018;
      world.rotation.x = pointerY + Math.sin(performance.now() * 0.00022) * 0.045;
      world.rotation.z = pointerX;
      core.rotation.y -= 0.002;
      ringA.rotation.z += 0.0008;
      ringB.rotation.y -= 0.0007;
      particles.rotation.y += 0.00045;
      renderer.render(scene, camera);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);
    element.addEventListener("pointermove", onPointer);
    const observer = new ResizeObserver(resize);
    observer.observe(element);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      element.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      coreGeometry.dispose();
      coreMaterial.dispose();
      ringA.geometry.dispose();
      ringB.geometry.dispose();
      ringMaterial.dispose();
      ringB.material.dispose();
      particleGeometry.dispose();
      particles.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="three-orbit-scene" ref={host} aria-hidden="true" />;
}
