import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { getPropertyById } from '../data/properties';
import { useApartmentStore } from '../store/useApartmentStore';
import { buildCollisionSegments, resolveWalkthroughCollision } from '../utils/collision';

const EYE_HEIGHT = 1.65;
const PLAYER_RADIUS = 0.28;

export const WalkthroughController: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const openDoors = useApartmentStore((s) => s.openDoors);
  const walkSpeed = useApartmentStore((s) => s.walkSpeed);
  const mobileMoveInput = useApartmentStore((s) => s.mobileMoveInput);
  const mobileLookDelta = useApartmentStore((s) => s.mobileLookDelta);
  const cameraResetTick = useApartmentStore((s) => s.cameraResetTick);
  const setWalkPlayerPose = useApartmentStore((s) => s.setWalkPlayerPose);

  const property = getPropertyById(activePropertyId);
  const { camera, gl } = useThree();

  const keysRef = useRef<Record<string, boolean>>({});
  const targetYawRef = useRef(property.walkthroughSpawn.yaw);
  const targetPitchRef = useRef(-0.04);
  const smoothYawRef = useRef(property.walkthroughSpawn.yaw);
  const smoothPitchRef = useRef(-0.04);
  const posRef = useRef(new THREE.Vector3(...property.walkthroughSpawn.position));
  const velocityRef = useRef(new THREE.Vector2(0, 0));
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const lastMobileLookTick = useRef(0);
  const minimapTimerRef = useRef(0);

  const collisionSegments = useMemo(
    () => buildCollisionSegments(property, openDoors),
    [property, openDoors]
  );

  // Reset position on enter, property switch, or reset button
  useEffect(() => {
    if (viewMode !== 'walkthrough') return;
    posRef.current.set(...property.walkthroughSpawn.position);
    targetYawRef.current = property.walkthroughSpawn.yaw;
    smoothYawRef.current = property.walkthroughSpawn.yaw;
    targetPitchRef.current = -0.04;
    smoothPitchRef.current = -0.04;
    velocityRef.current.set(0, 0);
    camera.position.copy(posRef.current);
  }, [viewMode, cameraResetTick, property.walkthroughSpawn, camera]);

  // Keyboard & pointer listeners
  useEffect(() => {
    if (viewMode !== 'walkthrough') return;

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    const dom = gl.domElement;
    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (document.pointerLockElement === dom) {
        targetYawRef.current -= e.movementX * 0.0024;
        targetPitchRef.current = THREE.MathUtils.clamp(
          targetPitchRef.current - e.movementY * 0.0021,
          -Math.PI * 0.42,
          Math.PI * 0.42
        );
      } else if (draggingRef.current) {
        const dx = e.clientX - lastPointerRef.current.x;
        const dy = e.clientY - lastPointerRef.current.y;
        lastPointerRef.current = { x: e.clientX, y: e.clientY };
        targetYawRef.current -= dx * 0.0046;
        targetPitchRef.current = THREE.MathUtils.clamp(
          targetPitchRef.current - dy * 0.0038,
          -Math.PI * 0.42,
          Math.PI * 0.42
        );
      }
    };
    const onPointerUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      keysRef.current = {};
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [viewMode, gl]);

  // Mobile look pad deltas feed smoothed target yaw/pitch
  useEffect(() => {
    if (mobileLookDelta.tick === lastMobileLookTick.current) return;
    lastMobileLookTick.current = mobileLookDelta.tick;
    targetYawRef.current -= mobileLookDelta.dx * 0.0058;
    targetPitchRef.current = THREE.MathUtils.clamp(
      targetPitchRef.current - mobileLookDelta.dy * 0.0046,
      -Math.PI * 0.42,
      Math.PI * 0.42
    );
  }, [mobileLookDelta]);

  useFrame((_, delta) => {
    if (viewMode !== 'walkthrough') return;
    const dt = Math.min(delta, 0.05);

    // Smoothly interpolate look rotation (exponential damping eliminates mouse/touch jitter)
    const lookAlpha = 1 - Math.exp(-18 * dt);
    smoothYawRef.current = THREE.MathUtils.lerp(
      smoothYawRef.current,
      targetYawRef.current,
      lookAlpha
    );
    smoothPitchRef.current = THREE.MathUtils.lerp(
      smoothPitchRef.current,
      targetPitchRef.current,
      lookAlpha
    );

    const k = keysRef.current;
    let forward = 0;
    let strafe = 0;

    if (k['KeyW'] || k['ArrowUp']) forward += 1;
    if (k['KeyS'] || k['ArrowDown']) forward -= 1;
    if (k['KeyA'] || k['ArrowLeft']) strafe -= 1;
    if (k['KeyD'] || k['ArrowRight']) strafe += 1;

    forward += mobileMoveInput.y;
    strafe += mobileMoveInput.x;

    const mag = Math.hypot(forward, strafe);
    if (mag > 1) {
      forward /= mag;
      strafe /= mag;
    }

    const sinY = Math.sin(smoothYawRef.current);
    const cosY = Math.cos(smoothYawRef.current);
    const targetVx = (-sinY * forward + cosY * strafe) * walkSpeed;
    const targetVz = (-cosY * forward - sinY * strafe) * walkSpeed;

    // Smooth acceleration & deceleration curve
    const moveAlpha = 1 - Math.exp(-10 * dt);
    velocityRef.current.x = THREE.MathUtils.lerp(velocityRef.current.x, targetVx, moveAlpha);
    velocityRef.current.y = THREE.MathUtils.lerp(velocityRef.current.y, targetVz, moveAlpha);

    if (velocityRef.current.lengthSq() > 1e-5) {
      const [nextX, nextZ] = resolveWalkthroughCollision(
        [
          posRef.current.x + velocityRef.current.x * dt,
          posRef.current.z + velocityRef.current.y * dt,
        ],
        PLAYER_RADIUS,
        collisionSegments,
        property.boundary
      );
      posRef.current.set(nextX, EYE_HEIGHT, nextZ);
    }

    camera.position.copy(posRef.current);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = smoothYawRef.current;
    camera.rotation.x = smoothPitchRef.current;
    camera.rotation.z = 0;

    // Update minimap pose at ~10 Hz
    minimapTimerRef.current += dt;
    if (minimapTimerRef.current > 0.1) {
      minimapTimerRef.current = 0;
      setWalkPlayerPose(
        [posRef.current.x, posRef.current.y, posRef.current.z],
        smoothYawRef.current
      );
    }
  });

  if (viewMode !== 'walkthrough') return null;

  return (
    <PerspectiveCamera
      makeDefault
      position={property.walkthroughSpawn.position}
      fov={64}
      near={0.08}
      far={64}
    />
  );
};
