import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, OrthographicCamera, PerspectiveCamera } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { getPropertyById } from '../data/properties';
import { GRAPHICS_PRESETS } from '../data/materials';
import { useApartmentStore } from '../store/useApartmentStore';

export const CameraRig: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const autoRotate = useApartmentStore((s) => s.autoRotate);
  const cameraResetTick = useApartmentStore((s) => s.cameraResetTick);
  const zoomStepRequest = useApartmentStore((s) => s.zoomStepRequest);
  const customCameraTarget = useApartmentStore((s) => s.customCameraTarget);
  const saveBookmarkRequestTick = useApartmentStore((s) => s.saveBookmarkRequestTick);
  const exportRequest = useApartmentStore((s) => s.exportRequest);
  const viewportSize = useApartmentStore((s) => s.viewportSize);
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const addCameraBookmark = useApartmentStore((s) => s.addCameraBookmark);
  const bookmarks = useApartmentStore((s) => s.bookmarksByProperty[activePropertyId] ?? []);
  const customization = useApartmentStore((s) => s.customizationsByProperty[activePropertyId]);

  const property = getPropertyById(activePropertyId);

  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isAnimatingRef = useRef(false);
  const goalPosRef = useRef(new THREE.Vector3(...property.defaultCamera.position));
  const goalTargetRef = useRef(new THREE.Vector3(...property.defaultCamera.target));
  const lastZoomTickRef = useRef(0);
  const lastExportTickRef = useRef(0);
  const lastBookmarkTickRef = useRef(0);
  const lastCustomTargetTickRef = useRef(0);
  const lastSaveReqTickRef = useRef(0);
  const lastRoomRef = useRef<string | null>(null);
  const lastResetTickRef = useRef(0);
  const lastViewModeRef = useRef(viewMode);
  const lastPropertyRef = useRef(activePropertyId);

  const { camera, gl, scene, size, setSize } = useThree();

  // Sync WebGL canvas dimensions directly from ViewportContainer's ResizeObserver
  useEffect(() => {
    if (
      viewportSize.width > 0 &&
      viewportSize.height > 0 &&
      (Math.abs(size.width - viewportSize.width) > 1 ||
        Math.abs(size.height - viewportSize.height) > 1)
    ) {
      setSize(viewportSize.width, viewportSize.height);
    }
  }, [viewportSize.width, viewportSize.height, size.width, size.height, setSize]);

  // Compute responsive orthographic fit zoom & portrait overview distance
  const { orthoZoom, overviewPosition, overviewTarget } = useMemo(() => {
    const w = Math.max(280, viewportSize.width);
    const h = Math.max(280, viewportSize.height);
    const aspect = w / h;

    const xs = property.boundary.map((p) => p[0]);
    const zs = property.boundary.map((p) => p[1]);
    const spanX = Math.max(...xs) - Math.min(...xs) + 2.4;
    const spanZ = Math.max(...zs) - Math.min(...zs) + 2.4;

    const fitZoom = THREE.MathUtils.clamp(Math.min(w / spanX, h / spanZ), 18, 84);
    const distScale = aspect < 0.7 ? 1.48 : aspect < 1.0 ? 1.26 : 1.0;

    const baseTgt = new THREE.Vector3(...property.defaultCamera.target);
    const basePos = new THREE.Vector3(...property.defaultCamera.position);
    const pos = basePos.clone().sub(baseTgt).multiplyScalar(distScale).add(baseTgt);

    return { orthoZoom: fitZoom, overviewPosition: pos, overviewTarget: baseTgt };
  }, [viewportSize.width, viewportSize.height, property]);

  // Keep projection crisp on resize
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.aspect = Math.max(1, viewportSize.width) / Math.max(1, viewportSize.height);
      camera.updateProjectionMatrix();
    } else if (camera instanceof THREE.OrthographicCamera) {
      camera.updateProjectionMatrix();
    }
  }, [viewportSize.width, viewportSize.height, camera]);

  // Handle view mode presets, room focus, property switches, and reset
  useEffect(() => {
    const propChanged = lastPropertyRef.current !== activePropertyId;
    const roomChanged = lastRoomRef.current !== selectedRoomId;
    const resetChanged = lastResetTickRef.current !== cameraResetTick;
    const modeChanged = lastViewModeRef.current !== viewMode;

    lastPropertyRef.current = activePropertyId;
    lastRoomRef.current = selectedRoomId;
    lastResetTickRef.current = cameraResetTick;
    lastViewModeRef.current = viewMode;

    if (viewMode === 'walkthrough' || viewMode === 'cinematic') return;

    if (viewMode === 'top') {
      isAnimatingRef.current = false;
      if (camera instanceof THREE.OrthographicCamera) {
        camera.zoom = orthoZoom;
        camera.updateProjectionMatrix();
      }
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
        controlsRef.current.update();
      }
      return;
    }

    if (!propChanged && !roomChanged && !resetChanged && !modeChanged) return;

    if (selectedRoomId) {
      const room = property.rooms.find((r) => r.id === selectedRoomId);
      if (room) {
        const aspect = viewportSize.width / Math.max(1, viewportSize.height);
        const target = new THREE.Vector3(...room.cameraFocus.target);
        const rawPos = new THREE.Vector3(...room.cameraFocus.position);
        if (aspect < 0.85) {
          rawPos.sub(target).multiplyScalar(1.22).add(target);
        }
        goalPosRef.current.copy(rawPos);
        goalTargetRef.current.copy(target);
        isAnimatingRef.current = true;
        return;
      }
    }

    // View mode specific camera angles
    if (viewMode === 'front') {
      goalPosRef.current.set(0, 4.5, 14.5);
      goalTargetRef.current.set(0, 1.0, 0);
    } else if (viewMode === 'rear') {
      goalPosRef.current.set(0, 4.5, -14.5);
      goalTargetRef.current.set(0, 1.0, 0);
    } else if (viewMode === 'left') {
      goalPosRef.current.set(-15.0, 4.5, 0);
      goalTargetRef.current.set(0, 1.0, 0);
    } else if (viewMode === 'right') {
      goalPosRef.current.set(15.0, 4.5, 0);
      goalTargetRef.current.set(0, 1.0, 0);
    } else if (viewMode === 'perspective') {
      goalPosRef.current.set(overviewPosition.x * 0.85, 5.2, overviewPosition.z * 0.88);
      goalTargetRef.current.copy(overviewTarget);
    } else if (viewMode === 'dollhouse') {
      goalPosRef.current.set(overviewPosition.x * 0.72, 16.5, overviewPosition.z * 0.72);
      goalTargetRef.current.set(0, 0, 0);
    } else if (viewMode === 'exploded') {
      goalPosRef.current.set(overviewPosition.x * 1.15, 13.5, overviewPosition.z * 1.15);
      goalTargetRef.current.set(0, 1.4, 0);
    } else {
      goalPosRef.current.copy(overviewPosition);
      goalTargetRef.current.copy(overviewTarget);
    }
    isAnimatingRef.current = true;
  }, [
    activePropertyId,
    selectedRoomId,
    viewMode,
    cameraResetTick,
    overviewPosition,
    overviewTarget,
    orthoZoom,
    property.rooms,
    viewportSize.width,
    viewportSize.height,
    camera,
  ]);

  // Jump to custom saved camera bookmark
  useEffect(() => {
    if (!customCameraTarget || customCameraTarget.tick === lastCustomTargetTickRef.current) return;
    lastCustomTargetTickRef.current = customCameraTarget.tick;
    goalPosRef.current.set(...customCameraTarget.position);
    goalTargetRef.current.set(...customCameraTarget.target);
    isAnimatingRef.current = true;
  }, [customCameraTarget]);

  // Save current camera view as a bookmark
  useEffect(() => {
    if (
      saveBookmarkRequestTick === 0 ||
      saveBookmarkRequestTick === lastSaveReqTickRef.current
    ) {
      return;
    }
    lastSaveReqTickRef.current = saveBookmarkRequestTick;
    lastBookmarkTickRef.current = bookmarks.length;
    const tgt = controlsRef.current?.target ?? overviewTarget;
    addCameraBookmark(
      `View ${bookmarks.length + 1}`,
      [
        Number(camera.position.x.toFixed(2)),
        Number(camera.position.y.toFixed(2)),
        Number(camera.position.z.toFixed(2)),
      ],
      [
        Number(tgt.x.toFixed(2)),
        Number(tgt.y.toFixed(2)),
        Number(tgt.z.toFixed(2)),
      ]
    );
  }, [saveBookmarkRequestTick, addCameraBookmark, bookmarks.length, camera, overviewTarget]);

  // Zoom In / Out buttons
  useEffect(() => {
    if (!zoomStepRequest || zoomStepRequest.tick === lastZoomTickRef.current) return;
    lastZoomTickRef.current = zoomStepRequest.tick;

    if (viewMode === 'top' && camera instanceof THREE.OrthographicCamera) {
      const factor = zoomStepRequest.delta > 0 ? 1.2 : 0.84;
      camera.zoom = THREE.MathUtils.clamp(camera.zoom * factor, 16, 180);
      camera.updateProjectionMatrix();
    } else if (controlsRef.current) {
      const target = controlsRef.current.target;
      const offset = camera.position.clone().sub(target);
      const scale = zoomStepRequest.delta > 0 ? 0.8 : 1.25;
      const nextLen = THREE.MathUtils.clamp(offset.length() * scale, 2.8, 36);
      offset.setLength(nextLen);
      camera.position.copy(target).add(offset);
      controlsRef.current.update();
    }
  }, [zoomStepRequest, viewMode, camera]);

  // High-Resolution Offscreen Screenshot & GLB / JSON Export
  useEffect(() => {
    if (!exportRequest || exportRequest.tick === lastExportTickRef.current) return;
    lastExportTickRef.current = exportRequest.tick;

    if (exportRequest.kind === 'json') {
      const payload = {
        propertyId: property.id,
        propertyName: property.name,
        exportedAt: new Date().toISOString(),
        customization,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${property.id}-design-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    if (exportRequest.kind === 'glb') {
      const root = scene.getObjectByName('apartment-root');
      if (!root) return;
      const exporter = new GLTFExporter();
      exporter.parse(
        root,
        (result) => {
          const blob =
            result instanceof ArrayBuffer
              ? new Blob([result], { type: 'model/gltf-binary' })
              : new Blob([JSON.stringify(result)], { type: 'model/gltf+json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${property.id}-3d-model.${result instanceof ArrayBuffer ? 'glb' : 'gltf'}`;
          a.click();
          URL.revokeObjectURL(url);
        },
        (err) => {
          console.error('GLTF export failed:', err);
        },
        { binary: true }
      );
      return;
    }

    // High-Resolution Offscreen Screenshot Render (HD, 2K, 4K, 8K)
    const maxTex = gl.capabilities.maxTextureSize || 4096;
    const targetW = Math.min(exportRequest.width, maxTex);
    const targetH = Math.min(exportRequest.height, maxTex);

    const prevPixelRatio = gl.getPixelRatio();
    const prevSize = new THREE.Vector2();
    gl.getSize(prevSize);
    const prevBg = scene.background;
    const prevClearAlpha = gl.getClearAlpha();
    const prevAspect = camera instanceof THREE.PerspectiveCamera ? camera.aspect : 1;

    try {
      gl.setPixelRatio(1);
      gl.setSize(targetW, targetH, false);

      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = targetW / targetH;
        camera.updateProjectionMatrix();
      }

      if (exportRequest.kind === 'transparent-png') {
        scene.background = null;
        gl.setClearAlpha(0);
      }

      gl.render(scene, camera);

      const mime = exportRequest.kind === 'jpeg' ? 'image/jpeg' : 'image/png';
      const ext = exportRequest.kind === 'jpeg' ? 'jpg' : 'png';
      const dataUrl = gl.domElement.toDataURL(mime, 0.94);
      const link = document.createElement('a');
      link.download = `${property.id}-${targetW}x${targetH}-${Date.now()}.${ext}`;
      link.href = dataUrl;
      link.click();
    } finally {
      scene.background = prevBg;
      gl.setClearAlpha(prevClearAlpha);
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = prevAspect;
        camera.updateProjectionMatrix();
      }
      const dpr = Math.min(window.devicePixelRatio || 1, GRAPHICS_PRESETS[graphicsPreset].dprRange[1]);
      gl.setPixelRatio(prevPixelRatio || dpr);
      gl.setSize(prevSize.x, prevSize.y, false);
    }
  }, [exportRequest, gl, scene, camera, property.id, property.name, customization, graphicsPreset]);

  useFrame((_, delta) => {
    if (
      !isAnimatingRef.current ||
      viewMode === 'walkthrough' ||
      viewMode === 'cinematic' ||
      viewMode === 'top' ||
      !controlsRef.current
    ) {
      return;
    }

    const alpha = 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
    camera.position.lerp(goalPosRef.current, alpha);
    controlsRef.current.target.lerp(goalTargetRef.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(goalPosRef.current) < 0.04 &&
      controlsRef.current.target.distanceTo(goalTargetRef.current) < 0.04
    ) {
      isAnimatingRef.current = false;
    }
  });

  if (viewMode === 'walkthrough' || viewMode === 'cinematic') return null;

  return (
    <>
      {viewMode === 'top' ? (
        <OrthographicCamera
          makeDefault
          position={[0, 22, 0.05]}
          zoom={orthoZoom}
          near={0.1}
          far={80}
        />
      ) : (
        <PerspectiveCamera
          makeDefault
          position={[overviewPosition.x, overviewPosition.y, overviewPosition.z]}
          fov={40}
          near={0.1}
          far={120}
        />
      )}

      <OrbitControls
        key={viewMode === 'top' ? 'ortho-controls' : 'persp-controls'}
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        enableRotate={viewMode !== 'top'}
        autoRotate={viewMode === 'isometric' && autoRotate}
        autoRotateSpeed={0.85}
        minDistance={2.8}
        maxDistance={36.0}
        minZoom={16}
        maxZoom={180}
        maxPolarAngle={viewMode === 'top' ? 0.02 : Math.PI * 0.485}
        touches={{
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        }}
        onStart={() => {
          isAnimatingRef.current = false;
        }}
      />
    </>
  );
};
