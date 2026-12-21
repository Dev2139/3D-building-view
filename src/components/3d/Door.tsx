import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { WallOpening } from '../../data/floorPlan';
import { useApartmentStore } from '../../store/useApartmentStore';

interface DoorProps {
  opening: WallOpening;
  wallThickness: number;
}

export const Door: React.FC<DoorProps> = ({ opening, wallThickness }) => {
  const isOpen = useApartmentStore((s) => Boolean(s.openDoors[opening.id]));
  const toggleDoor = useApartmentStore((s) => s.toggleDoor);
  const [hovered, setHovered] = useState(false);

  const pivotRef = useRef<THREE.Group>(null);
  const slideRef = useRef<THREE.Group>(null);

  const isSliding = opening.type === 'sliding-door';
  const isMainDoor = opening.id === 'door_main';
  const frameDepth = wallThickness + 0.025;
  const frameThick = 0.04;
  const leafWidth = opening.width - frameThick * 2;
  const leafHeight = opening.height - frameThick;

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 7);
    if (isSliding && slideRef.current) {
      // Slide one glass leaf halfway across the opening
      const targetX = isOpen ? leafWidth * 0.44 : 0;
      slideRef.current.position.x = THREE.MathUtils.lerp(
        slideRef.current.position.x,
        targetX,
        speed
      );
    } else if (pivotRef.current) {
      const dir = opening.swingDirection ?? 1;
      const hingeSign = opening.hingeSide === 'end' ? -1 : 1;
      const targetRot = isOpen ? dir * hingeSign * (Math.PI * 0.48) : 0;
      pivotRef.current.rotation.y = THREE.MathUtils.lerp(
        pivotRef.current.rotation.y,
        targetRot,
        speed
      );
    }
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    toggleDoor(opening.id);
  };

  if (isSliding) {
    const halfLeaf = leafWidth / 2;
    return (
      <group position={[opening.offset, opening.sillHeight, 0]}>
        {/* Outer aluminum frame */}
        <mesh position={[opening.width / 2, opening.height - frameThick / 2, 0]} castShadow>
          <boxGeometry args={[opening.width, frameThick, frameDepth]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[frameThick / 2, opening.height / 2, 0]} castShadow>
          <boxGeometry args={[frameThick, opening.height, frameDepth]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[opening.width - frameThick / 2, opening.height / 2, 0]} castShadow>
          <boxGeometry args={[frameThick, opening.height, frameDepth]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.5} roughness={0.35} />
        </mesh>

        {/* Fixed Glass Panel (right half) */}
        <group position={[frameThick + halfLeaf * 1.5, leafHeight / 2, -0.015]}>
          <mesh castShadow>
            <boxGeometry args={[halfLeaf, leafHeight, 0.028]} />
            <meshPhysicalMaterial
              color="#d8ecf2"
              transparent
              opacity={0.34}
              roughness={0.08}
              metalness={0.1}
              reflectivity={0.9}
            />
          </mesh>
          <mesh position={[-halfLeaf / 2, 0, 0]}>
            <boxGeometry args={[0.035, leafHeight, 0.035]} />
            <meshStandardMaterial color="#3f3f46" metalness={0.5} roughness={0.35} />
          </mesh>
        </group>

        {/* Interactive Sliding Glass Panel (left half) */}
        <group
          ref={slideRef}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <group position={[frameThick + halfLeaf * 0.5, leafHeight / 2, 0.018]}>
            <mesh castShadow>
              <boxGeometry args={[halfLeaf, leafHeight, 0.03]} />
              <meshPhysicalMaterial
                color={hovered ? '#bfe7f5' : '#d8ecf2'}
                transparent
                opacity={hovered ? 0.48 : 0.36}
                roughness={0.08}
                metalness={0.1}
              />
            </mesh>
            {/* Vertical mullions */}
            <mesh position={[-halfLeaf / 2 + 0.02, 0, 0]}>
              <boxGeometry args={[0.04, leafHeight, 0.038]} />
              <meshStandardMaterial color={hovered ? '#1d4ed8' : '#3f3f46'} metalness={0.5} roughness={0.35} />
            </mesh>
            <mesh position={[halfLeaf / 2 - 0.02, 0, 0]}>
              <boxGeometry args={[0.04, leafHeight, 0.038]} />
              <meshStandardMaterial color={hovered ? '#1d4ed8' : '#3f3f46'} metalness={0.5} roughness={0.35} />
            </mesh>
            {/* Vertical pull handle */}
            <mesh position={[halfLeaf / 2 - 0.07, -0.08, 0.032]}>
              <boxGeometry args={[0.016, 0.28, 0.024]} />
              <meshStandardMaterial color="#d4d4d8" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>
    );
  }

  // Standard hinged architectural door
  const hingeAtEnd = opening.hingeSide === 'end';
  const hingeX = hingeAtEnd ? opening.width - frameThick : frameThick;
  const leafOffsetX = hingeAtEnd ? -leafWidth / 2 : leafWidth / 2;
  const handleOffsetX = hingeAtEnd ? -leafWidth + 0.09 : leafWidth - 0.09;
  const leafColor = isMainDoor ? '#6b4c35' : '#b89b78';
  const frameColor = isMainDoor ? '#4d3524' : '#8e7356';

  return (
    <group position={[opening.offset, opening.sillHeight, 0]}>
      {/* Door Frame: Top, Left, Right */}
      <mesh position={[opening.width / 2, opening.height - frameThick / 2, 0]} castShadow>
        <boxGeometry args={[opening.width, frameThick, frameDepth]} />
        <meshStandardMaterial color={frameColor} roughness={0.55} />
      </mesh>
      <mesh position={[frameThick / 2, opening.height / 2, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color={frameColor} roughness={0.55} />
      </mesh>
      <mesh position={[opening.width - frameThick / 2, opening.height / 2, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color={frameColor} roughness={0.55} />
      </mesh>

      {/* Hinged Leaf */}
      <group ref={pivotRef} position={[hingeX, 0, 0]}>
        <group
          position={[leafOffsetX, leafHeight / 2, 0]}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth, leafHeight, 0.042]} />
            <meshStandardMaterial
              color={hovered ? '#c8a982' : leafColor}
              roughness={0.48}
              metalness={0.05}
            />
          </mesh>

          {/* Subtle recessed panel trim */}
          <mesh position={[0, 0.04, 0.023]}>
            <boxGeometry args={[leafWidth * 0.72, leafHeight * 0.78, 0.005]} />
            <meshStandardMaterial color={frameColor} roughness={0.6} />
          </mesh>

          {/* Metallic Lever Handles (both sides) */}
          <mesh position={[handleOffsetX - leafOffsetX, -0.05, 0.036]}>
            <boxGeometry args={[0.11, 0.022, 0.025]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[handleOffsetX - leafOffsetX, -0.05, -0.036]}>
            <boxGeometry args={[0.11, 0.022, 0.025]} />
            <meshStandardMaterial color="#d4d4d8" metalness={0.88} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
