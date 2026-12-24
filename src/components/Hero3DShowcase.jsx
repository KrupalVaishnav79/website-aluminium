import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DShowcase() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.2);
    camera.lookAt(0, 0, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Studio metallic lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x475569, 1.6);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffffff, 2.8);
    key.position.set(5, 7, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xe2e8f0, 2.2);
    rim.position.set(-6, 4, -5);
    scene.add(rim);

    const fill = new THREE.PointLight(0xffffff, 1.5, 20);
    fill.position.set(0, -3, 4);
    scene.add(fill);

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xdbe2e9,
      metalness: 0.92,
      roughness: 0.18,
    });

    const brightMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.96,
      roughness: 0.12,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central 3D Trapezoidal Aluminium Ingot
    const shape = new THREE.Shape();
    shape.moveTo(-1.35, -0.4);
    shape.lineTo(1.35, -0.4);
    shape.lineTo(1.02, 0.4);
    shape.lineTo(-1.02, 0.4);
    shape.closePath();

    const ingotGeo = new THREE.ExtrudeGeometry(shape, {
      steps: 1,
      depth: 1.5,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.07,
      bevelSegments: 4,
    });
    ingotGeo.center();

    const ingotGroup = new THREE.Group();
    ingotGroup.add(new THREE.Mesh(ingotGeo, silverMat));

    const ribGeo = new THREE.BoxGeometry(0.14, 0.045, 1.28);
    [-0.44, 0, 0.44].forEach((x) => {
      const rib = new THREE.Mesh(ribGeo, brightMat);
      rib.position.set(x, 0.46, 0);
      ingotGroup.add(rib);
    });
    rootGroup.add(ingotGroup);

    // Orbiting 3D Metallic Rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.025, 16, 90);
    const ring1 = new THREE.Mesh(ringGeo1, brightMat);
    ring1.rotation.x = Math.PI * 0.38;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.48, 0.018, 16, 90);
    const ring2 = new THREE.Mesh(ringGeo2, silverMat);
    ring2.rotation.y = Math.PI * 0.32;
    ring2.rotation.x = -Math.PI * 0.28;
    rootGroup.add(ring2);

    // 4 Orbiting 3D Cylindrical Billets
    const billetGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.62, 24);
    const billets = [0, 1, 2, 3].map((i) => {
      const m = new THREE.Mesh(billetGeo, i % 2 === 0 ? brightMat : silverMat);
      const angle = (i / 4) * Math.PI * 2;
      m.position.set(Math.cos(angle) * 2.15, Math.sin(angle * 2) * 0.35, Math.sin(angle) * 2.15);
      m.rotation.set(i * 0.6, i * 0.9, 0.4);
      rootGroup.add(m);
      return { mesh: m, angle, idx: i };
    });

    // Interactive drag + pointer + scroll
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = -0.5;
    let dragRotX = 0.22;
    let hoverX = 0;
    let hoverY = 0;
    let frameId;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      hoverX = (e.clientX - rect.left) / rect.width - 0.5;
      hoverY = (e.clientY - rect.top) / rect.height - 0.5;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragRotY += dx * 0.01;
        dragRotX += dy * 0.008;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetY = dragRotY + t * 0.28 + hoverX * 0.65;
      const targetX = dragRotX + Math.sin(t * 0.7) * 0.08 + hoverY * 0.45;

      ingotGroup.rotation.y += (targetY - ingotGroup.rotation.y) * 0.08;
      ingotGroup.rotation.x += (targetX - ingotGroup.rotation.x) * 0.08;
      ingotGroup.position.y = Math.sin(t * 1.1) * 0.1;

      ring1.rotation.z = t * 0.25;
      ring2.rotation.z = -t * 0.18;

      billets.forEach(({ mesh, angle, idx }) => {
        const a = angle + t * 0.42;
        mesh.position.x = Math.cos(a) * 2.15;
        mesh.position.z = Math.sin(a) * 2.15;
        mesh.position.y = Math.sin(a * 2 + idx) * 0.35;
        mesh.rotation.x += 0.01;
        mesh.rotation.y += 0.015;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      ingotGeo.dispose();
      ribGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      billetGeo.dispose();
      silverMat.dispose();
      brightMat.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="hero-3d-stage" ref={mountRef} aria-label="Interactive 3D Aluminium Ingot">
      <div className="hero-3d-badge">DRAG TO ROTATE 360° · 3D ALUMINIUM INGOT</div>
    </div>
  );
}
