"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface Produk3DSceneProps {
  src: string;
  alt: string;
  autoRotate?: boolean;
  onReady?: () => void;
  onError?: () => void;
}

const NORMALIZED_SIZE = 2;

export default function Produk3DScene({
  src,
  alt,
  autoRotate = true,
  onReady,
  onError,
}: Produk3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let rafId = 0;
    let loadedRoot: THREE.Object3D | null = null;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onError?.();
      return;
    }

    const canvas = renderer.domElement;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.08;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.touchAction = "pan-y";
    canvas.style.cursor = "grab";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", alt);
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    const cameraTarget = new THREE.Vector3(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnvironment, 0.04);
    scene.environment = envTarget.texture;
    roomEnvironment.dispose();
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(2.5, 4, 3);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.7);
    fillLight.position.set(-3, 1.5, 2);
    scene.add(fillLight);
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.1);
    rimLight.position.set(-1, 3, -3.5);
    scene.add(rimLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let targetRotation = -0.55;
    let currentRotation = targetRotation;
    let dragging = false;
    let lastPointerX = 0;
    let loaded = false;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      dragging = true;
      lastPointerX = event.clientX;
      canvas.style.cursor = "grabbing";
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // ignore
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const deltaX = event.clientX - lastPointerX;
      lastPointerX = event.clientX;
      targetRotation += deltaX * 0.008;
    };

    const endDrag = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.style.cursor = "grab";
      try {
        canvas.releasePointerCapture(event.pointerId);
      } catch {
        // ignore
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    const loader = new GLTFLoader();
    loader.load(
      src,
      (gltf) => {
        if (disposed) {
          disposeObject(gltf.scene);
          return;
        }

        const model = gltf.scene;
        model.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(model);
        if (box.isEmpty()) {
          onError?.();
          return;
        }
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = maxDim > 0 ? NORMALIZED_SIZE / maxDim : 1;

        model.position.sub(center);

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            materials.forEach((material) => {
              if ("envMapIntensity" in material) {
                material.envMapIntensity = 0.9;
              }
              material.needsUpdate = true;
            });
          }
        });

        const wrapper = new THREE.Group();
        wrapper.scale.setScalar(scale);
        wrapper.add(model);
        pivot.add(wrapper);
        loadedRoot = model;
        loaded = true;
        onReady?.();
      },
      undefined,
      () => {
        if (!disposed) onError?.();
      },
    );

    let currentDistance = 4.6;
    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;

      // Fit the normalized model comfortably with a little breathing room.
      const baseDistance = 4.25;
      const distanceFactor = Math.min(1.45, Math.max(1, 1.15 / aspect));
      currentDistance = baseDistance * distanceFactor;
      camera.position.set(0, currentDistance * 0.16, currentDistance);
      camera.lookAt(cameraTarget);
      camera.updateProjectionMatrix();
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const clock = new THREE.Clock();
    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (loaded && !prefersReducedMotion && !dragging && autoRotateRef.current) {
        targetRotation += delta * 0.32;
      }

      currentRotation +=
        (targetRotation - currentRotation) * (dragging ? 0.3 : 0.08);
      pivot.rotation.y = currentRotation;

      if (loaded && !prefersReducedMotion) {
        pivot.position.y = Math.sin(elapsed * 1.1) * 0.025;
      }

      renderer.render(scene, camera);
    };
    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", endDrag);
      canvas.removeEventListener("pointercancel", endDrag);
      if (loadedRoot) disposeObject(loadedRoot);
      envTarget.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [src, alt, onReady, onError]);

  return <div ref={mountRef} className="h-full w-full" />;
}

function disposeObject(root: THREE.Object3D) {
  const textures = new Set<THREE.Texture>();

  root.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.geometry?.dispose();
    const materials = Array.isArray(mesh.material)
      ? mesh.material
      : [mesh.material];
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) {
          textures.add(value);
        }
      });
      material.dispose();
    });
  });

  textures.forEach((texture) => texture.dispose());
}
