import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { FLOOR_PLAN } from '../data/floorPlan';
import { useApartmentStore } from '../store/useApartmentStore';
import { buildCollisionSegments, resolveWalkthroughCollision } from '../utils/collision';

const EYE_HEIGHT = 1.65;
const MOVE_SPEED = 3.2; // meters / second
const PLAYER_RADIUS = 0.28;

export const WalkthroughController: React.FC = () => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const openDoors = useApartmentStore((s) => s.openDoors);
  const mobileMoveInput = useApartmentStore((s) => s.mobileMoveInput);
  const mobileLookDelta = useApartmentStore((s) => s.mobileLookDelta);
  const cameraResetTick = useApartmentStore((s) => s.cameraResetTick);

  const { camera, gl } = useThree();

  const keysRef = useRef<Record<string, boolean>>({});
  const yawRef = useRef(FLOOR_PLAN.walkthroughSpawn.yaw);
  const pitchRef = useRef(-0.04);
  const posRef = useRef(new THREE.Vector3(...FLOOR_PLAN.walkthroughSpawn.position));
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const lastMobileLookTick = useRef(0);

  const collisionSegments = useMemo(() => buildCollisionSegments(openDoors), [openDoors]);

  // Reset position on enter or reset button
  useEffect(() => {
    if (viewMode !== 'walkthrough') return;
    posRef.current.set(...FLOOR_PLAN.walkthroughSpawn.position);
    yawRef.current = FLOOR_PLAN.walkthroughSpawn.yaw;
    pitchRef.current = -0.04;
    camera.position.copy(posRef.current);
  }, [viewMode, cameraResetTick, camera]);

  // Keyboard & mouse look listeners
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
        yawRef.current -= e.movementX * 0.0022;
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current - e.movementY * 0.002,
          -Math.PI * 0.42,
          Math.PI * 0.42
        );
      } else if (draggingRef.current) {
        const dx = e.clientX - lastPointerRef.current.x;
        const dy = e.clientY - lastPointerRef.current.y;
        lastPointerRef.current = { x: e.clientX, y: e.clientY };
        yawRef.current -= dx * 0.0042;
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current - dy * 0.0036,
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

  // Apply mobile touch look pad deltas
  useEffect(() => {
    if (mobileLookDelta.tick === lastMobileLookTick.current) return;
    lastMobileLookTick.current = mobileLookDelta.tick;
    yawRef.current -= mobileLookDelta.dx * 0.0055;
    pitchRef.current = THREE.MathUtils.clamp(
      pitchRef.current - mobileLookDelta.dy * 0.0045,
      -Math.PI * 0.42,
      Math.PI * 0.42
    );
  }, [mobileLookDelta]);

  useFrame((_, delta) => {
    if (viewMode !== 'walkthrough') return;
    const dt = Math.min(delta, 0.05);

    const k = keysRef.current;
    let forward = 0;
    let strafe = 0;

    if (k['KeyW'] || k['ArrowUp']) forward += 1;
    if (k['KeyS'] || k['ArrowDown']) forward -= 1;
    if (k['KeyA'] || k['ArrowLeft']) strafe -= 1;
    if (k['KeyD'] || k['ArrowRight']) strafe += 1;

    // Combine with mobile joystick input
    forward += mobileMoveInput.y;
    strafe += mobileMoveInput.x;

    if (Math.abs(forward) > 0.01 || Math.abs(strafe) > 0.01) {
      const mag = Math.hypot(forward, strafe);
      if (mag > 1) {
        forward /= mag;
        strafe /= mag;
      }

      const sinY = Math.sin(yawRef.current);
      const cosY = Math.cos(yawRef.current);
      // Camera forward vector in XZ is (-sinY, -cosY), right vector is (cosY, -sinY)
      const moveX = (-sinY * forward + cosY * strafe) * MOVE_SPEED * dt;
      const moveZ = (-cosY * forward - sinY * strafe) * MOVE_SPEED * dt;

      const [nextX, nextZ] = resolveWalkthroughCollision(
        [posRef.current.x + moveX, posRef.current.z + moveZ],
        PLAYER_RADIUS,
        collisionSegments
      );
      posRef.current.set(nextX, EYE_HEIGHT, nextZ);
    }

    camera.position.copy(posRef.current);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = yawRef.current;
    camera.rotation.x = pitchRef.current;
    camera.rotation.z = 0;
  });

  if (viewMode !== 'walkthrough') return null;

  return (
    <PerspectiveCamera
      makeDefault
      position={FLOOR_PLAN.walkthroughSpawn.position}
      fov={62}
      near={0.08}
      far={60}
    />
  );
};
