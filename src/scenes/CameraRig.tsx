import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, OrthographicCamera, PerspectiveCamera } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { FLOOR_PLAN } from '../data/floorPlan';
import { useApartmentStore } from '../store/useApartmentStore';

const BASE_OVERVIEW_POSITION = new THREE.Vector3(8.8, 10.6, 11.4);
const BASE_OVERVIEW_TARGET = new THREE.Vector3(0.0, 0.35, 0.1);

export const CameraRig: React.FC = () => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const autoRotate = useApartmentStore((s) => s.autoRotate);
  const cameraResetTick = useApartmentStore((s) => s.cameraResetTick);
  const zoomStepRequest = useApartmentStore((s) => s.zoomStepRequest);
  const screenshotTick = useApartmentStore((s) => s.screenshotTick);
  const viewportSize = useApartmentStore((s) => s.viewportSize);

  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isAnimatingRef = useRef(false);
  const goalPosRef = useRef(BASE_OVERVIEW_POSITION.clone());
  const goalTargetRef = useRef(BASE_OVERVIEW_TARGET.clone());
  const lastZoomTickRef = useRef(0);
  const lastScreenshotTickRef = useRef(0);
  const lastRoomRef = useRef<string | null>(null);
  const lastResetTickRef = useRef(0);
  const lastViewModeRef = useRef(viewMode);

  const { camera, gl, scene, size, setSize } = useThree();

  // Keep R3F WebGL canvas size locked in sync with ResizeObserver container dimensions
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

  // Compute responsive orthographic fit zoom & perspective distance multiplier
  const { orthoZoom, overviewPosition } = useMemo(() => {
    const w = Math.max(280, viewportSize.width);
    const h = Math.max(280, viewportSize.height);
    const aspect = w / h;

    // Fit entire ~12m x 11.5m apartment footprint comfortably inside any viewport
    const fitZoom = THREE.MathUtils.clamp(Math.min(w / 12.6, h / 12.2), 20, 82);

    // On narrow portrait viewports, pull initial overview camera back slightly so full footprint fits
    const distScale = aspect < 0.7 ? 1.48 : aspect < 1.0 ? 1.26 : 1.0;
    const pos = BASE_OVERVIEW_POSITION.clone()
      .sub(BASE_OVERVIEW_TARGET)
      .multiplyScalar(distScale)
      .add(BASE_OVERVIEW_TARGET);

    return { orthoZoom: fitZoom, overviewPosition: pos };
  }, [viewportSize.width, viewportSize.height]);

  // Keep camera projection crisp on ResizeObserver container size changes without snapping user's orbit
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const w = Math.max(1, viewportSize.width);
      const h = Math.max(1, viewportSize.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    } else if (camera instanceof THREE.OrthographicCamera) {
      camera.updateProjectionMatrix();
    }
  }, [viewportSize.width, viewportSize.height, camera]);

  // Trigger smooth camera animation ONLY when room selection, reset, or view mode intentionally changes
  useEffect(() => {
    const roomChanged = lastRoomRef.current !== selectedRoomId;
    const resetChanged = lastResetTickRef.current !== cameraResetTick;
    const modeChanged = lastViewModeRef.current !== viewMode;

    lastRoomRef.current = selectedRoomId;
    lastResetTickRef.current = cameraResetTick;
    lastViewModeRef.current = viewMode;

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

    if (viewMode !== 'isometric') return;
    if (!roomChanged && !resetChanged && !modeChanged) return;

    if (selectedRoomId) {
      const room = FLOOR_PLAN.rooms.find((r) => r.id === selectedRoomId);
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
      }
    } else {
      goalPosRef.current.copy(overviewPosition);
      goalTargetRef.current.copy(BASE_OVERVIEW_TARGET);
      isAnimatingRef.current = true;
    }
  }, [selectedRoomId, viewMode, cameraResetTick, overviewPosition, orthoZoom, viewportSize.width, viewportSize.height, camera]);

  // Handle Zoom In / Out toolbar clicks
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
      const nextLen = THREE.MathUtils.clamp(offset.length() * scale, 3.0, 32);
      offset.setLength(nextLen);
      camera.position.copy(target).add(offset);
      controlsRef.current.update();
    }
  }, [zoomStepRequest, viewMode, camera]);

  // Handle Screenshot Export
  useEffect(() => {
    if (screenshotTick === 0 || screenshotTick === lastScreenshotTickRef.current) return;
    lastScreenshotTickRef.current = screenshotTick;

    gl.render(scene, camera);
    const dataUrl = gl.domElement.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `apartment-3d-${viewMode}-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  }, [screenshotTick, gl, scene, camera, viewMode]);

  useFrame((_, delta) => {
    if (!isAnimatingRef.current || viewMode !== 'isometric' || !controlsRef.current) return;

    const alpha = Math.min(1, delta * 4.5);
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

  if (viewMode === 'walkthrough') return null;

  return (
    <>
      {viewMode === 'top' ? (
        <OrthographicCamera
          makeDefault
          position={[0, 22, 0.001]}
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
          far={100}
        />
      )}

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        enableRotate={viewMode === 'isometric'}
        autoRotate={viewMode === 'isometric' && autoRotate}
        autoRotateSpeed={0.9}
        minDistance={3.0}
        maxDistance={32.0}
        minZoom={16}
        maxZoom={180}
        maxPolarAngle={viewMode === 'isometric' ? Math.PI * 0.48 : 0.02}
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
