"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface PetaCibungur3DSceneProps {
  onReady?: () => void;
  onError?: () => void;
}

const MODEL_URL = "/models/desa_cibungur_3d_biru.glb";
const TARGET_SIZE = 2.25;

export default function PetaCibungur3DScene({
  onReady,
  onError,
}: PetaCibungur3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let rafId = 0;
    let loadedModel: THREE.Object3D | null = null;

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
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.toneMappingExposure = 1;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.touchAction = "pan-y";
    canvas.setAttribute("role", "img");
    canvas.setAttribute(
      "aria-label",
      "Model 3D peta Desa Cibungur. Seret ke kiri atau kanan untuk memutar model.",
    );
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    const cameraTarget = new THREE.Vector3(0, -0.02, 0.32);

    // Soft studio lighting
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnvironment, 0.04);
    scene.environment = envTarget.texture;
    roomEnvironment.dispose();
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xffffff, 0x93c5fd, 1.15));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(3, 5, 2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.9);
    rimLight.position.set(-3, 2.5, -3);
    scene.add(rimLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let targetRotation = -0.5;
    let currentRotation = targetRotation;
    let dragging = false;
    let lastPointerX = 0;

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

    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Load 3D model
    const loader = new GLTFLoader();
    loader.load(
      MODEL_URL,
      (gltf) => {
        if (disposed) {
          disposeObject(gltf.scene);
          return;
        }

        const model = gltf.scene;
        // The GLB is authored with Z as the extrusion axis (top view in XY).
        // Lay it flat so its thickness runs along Y.
        model.rotation.x = -Math.PI / 2;
        model.updateMatrixWorld(true);

        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const footprint = Math.max(size.x, size.z);
        const scale = footprint > 0 ? TARGET_SIZE / footprint : 1;

        model.position.sub(center);

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            materials.forEach((material) => {
              if ("envMapIntensity" in material) {
                material.envMapIntensity = 0.55;
              }
              material.needsUpdate = true;
            });
          }
        });

        const wrapper = new THREE.Group();
        wrapper.scale.setScalar(scale);
        wrapper.add(model);
        pivot.add(wrapper);
        loadedModel = model;
        onReady?.();
      },
      undefined,
      () => {
        if (!disposed) onError?.();
      },
    );

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      renderer.setSize(width, height, false);
      const aspect = width / height;
      camera.aspect = aspect;

      // Pull the camera back slightly on narrow viewports so the model fits.
      const distanceFactor = Math.min(1.45, Math.max(1, 1.08 / aspect));
      camera.position.set(0, 2.95 * distanceFactor, 3.85 * distanceFactor);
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

      if (!prefersReducedMotion && !dragging) {
        // Slow idle rotation, about one full turn per ~30 seconds.
        targetRotation += delta * 0.21;
      }

      currentRotation +=
        (targetRotation - currentRotation) * (dragging ? 0.3 : 0.08);
      pivot.rotation.y = currentRotation;

      if (!prefersReducedMotion) {
        pivot.position.y = Math.sin(elapsed * 0.9) * 0.035;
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
      if (loadedModel) disposeObject(loadedModel);
      envTarget.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [onReady, onError]);

  return <div ref={mountRef} className="h-full w-full" />;
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.geometry?.dispose();
    const materials = Array.isArray(mesh.material)
      ? mesh.material
      : [mesh.material];
    materials.forEach((material) => material.dispose());
  });
}
