import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { TransformControls } from '@react-three/drei';
import {
  FurnitureConfig,
  FurnitureModification,
  GraphicsPresetId,
  PropertyConfig,
  PropertyCustomization,
} from '../../types/property';
import { useApartmentStore } from '../../store/useApartmentStore';
import {
  BedsideTable,
  DoubleBed,
  DressingTable,
  SplitAC,
  TVUnit,
  Wardrobe,
} from './BedroomFurniture';
import {
  AreaRug,
  CeilingFan,
  CoffeeTablePair,
  ConsoleTable,
  Curtains,
  ElectricalPanel,
  FloorLamp,
  LShapedSofa,
  PottedPlant,
  ThreeSeaterSofa,
  TwoSeaterSofa,
  WallArt,
} from './LivingFurniture';
import {
  DiningSet,
  KitchenCounter,
  KitchenIsland,
  PendantLight,
  PujaConsole,
  Refrigerator,
  SixSeaterDining,
  StoreShelving,
  WashingMachine,
} from './KitchenDiningFurniture';
import {
  AccentChair,
  BalconyChair,
  BalconyTable,
  Bathtub,
  EntranceMat,
  ExhaustFan,
  ShoeCabinet,
  ShowerEnclosure,
  ToiletBowl,
  WashbasinVanity,
} from './BathroomBalconyFurniture';
import {
  GardenTree,
  LuxuryCar,
  SteppingStonePath,
  VillaStaircase,
  WaterBody,
} from '../landscape/VillaSiteElements';

interface SelectableFurnitureProps {
  config: FurnitureConfig;
  mod?: FurnitureModification;
  custom: PropertyCustomization;
  graphicsPreset: GraphicsPresetId;
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  wireframe: boolean;
}

const DEFAULT_ACTIVE_ON = new Set([
  'ceiling-fan',
  'split-ac',
  'tv-unit',
  'floor-lamp',
  'bedside-table',
]);

const SelectableFurnitureItem: React.FC<SelectableFurnitureProps> = ({
  config,
  mod,
  custom,
  graphicsPreset,
  bounds,
  wireframe,
}) => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const selectedObjectId = useApartmentStore((s) => s.selectedObjectId);
  const transformMode = useApartmentStore((s) => s.transformMode);
  const gridSnap = useApartmentStore((s) => s.gridSnap);
  const interactiveState = useApartmentStore((s) => s.interactiveStates[config.id]);
  const selectObject = useApartmentStore((s) => s.selectObject);
  const toggleInteractiveState = useApartmentStore((s) => s.toggleInteractiveState);
  const modifyFurniture = useApartmentStore((s) => s.modifyFurniture);

  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  if (mod?.hidden) return null;

  const isSelected = selectedObjectId === config.id;
  const defaultActive = DEFAULT_ACTIVE_ON.has(config.type);
  const isActive = interactiveState ?? defaultActive;

  const mergedConfig: FurnitureConfig = {
    ...config,
    position: mod?.position ?? config.position,
    rotationY: mod?.rotationY ?? config.rotationY,
    scale: mod?.scale ?? config.scale,
    color: mod?.color ?? config.color,
    materialId: mod?.materialId ?? config.materialId,
  };

  const canSelect =
    viewMode !== 'walkthrough' &&
    viewMode !== 'cinematic' &&
    viewMode !== 'measurement';

  const canInteractInWalkthrough =
    Boolean(config.interactive) ||
    config.type === 'wardrobe' ||
    config.type === 'kitchen-counter' ||
    config.type === 'refrigerator' ||
    config.type === 'curtains' ||
    config.type === 'ceiling-fan' ||
    config.type === 'tv-unit' ||
    config.type === 'split-ac' ||
    config.type === 'floor-lamp';

  const renderMesh = () => {
    switch (mergedConfig.type) {
      case 'double-bed':
        return (
          <DoubleBed
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'bedside-table':
        return (
          <BedsideTable
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'wardrobe':
        return (
          <Wardrobe
            config={mergedConfig}
            custom={custom}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'tv-unit':
        return (
          <TVUnit
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'dressing-table':
        return (
          <DressingTable
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'split-ac':
        return (
          <SplitAC
            config={mergedConfig}
            custom={custom}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'l-sofa':
        return (
          <LShapedSofa
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'two-seater-sofa':
        return (
          <TwoSeaterSofa
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'three-seater-sofa':
        return (
          <ThreeSeaterSofa
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'console-table':
        return <ConsoleTable config={mergedConfig} custom={custom} wireframe={wireframe} />;
      case 'coffee-table-pair':
        return (
          <CoffeeTablePair
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'area-rug':
        return <AreaRug config={mergedConfig} custom={custom} wireframe={wireframe} />;
      case 'floor-lamp':
        return <FloorLamp isActive={isActive} wireframe={wireframe} />;
      case 'curtains':
        return (
          <Curtains
            config={mergedConfig}
            custom={custom}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'potted-plant':
        return (
          <PottedPlant
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'ceiling-fan':
        return (
          <CeilingFan
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'wall-art':
        return (
          <WallArt
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'electrical-panel':
        return <ElectricalPanel config={mergedConfig} custom={custom} />;
      case 'dining-set':
        return (
          <DiningSet
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'six-seater-dining':
        return (
          <SixSeaterDining
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'pendant-light':
        return <PendantLight graphicsPreset={graphicsPreset} wireframe={wireframe} />;
      case 'kitchen-counter':
        return (
          <KitchenCounter
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'kitchen-island':
        return (
          <KitchenIsland
            config={mergedConfig}
            custom={custom}
            graphicsPreset={graphicsPreset}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'refrigerator':
        return (
          <Refrigerator
            config={mergedConfig}
            custom={custom}
            isActive={isActive}
            wireframe={wireframe}
          />
        );
      case 'washing-machine':
        return <WashingMachine wireframe={wireframe} />;
      case 'store-shelving':
        return <StoreShelving wireframe={wireframe} />;
      case 'puja-console':
        return <PujaConsole graphicsPreset={graphicsPreset} wireframe={wireframe} />;
      case 'toilet-bowl':
        return <ToiletBowl wireframe={wireframe} />;
      case 'washbasin-vanity':
        return <WashbasinVanity wireframe={wireframe} />;
      case 'shower-enclosure':
        return <ShowerEnclosure wireframe={wireframe} />;
      case 'bathtub':
        return <Bathtub config={mergedConfig} wireframe={wireframe} />;
      case 'exhaust-fan':
        return <ExhaustFan wireframe={wireframe} />;
      case 'balcony-chair':
        return (
          <BalconyChair
            config={mergedConfig}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'accent-chair':
        return (
          <AccentChair
            config={mergedConfig}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'balcony-table':
        return (
          <BalconyTable
            config={mergedConfig}
            graphicsPreset={graphicsPreset}
            wireframe={wireframe}
          />
        );
      case 'shoe-cabinet':
        return <ShoeCabinet config={mergedConfig} wireframe={wireframe} />;
      case 'entrance-mat':
        return <EntranceMat config={mergedConfig} wireframe={wireframe} />;
      case 'water-body':
        return <WaterBody config={mergedConfig} isActive={isActive} wireframe={wireframe} />;
      case 'luxury-car':
        return <LuxuryCar config={mergedConfig} wireframe={wireframe} />;
      case 'staircase':
        return <VillaStaircase config={mergedConfig} wireframe={wireframe} />;
      case 'garden-tree':
        return <GardenTree config={mergedConfig} wireframe={wireframe} />;
      case 'stepping-stone-path':
        return <SteppingStonePath config={mergedConfig} wireframe={wireframe} />;
      default:
        return null;
    }
  };

  const commitTransform = () => {
    const obj = groupRef.current;
    if (!obj) return;
    const clampedX = THREE.MathUtils.clamp(obj.position.x, bounds.minX, bounds.maxX);
    const clampedZ = THREE.MathUtils.clamp(obj.position.z, bounds.minZ, bounds.maxZ);
    obj.position.set(clampedX, mergedConfig.position[1], clampedZ);

    modifyFurniture(config.id, {
      position: [clampedX, mergedConfig.position[1], clampedZ],
      rotationY: obj.rotation.y,
      scale: [obj.scale.x, obj.scale.y, obj.scale.z],
    });
  };

  const content = (
    <group
      ref={groupRef}
      position={mergedConfig.position}
      rotation={[0, mergedConfig.rotationY, 0]}
      scale={mergedConfig.scale ?? [1, 1, 1]}
      onClick={(e) => {
        e.stopPropagation();
        if (viewMode === 'walkthrough') {
          if (canInteractInWalkthrough) {
            toggleInteractiveState(config.id, defaultActive);
          }
          return;
        }
        if (!canSelect) return;
        selectObject(isSelected ? null : config.id);
      }}
      onPointerOver={(e) => {
        if (!canSelect && !(viewMode === 'walkthrough' && canInteractInWalkthrough)) return;
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {renderMesh()}

      {/* Selection / Hover Ring Highlight */}
      {(isSelected || hovered) && canSelect && (
        <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.48, 0.56, 32]} />
          <meshBasicMaterial
            color={isSelected ? '#d97706' : '#78716c'}
            transparent
            opacity={isSelected ? 0.85 : 0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );

  if (isSelected && canSelect && groupRef.current) {
    return (
      <>
        {content}
        <TransformControls
          object={groupRef.current}
          mode={transformMode}
          size={0.62}
          showY={transformMode !== 'translate'}
          showX={transformMode !== 'rotate'}
          showZ={transformMode !== 'rotate'}
          translationSnap={gridSnap ? 0.1 : null}
          rotationSnap={gridSnap ? Math.PI / 12 : null}
          scaleSnap={gridSnap ? 0.05 : null}
          onMouseUp={commitTransform}
        />
      </>
    );
  }

  return content;
};

export const FurnitureManager: React.FC<{ property: PropertyConfig; wireframe: boolean }> = ({
  property,
  wireframe,
}) => {
  const custom = useApartmentStore(
    (s) => s.customizationsByProperty[property.id] ?? property.defaultCustomization
  );
  const graphicsPreset = useApartmentStore((s) => s.graphicsPreset);
  const mods = useApartmentStore((s) => s.furnitureModsByProperty[property.id] ?? {});
  const added = useApartmentStore((s) => s.addedFurnitureByProperty[property.id] ?? []);

  const allItems = [...property.furniture, ...added];

  const xs = property.boundary.map((p) => p[0]);
  const zs = property.boundary.map((p) => p[1]);
  const bounds = {
    minX: Math.min(...xs) + 0.35,
    maxX: Math.max(...xs) - 0.35,
    minZ: Math.min(...zs) + 0.35,
    maxZ: Math.max(...zs) - 0.35,
  };

  return (
    <group name="furniture-group">
      {allItems.map((item) => (
        <SelectableFurnitureItem
          key={item.id}
          config={item}
          mod={mods[item.id]}
          custom={custom}
          graphicsPreset={graphicsPreset}
          bounds={bounds}
          wireframe={wireframe}
        />
      ))}
    </group>
  );
};
