import React, { useMemo } from 'react';
import * as THREE from 'three';
import { FLOOR_PLAN, FloorMaterialType, RoomConfig } from '../../data/floorPlan';
import { FLOOR_STYLE_OPTIONS, useApartmentStore } from '../../store/useApartmentStore';
import { createFloorShape } from '../../utils/geometry';
import { getFloorTexture } from '../../utils/textures';

interface RoomFloorMeshProps {
  room: RoomConfig;
  materialType: FloorMaterialType;
}

const RoomFloorMesh: React.FC<RoomFloorMeshProps> = ({ room, materialType }) => {
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const hoveredRoomId = useApartmentStore((s) => s.hoveredRoomId);
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const setHoveredRoom = useApartmentStore((s) => s.setHoveredRoom);
  const viewMode = useApartmentStore((s) => s.viewMode);

  const isSelected = selectedRoomId === room.id;
  const isHovered = hoveredRoomId === room.id;

  const geometry = useMemo(() => {
    const shape = createFloorShape(room.polygon);
    const geo = new THREE.ShapeGeometry(shape);
    // Remap UVs to world meters for uniform tiling scale
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, pos.getX(i) * 0.5, pos.getY(i) * 0.5);
    }
    return geo;
  }, [room.polygon]);

  const outlinePoints = useMemo(() => {
    const pts = room.polygon.map(([x, z]) => new THREE.Vector3(x, 0.018, z));
    if (pts.length > 0) pts.push(pts[0].clone());
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [room.polygon]);

  const texture = useMemo(() => getFloorTexture(materialType), [materialType]);

  const roughness =
    materialType === 'marble-beige'
      ? 0.28
      : materialType === 'ceramic-blue'
      ? 0.25
      : materialType === 'deck-teak'
      ? 0.72
      : 0.52;

  return (
    <group>
      <mesh
        geometry={geometry}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.005, 0]}
        receiveShadow
        onClick={(e) => {
          if (viewMode === 'walkthrough') return;
          e.stopPropagation();
          selectRoom(isSelected ? null : room.id);
        }}
        onPointerOver={(e) => {
          if (viewMode === 'walkthrough') return;
          e.stopPropagation();
          setHoveredRoom(room.id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          if (hoveredRoomId === room.id) setHoveredRoom(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <meshStandardMaterial
          map={texture}
          roughness={roughness}
          metalness={materialType === 'marble-beige' ? 0.08 : 0.02}
          emissive={isSelected ? '#d97706' : isHovered ? '#78716c' : '#000000'}
          emissiveIntensity={isSelected ? 0.14 : isHovered ? 0.07 : 0}
        />
      </mesh>

      {/* Highlight border on hover / selection */}
      {(isSelected || isHovered) && (
        <lineLoop geometry={outlinePoints}>
          <lineBasicMaterial color={isSelected ? '#d97706' : '#57534e'} />
        </lineLoop>
      )}
    </group>
  );
};

export const Floor: React.FC = () => {
  const floorStyleId = useApartmentStore((s) => s.floorStyleId);
  const styleOption =
    FLOOR_STYLE_OPTIONS.find((f) => f.id === floorStyleId) ?? FLOOR_STYLE_OPTIONS[0];

  // Structural concrete slab underneath the entire irregular footprint
  const slabGeometry = useMemo(() => {
    const shape = createFloorShape(FLOOR_PLAN.boundary);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: FLOOR_PLAN.slabThickness,
      bevelEnabled: false,
    });
    return geo;
  }, []);

  // Exterior green planter boxes visible in the reference plan
  const planterGeometries = useMemo(() => {
    return FLOOR_PLAN.planters.map((p) => {
      const shape = createFloorShape(p.polygon);
      return {
        id: p.id,
        soil: new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false }),
        curb: new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: false }),
      };
    });
  }, []);

  return (
    <group>
      {/* Concrete Floor Slab */}
      <mesh
        geometry={slabGeometry}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -FLOOR_PLAN.slabThickness, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#d4cfc7" roughness={0.85} />
      </mesh>

      {/* Exterior Architectural Planter Ledges (matching green strips in reference) */}
      {planterGeometries.map((p) => (
        <group key={p.id}>
          <mesh
            geometry={p.soil}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.05, 0]}
            receiveShadow
          >
            <meshStandardMaterial color="#6e8c58" roughness={0.92} />
          </mesh>
        </group>
      ))}

      {/* Individual Room Floor Polygons */}
      {FLOOR_PLAN.rooms.map((room) => {
        let mat = room.floorMaterial;
        if (room.category === 'living' || room.category === 'dining' || room.category === 'kitchen' || room.id === 'passage') {
          mat = styleOption.livingFloor;
        } else if (room.category === 'bedroom1' || room.category === 'bedroom2') {
          mat = styleOption.bedroomFloor;
        }
        return <RoomFloorMesh key={room.id} room={room} materialType={mat} />;
      })}
    </group>
  );
};
