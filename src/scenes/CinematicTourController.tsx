import React, { useEffect, useMemo, useRef } from 'react';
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
  const breatheTimeRef = useRef(0);
  const lookAtVec = useRef(new THREE.Vector3());
  const camPosVec = useRef(new THREE.Vector3());

  // Build smooth closed Catmull-Rom splines for steadicam-like architectural film motion
  const { posCurve, targetCurve } = useMemo(() => {
    if (waypoints.length < 2) return { posCurve: null, targetCurve: null };
    const positions = waypoints.map((w) => new THREE.Vector3(...w.position));
    const targets = waypoints.map((w) => new THREE.Vector3(...w.target));
    return {
      posCurve: new THREE.CatmullRomCurve3(positions, true, 'centripetal', 0.45),
      targetCurve: new THREE.CatmullRomCurve3(targets, true, 'centripetal', 0.45),
    };
  }, [waypoints]);

  // Reset elapsed when user manually switches waypoint
  useEffect(() => {
    elapsedRef.current = 0;
  }, [cinematicIndex, activePropertyId]);

  useFrame((_, delta) => {
    if (viewMode !== 'cinematic' || waypoints.length === 0) return;

    const dt = Math.min(delta, 0.05);
    breatheTimeRef.current += dt;

    const count = waypoints.length;
    const safeIdx = cinematicIndex % count;
    const currentWp = waypoints[safeIdx];

    if (cinematicPlaying) {
      elapsedRef.current += dt * cinematicSpeed;
      if (elapsedRef.current >= currentWp.durationSec) {
        elapsedRef.current = 0;
        setCinematicIndex((safeIdx + 1) % count);
        return;
      }
    }

    const rawT = THREE.MathUtils.clamp(elapsedRef.current / currentWp.durationSec, 0, 1);
    // Gentle ease-in-out while keeping forward momentum along the spline
    const easedT = rawT * rawT * (3 - 2 * rawT);

    if (posCurve && targetCurve) {
      const globalU = (safeIdx + easedT) / count;
      posCurve.getPointAt(globalU % 1, camPosVec.current);
      targetCurve.getPointAt(globalU % 1, lookAtVec.current);
    } else {
      camPosVec.current.set(...currentWp.position);
      lookAtVec.current.set(...currentWp.target);
    }

    // Subtle natural steadicam breathing drift
    camPosVec.current.y += Math.sin(breatheTimeRef.current * 1.15) * 0.012;

    camera.position.lerp(camPosVec.current, 1 - Math.exp(-5.5 * dt));
    camera.lookAt(lookAtVec.current);
  });

  if (viewMode !== 'cinematic' || waypoints.length === 0) return null;

  const first = waypoints[0];
  return (
    <PerspectiveCamera
      makeDefault
      position={first.position}
      fov={46}
      near={0.08}
      far={80}
    />
  );
};
