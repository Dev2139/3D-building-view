import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { FloorMaterialId, PropertyConfig, RoomConfig } from '../../types/property';
import { FLOOR_MATERIALS, GRAPHICS_PRESETS } from '../../data/materials';
import { useApartmentStore } from '../../store/useApartmentStore';
import { createFloorShape } from '../../utils/geometry';
import { getFloorBumpTexture, getFloorTexture } from '../../utils/textures';

interface RoomFloorMeshProps {
  room: RoomConfig;
  materialType: FloorMaterialId;
  anisotropy: number;
  wireframe?: boolean;
}

const RoomFloorMesh: React.FC<RoomFloorMeshProps> = ({
  room,
  materialType,
  anisotropy,
  wireframe = false,
}) => {
  const selectedRoomId = useApartmentStore((s) => s.selectedRoomId);
  const hoveredRoomId = useApartmentStore((s) => s.hoveredRoomId);
  const selectRoom = useApartmentStore((s) => s.selectRoom);
  const selectObject = useApartmentStore((s) => s.selectObject);
  const setHoveredRoom = useApartmentStore((s) => s.setHoveredRoom);
  const viewMode = useApartmentStore((s) => s.viewMode);
  const addMeasurementPoint = useApartmentStore((s) => s.addMeasurementPoint);

  const isSelected = selectedRoomId === room.id;
  const isHovered = hoveredRoomId === room.id;

  const geometry = useMemo(() => {
    const shape = createFloorShape(room.polygon);
    const geo = new THREE.ShapeGeometry(shape);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, pos.getX(i) * 0.5, pos.getY(i) * 0.5);
    }
    return geo;
  }, [room.polygon]);

  const outlineGeometry = useMemo(() => {
    const pts = room.polygon.map(([x, z]) => new THREE.Vector3(x, 0.018, z));
    if (pts.length > 0) pts.push(pts[0].clone());
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [room.polygon]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      outlineGeometry.dispose();
    };
  }, [geometry, outlineGeometry]);

  const texture = useMemo(() => getFloorTexture(materialType, anisotropy), [materialType, anisotropy]);
  const bumpMap = useMemo(() => getFloorBumpTexture(materialType), [materialType]);
  const matSpec = FLOOR_MATERIALS.find((m) => m.id === materialType) ?? FLOOR_MATERIALS[0];

  return (
    <group>
      <mesh
        geometry={geometry}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.005, 0]}
        receiveShadow
        onClick={(e) => {
          e.stopPropagation();
          if (viewMode === 'measurement') {
            addMeasurementPoint([e.point.x, 0.02, e.point.z]);
            return;
          }
          if (viewMode === 'walkthrough' || viewMode === 'cinematic') return;
          selectObject(null);
          selectRoom(isSelected ? null : room.id);
        }}
        onPointerOver={(e) => {
          if (viewMode === 'walkthrough' || viewMode === 'cinematic') return;
          e.stopPropagation();
          setHoveredRoom(room.id);
          document.body.style.cursor = viewMode === 'measurement' ? 'crosshair' : 'pointer';
        }}
        onPointerOut={() => {
          if (hoveredRoomId === room.id) setHoveredRoom(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <meshStandardMaterial
          map={texture}
          bumpMap={bumpMap}
          bumpScale={0.006}
          roughness={matSpec.roughness}
          metalness={matSpec.metalness}
          wireframe={wireframe}
          emissive={isSelected ? '#d97706' : isHovered ? '#78716c' : '#000000'}
          emissiveIntensity={isSelected ? 0.14 : isHovered ? 0.07 : 0}
        />
      </mesh>

      {(isSelected || isHovered) && (
        <lineLoop geometry={outlineGeometry}>
          <lineBasicMaterial color={isSelected ? '#d97706' : '#57534e'} />
        </lineLoop>
      )}
    </group>
  );
};

interface FloorProps {
  property: PropertyConfig;
  wireframe?: boolean;
}

export const Floor: React.FC<FloorProps> = ({ property, wireframe = false }) => {
  const customization = useApartmentStore(
    (s) => s.customizationsByProperty[property.id] ?? property.defaultCustomization
  );
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const showWalls = useApartmentStore((s) => s.showWalls);
  const cutawayMode = useApartmentStore((s) => s.cutawayMode);

  const anisotropy = GRAPHICS_PRESETS[graphicsPreset].anisotropy;

  const slabGeometry = useMemo(() => {
    const shape = createFloorShape(property.boundary);
    return new THREE.ExtrudeGeometry(shape, {
      depth: property.slabThickness,
      bevelEnabled: false,
    });
  }, [property.boundary, property.slabThickness]);

  const planterGeometries = useMemo(() => {
    return property.planters.map((p) => {
      const shape = createFloorShape(p.polygon);
      return {
        id: p.id,
        soil: new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false }),
      };
    });
  }, [property.planters]);

  useEffect(() => {
    return () => {
      slabGeometry.dispose();
      planterGeometries.forEach((p) => p.soil.dispose());
    };
  }, [slabGeometry, planterGeometries]);

  const showColumns = showWalls && cutawayMode !== 'furniture-only';

  return (
    <group>
      {/* Concrete Floor Slab */}
      <mesh
        geometry={slabGeometry}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -property.slabThickness, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#d4cfc7" roughness={0.85} wireframe={wireframe} />
      </mesh>

      {/* Exterior Planters */}
      {planterGeometries.map((p) => (
        <mesh
          key={p.id}
          geometry={p.soil}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.04, 0]}
          receiveShadow
        >
          <meshStandardMaterial color="#678652" roughness={0.92} wireframe={wireframe} />
        </mesh>
      ))}

      {/* Structural Columns */}
      {showColumns &&
        property.columns.map((col) => {
          const h =
            cutawayMode === 'half-height'
              ? 1.32
              : col.height ?? property.wallHeight;
          return (
            <mesh
              key={col.id}
              position={[col.position[0], h / 2, col.position[1]]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[col.width, h, col.depth]} />
              <meshStandardMaterial color={customization.wallColor} roughness={0.84} wireframe={wireframe} />
            </mesh>
          );
        })}

      {/* Individual Room Floor Polygons */}
      {property.rooms.map((room) => {
        const roomOverride = customization.roomFloorMaterials[room.id];
        let mat: FloorMaterialId = roomOverride ?? room.floorMaterial;
        if (!roomOverride) {
          if (
            room.category === 'living' ||
            room.category === 'dining' ||
            room.category === 'kitchen' ||
            room.id === 'passage' ||
            room.id === 'vestibule'
          ) {
            mat = customization.globalLivingFloor;
          } else if (
            room.category === 'bedroom1' ||
            room.category === 'bedroom2' ||
            room.category === 'bedroom3'
          ) {
            mat = customization.globalBedroomFloor;
          } else if (room.category === 'bathrooms') {
            mat = customization.bathroomTileFloor;
          }
        }
        return (
          <RoomFloorMesh
            key={room.id}
            room={room}
            materialType={mat}
            anisotropy={anisotropy}
            wireframe={wireframe}
          />
        );
      })}
    </group>
  );
};
