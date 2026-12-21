import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { getPropertyById } from '../data/properties';
import { useApartmentStore } from '../store/useApartmentStore';

export const CinematicTourController: React.FC = () => {
  const activePropertyId = useApartmentStore((s) => s.activePropertyId);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const cinematicPlaying = useApartmentStore((s) => s.cinematicPlaying);
  const cinematicIndex = useApartmentStore((s) => s.cinematicIndex);
  const cinematicSpeed = useApartmentStore((s) => s.cinematicSpeed);
  const setCinematicIndex = useApartmentStore((s) => s.setCinematicIndex);

  const property = getPropertyById(activePropertyId);
  const waypoints = property.cinematicTour;

  const { camera } = useThree();
  const elapsedRef = useRef(0);
  const lookAtVec = useRef(new THREE.Vector3());
  const camPosVec = useRef(new THREE.Vector3());

  // Reset elapsed when user manually switches waypoint
  useEffect(() => {
    elapsedRef.current = 0;
  }, [cinematicIndex, activePropertyId]);

  useFrame((_, delta) => {
    if (viewMode !== 'cinematic' || waypoints.length === 0) return;

    const currentWp = waypoints[cinematicIndex % waypoints.length];
    const nextIdx = (cinematicIndex + 1) % waypoints.length;
    const nextWp = waypoints[nextIdx];

    if (cinematicPlaying) {
      elapsedRef.current += delta * cinematicSpeed;
      if (elapsedRef.current >= currentWp.durationSec) {
        elapsedRef.current = 0;
        setCinematicIndex(nextIdx);
        return;
      }
    }

    const rawT = THREE.MathUtils.clamp(elapsedRef.current / currentWp.durationSec, 0, 1);
    // Smoothstep easing for cinematic glide
    const smoothT = rawT * rawT * (3 - 2 * rawT);

    const p0 = new THREE.Vector3(...currentWp.position);
    const p1 = new THREE.Vector3(...nextWp.position);
    const t0 = new THREE.Vector3(...currentWp.target);
    const t1 = new THREE.Vector3(...nextWp.target);

    camPosVec.current.lerpVectors(p0, p1, smoothT);
    lookAtVec.current.lerpVectors(t0, t1, smoothT);

    camera.position.lerp(camPosVec.current, 1 - Math.exp(-6 * Math.min(delta, 0.05)));
    camera.lookAt(lookAtVec.current);
  });

  if (viewMode !== 'cinematic' || waypoints.length === 0) return null;

  const first = waypoints[0];
  return (
    <PerspectiveCamera
      makeDefault
      position={first.position}
      fov={52}
      near={0.1}
      far={80}
    />
  );
};
