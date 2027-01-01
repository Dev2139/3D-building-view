import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { FloorMaterialId, GraphicsPresetId, PropertyConfig, RoomConfig } from '../../types/property';
import { FLOOR_MATERIALS, GRAPHICS_PRESETS } from '../../data/materials';
import { useApartmentStore } from '../../store/useApartmentStore';
import { useFloorPbrMaps } from '../../hooks/usePbrMaps';
import { createFloorShape } from '../../utils/geometry';
import { getFloorBumpTexture, getFloorTexture } from '../../utils/textures';

interface RoomFloorMeshProps {
  room: RoomConfig;
  materialType: FloorMaterialId;
  anisotropy: number;
  graphicsPreset: GraphicsPresetId;
  wireframe?: boolean;
}

const RoomFloorMesh: React.FC<RoomFloorMeshProps> = ({
  room,
  materialType,
  anisotropy,
  graphicsPreset,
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
  const pbrMaps = useFloorPbrMaps(materialType, graphicsPreset);
  const matSpec = FLOOR_MATERIALS.find((m) => m.id === materialType) ?? FLOOR_MATERIALS[0];
  const hasRealNormal = Boolean(pbrMaps.normalMap);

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
          color={room.id === 'lawn' ? '#4f7a42' : matSpec.tint}
          map={room.id === 'lawn' ? null : (pbrMaps.map ?? texture)}
          normalMap={room.id === 'lawn' ? null : pbrMaps.normalMap}
          normalScale={new THREE.Vector2(0.65, 0.65)}
          bumpMap={room.id === 'lawn' || hasRealNormal ? null : bumpMap}
          bumpScale={room.id === 'lawn' || hasRealNormal ? 0 : 0.008}
          roughnessMap={room.id === 'lawn' ? null : pbrMaps.roughnessMap}
          roughness={
            room.id === 'lawn'
              ? 0.96
              : pbrMaps.roughnessMap
              ? Math.max(0.18, matSpec.roughness * 0.9)
              : matSpec.roughness
          }
          metalness={room.id === 'lawn' ? 0 : matSpec.metalness}
          envMapIntensity={room.id === 'lawn' ? 0.28 : matSpec.roughness < 0.3 ? 1.25 : 0.6}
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
      const xs = p.polygon.map((pt) => pt[0]);
      const zs = p.polygon.map((pt) => pt[1]);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minZ = Math.min(...zs);
      const maxZ = Math.max(...zs);
      const spanX = maxX - minX;
      const spanZ = maxZ - minZ;

      const shrubs: { x: number; z: number; r: number; h: number; shade: string }[] = [];
      const alongX = spanX >= spanZ;
      const count = Math.max(2, Math.min(8, Math.floor((alongX ? spanX : spanZ) / 0.85)));
      const shades = ['#3f6234', '#4d7340', '#5a8248', '#38582e'];
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const sx = alongX ? minX + spanX * t : (minX + maxX) / 2;
        const sz = alongX ? (minZ + maxZ) / 2 : minZ + spanZ * t;
        const r = 0.16 + ((i * 7) % 5) * 0.025;
        const h = 0.18 + ((i * 11) % 4) * 0.06;
        shrubs.push({ x: sx, z: sz, r, h, shade: shades[i % shades.length] });
      }

      return {
        id: p.id,
        soil: new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: false }),
        curb: new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.025, bevelSegments: 1 }),
        shrubs,
      };
    });
  }, [property.planters]);

  useEffect(() => {
    return () => {
      slabGeometry.dispose();
      planterGeometries.forEach((p) => {
        p.soil.dispose();
        p.curb.dispose();
      });
    };
  }, [slabGeometry, planterGeometries]);

  const transitionStrips = useMemo(() => {
    const strips: { id: string; x: number; z: number; angle: number; width: number }[] = [];
    for (const wall of property.walls) {
      const dx = wall.end[0] - wall.start[0];
      const dz = wall.end[1] - wall.start[1];
      const len = Math.hypot(dx, dz) || 1;
      const ux = dx / len;
      const uz = dz / len;
      const angle = Math.atan2(dz, dx);
      for (const op of wall.openings) {
        if (op.type === 'door' || op.type === 'sliding-door') {
          const dist = op.offset + op.width / 2;
          strips.push({
            id: `${wall.id}-${op.id}-strip`,
            x: wall.start[0] + ux * dist,
            z: wall.start[1] + uz * dist,
            angle,
            width: op.width - 0.06,
          });
        }
      }
    }
    return strips;
  }, [property.walls]);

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
        <meshStandardMaterial color="#9e988e" roughness={0.88} wireframe={wireframe} />
      </mesh>

      {/* Exterior Landscaped Planters with Stone Border & Foliage Shrubs */}
      {planterGeometries.map((p) => (
        <group key={p.id}>
          <mesh
            geometry={p.curb}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.09, 0]}
            receiveShadow
            castShadow
          >
            <meshStandardMaterial color="#8f897f" roughness={0.85} wireframe={wireframe} />
          </mesh>
          <mesh
            geometry={p.soil}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.04, 0]}
            receiveShadow
          >
            <meshStandardMaterial color="#4a3b2c" roughness={0.96} wireframe={wireframe} />
          </mesh>
          {p.shrubs.map((s, idx) => (
            <mesh
              key={idx}
              position={[s.x, 0.06 + s.h * 0.45, s.z]}
              scale={[1.0, s.h / s.r, 1.0]}
              castShadow
              receiveShadow
            >
              <dodecahedronGeometry args={[s.r, 1]} />
              <meshStandardMaterial color={s.shade} roughness={0.78} wireframe={wireframe} />
            </mesh>
          ))}
        </group>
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

      {/* Floor Transition Strips at Door Thresholds */}
      {transitionStrips.map((s) => (
        <mesh
          key={s.id}
          position={[s.x, 0.008, s.z]}
          rotation={[0, -s.angle, 0]}
          receiveShadow
        >
          <boxGeometry args={[s.width, 0.005, 0.045]} />
          <meshStandardMaterial color="#9c7e4c" metalness={0.82} roughness={0.26} wireframe={wireframe} />
        </mesh>
      ))}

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
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      })}
    </group>
  );
};
