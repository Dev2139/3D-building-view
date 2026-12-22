import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { WallOpening } from '../../types/property';
import { useApartmentStore } from '../../store/useApartmentStore';

interface DoorProps {
  opening: WallOpening;
  wallThickness: number;
  doorFinishColor: string;
  windowFrameColor: string;
  wireframe?: boolean;
}

export const Door: React.FC<DoorProps> = ({
  opening,
  wallThickness,
  doorFinishColor,
  windowFrameColor,
  wireframe = false,
}) => {
  const isOpen = useApartmentStore((s) => Boolean(s.openDoors[opening.id]));
  const toggleDoor = useApartmentStore((s) => s.toggleDoor);
  const [hovered, setHovered] = useState(false);

  const pivotRef = useRef<THREE.Group>(null);
  const slideRef = useRef<THREE.Group>(null);

  const isSliding = opening.type === 'sliding-door';
  const isMainDoor = opening.id.includes('door_main');
  const frameDepth = wallThickness + 0.03;
  const frameThick = 0.045;
  const leafWidth = opening.width - frameThick * 2;
  const leafHeight = opening.height - frameThick;

  useFrame((_, delta) => {
    const speed = 1 - Math.exp(-8 * Math.min(delta, 0.05));
    if (isSliding && slideRef.current) {
      const targetX = isOpen ? leafWidth * 0.46 : 0;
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
        <mesh position={[opening.width / 2, opening.height - frameThick / 2, 0]} castShadow>
          <boxGeometry args={[opening.width, frameThick, frameDepth]} />
          <meshStandardMaterial color={windowFrameColor} metalness={0.55} roughness={0.32} wireframe={wireframe} />
        </mesh>
        <mesh position={[frameThick / 2, opening.height / 2, 0]} castShadow>
          <boxGeometry args={[frameThick, opening.height, frameDepth]} />
          <meshStandardMaterial color={windowFrameColor} metalness={0.55} roughness={0.32} wireframe={wireframe} />
        </mesh>
        <mesh position={[opening.width - frameThick / 2, opening.height / 2, 0]} castShadow>
          <boxGeometry args={[frameThick, opening.height, frameDepth]} />
          <meshStandardMaterial color={windowFrameColor} metalness={0.55} roughness={0.32} wireframe={wireframe} />
        </mesh>
        {/* Floor track */}
        <mesh position={[opening.width / 2, 0.008, 0]}>
          <boxGeometry args={[opening.width, 0.016, frameDepth * 0.8]} />
          <meshStandardMaterial color="#71717a" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Fixed Glass Panel */}
        <group position={[frameThick + halfLeaf * 1.5, leafHeight / 2, -0.016]}>
          <mesh castShadow>
            <boxGeometry args={[halfLeaf, leafHeight, 0.024]} />
            <meshPhysicalMaterial
              color="#d8ecf2"
              transparent
              opacity={0.32}
              roughness={0.06}
              metalness={0.1}
              reflectivity={0.92}
              wireframe={wireframe}
            />
          </mesh>
          <mesh position={[-halfLeaf / 2, 0, 0]}>
            <boxGeometry args={[0.036, leafHeight, 0.036]} />
            <meshStandardMaterial color={windowFrameColor} metalness={0.55} roughness={0.32} />
          </mesh>
        </group>

        {/* Interactive Sliding Glass Panel */}
        <group
          ref={slideRef}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <group position={[frameThick + halfLeaf * 0.5, leafHeight / 2, 0.018]}>
            <mesh castShadow>
              <boxGeometry args={[halfLeaf, leafHeight, 0.026]} />
              <meshPhysicalMaterial
                color={hovered ? '#bfe7f5' : '#d8ecf2'}
                transparent
                opacity={hovered ? 0.48 : 0.34}
                roughness={0.06}
                metalness={0.1}
                wireframe={wireframe}
              />
            </mesh>
            <mesh position={[-halfLeaf / 2 + 0.02, 0, 0]}>
              <boxGeometry args={[0.04, leafHeight, 0.038]} />
              <meshStandardMaterial color={hovered ? '#d97706' : windowFrameColor} metalness={0.55} roughness={0.32} />
            </mesh>
            <mesh position={[halfLeaf / 2 - 0.02, 0, 0]}>
              <boxGeometry args={[0.04, leafHeight, 0.038]} />
              <meshStandardMaterial color={hovered ? '#d97706' : windowFrameColor} metalness={0.55} roughness={0.32} />
            </mesh>
            <mesh position={[halfLeaf / 2 - 0.07, -0.06, 0.032]}>
              <boxGeometry args={[0.018, 0.32, 0.026]} />
              <meshStandardMaterial color="#d4d4d8" metalness={0.88} roughness={0.18} />
            </mesh>
          </group>
        </group>
      </group>
    );
  }

  const hingeAtEnd = opening.hingeSide === 'end';
  const hingeX = hingeAtEnd ? opening.width - frameThick : frameThick;
  const leafOffsetX = hingeAtEnd ? -leafWidth / 2 : leafWidth / 2;
  const handleOffsetX = hingeAtEnd ? -leafWidth + 0.095 : leafWidth - 0.095;
  const leafColor = isMainDoor ? '#63442e' : doorFinishColor;
  const frameColor = isMainDoor ? '#462f1f' : doorFinishColor;

  return (
    <group position={[opening.offset, opening.sillHeight, 0]}>
      {/* Door Architrave / Frame */}
      <mesh position={[opening.width / 2, opening.height - frameThick / 2, 0]} castShadow>
        <boxGeometry args={[opening.width + 0.02, frameThick, frameDepth]} />
        <meshStandardMaterial color={frameColor} roughness={0.52} wireframe={wireframe} />
      </mesh>
      <mesh position={[frameThick / 2, opening.height / 2, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color={frameColor} roughness={0.52} wireframe={wireframe} />
      </mesh>
      <mesh position={[opening.width - frameThick / 2, opening.height / 2, 0]} castShadow>
        <boxGeometry args={[frameThick, opening.height, frameDepth]} />
        <meshStandardMaterial color={frameColor} roughness={0.52} wireframe={wireframe} />
      </mesh>

      {/* Hinged Leaf (rotates inward based on swingDirection) */}
      <group ref={pivotRef} position={[hingeX, 0, 0]}>
        <group
          position={[leafOffsetX, leafHeight / 2, 0]}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[leafWidth, leafHeight, 0.044]} />
            <meshStandardMaterial
              color={hovered ? '#d4b38c' : leafColor}
              roughness={0.44}
              metalness={0.06}
              wireframe={wireframe}
            />
          </mesh>

          {/* Architectural Panel Molding */}
          <mesh position={[0, 0.05, 0.024]}>
            <boxGeometry args={[leafWidth * 0.72, leafHeight * 0.76, 0.006]} />
            <meshStandardMaterial color={frameColor} roughness={0.58} wireframe={wireframe} />
          </mesh>
          <mesh position={[0, 0.05, -0.024]}>
            <boxGeometry args={[leafWidth * 0.72, leafHeight * 0.76, 0.006]} />
            <meshStandardMaterial color={frameColor} roughness={0.58} wireframe={wireframe} />
          </mesh>

          {/* Architectural Barrel Hinges */}
          {[0.32, leafHeight * 0.5, leafHeight - 0.3].map((hy, idx) => (
            <mesh
              key={`hinge-${idx}`}
              position={[hingeAtEnd ? leafWidth / 2 - 0.004 : -leafWidth / 2 + 0.004, hy - leafHeight / 2, 0.022]}
            >
              <cylinderGeometry args={[0.009, 0.009, 0.075, 10]} />
              <meshStandardMaterial color="#b4b4bb" metalness={0.9} roughness={0.22} />
            </mesh>
          ))}

          {/* Lever Handles + Rose Plate + Deadbolt Lock */}
          {[-0.036, 0.036].map((zOff, idx) => (
            <group key={idx} position={[handleOffsetX - leafOffsetX, -0.06, zOff]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.026, 0.026, 0.01, 14]} />
                <meshStandardMaterial color="#d4d4d8" metalness={0.9} roughness={0.18} />
              </mesh>
              <mesh position={[hingeAtEnd ? 0.04 : -0.04, 0, zOff > 0 ? 0.012 : -0.012]}>
                <boxGeometry args={[0.11, 0.02, 0.018]} />
                <meshStandardMaterial color="#e4e4e7" metalness={0.92} roughness={0.16} />
              </mesh>
              <mesh position={[0, -0.06, zOff > 0 ? 0.004 : -0.004]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.016, 0.016, 0.012, 12]} />
                <meshStandardMaterial color="#a1a1aa" metalness={0.88} roughness={0.22} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
};
