import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Html, Line } from '@react-three/drei';
import { PropertyConfig } from '../../types/property';
import { useApartmentStore } from '../../store/useApartmentStore';

function formatDist(meters: number, unit: 'm' | 'ft'): string {
  if (unit === 'm') return `≈ ${meters.toFixed(2)} m`;
  const totalInches = Math.round(meters * 39.3701);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `≈ ${feet}'${inches}"`;
}

export const MeasurementLayer: React.FC<{ property: PropertyConfig }> = ({ property }) => {
  const viewMode = useApartmentStore((s) => s.viewMode);
  const points = useApartmentStore((s) => s.measurementPoints);
  const unit = useApartmentStore((s) => s.measurementUnit);
  const showWallLengths = useApartmentStore((s) => s.showWallLengths);

  const wallDims = useMemo(() => {
    if (!showWallLengths && viewMode !== 'measurement') return [];
    return property.walls
      .filter((w) => w.kind !== 'parapet')
      .map((w) => {
        const len = Math.hypot(w.end[0] - w.start[0], w.end[1] - w.start[1]);
        return {
          id: w.id,
          len,
          mid: [(w.start[0] + w.end[0]) / 2, 3.12, (w.start[1] + w.end[1]) / 2] as [number, number, number],
        };
      })
      .filter((w) => w.len > 1.2);
  }, [property.walls, showWallLengths, viewMode]);

  const activeDistance = useMemo(() => {
    if (points.length !== 2) return null;
    const dx = points[1][0] - points[0][0];
    const dy = points[1][1] - points[0][1];
    const dz = points[1][2] - points[0][2];
    const dist = Math.hypot(dx, dy, dz);
    const mid: [number, number, number] = [
      (points[0][0] + points[1][0]) / 2,
      (points[0][1] + points[1][1]) / 2 + 0.25,
      (points[0][2] + points[1][2]) / 2,
    ];
    return { dist, mid };
  }, [points]);

  return (
    <group>
      {/* Interactive Point Markers */}
      {points.map((pt, idx) => (
        <mesh key={idx} position={pt}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#d97706" emissive="#f59e0b" emissiveIntensity={0.6} />
        </mesh>
      ))}

      {/* Line & Readout between 2 selected points */}
      {points.length === 2 && activeDistance && (
        <>
          <Line
            points={[new THREE.Vector3(...points[0]), new THREE.Vector3(...points[1])]}
            color="#d97706"
            lineWidth={3}
          />
          <Html position={activeDistance.mid} center zIndexRange={[12, 0]}>
            <div className="rounded-full border border-amber-400 bg-stone-900 px-3 py-1 text-xs font-semibold text-amber-300 shadow-lg whitespace-nowrap">
              {formatDist(activeDistance.dist, unit)}
            </div>
          </Html>
        </>
      )}

      {/* Wall Length Estimates */}
      {wallDims.map((w) => (
        <Html
          key={w.id}
          position={w.mid}
          center
          distanceFactor={viewMode === 'top' ? undefined : 14}
          zIndexRange={[6, 0]}
        >
          <div className="rounded-md bg-stone-900/80 px-1.5 py-0.5 text-[9px] font-medium text-stone-100 shadow-sm whitespace-nowrap">
            {formatDist(w.len, unit)}
          </div>
        </Html>
      ))}
    </group>
  );
};
