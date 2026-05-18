"use client";

import { useMemo } from "react";
import * as d3 from "d3";
import { useUSStates } from "@/hooks/useUSStates";
import { NUMERIC_TO_ID, type StateId } from "@/data/config";

interface Props {
  stateId: StateId;
  size?: number;
  fill?: string;
  stroke?: string;
}

export default function StateSilhouette({
  stateId,
  size = 240,
  fill = "var(--olive)",
  stroke = "var(--olive-dark)",
}: Props) {
  const features = useUSStates();

  const pathD = useMemo(() => {
    if (features.length === 0) return null;
    const target = features.find((f) => {
      const num = String(f.id).padStart(2, "0");
      return NUMERIC_TO_ID[num] === stateId;
    });
    if (!target) return null;

    const projection = d3
      .geoIdentity()
      .reflectY(true)
      .fitExtent(
        [
          [size * 0.08, size * 0.08],
          [size * 0.92, size * 0.92],
        ],
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        target as any,
      );
    const path = d3.geoPath(projection);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return path(target as any);
  }, [features, stateId, size]);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className="mx-auto"
      aria-label="State silhouette"
    >
      {pathD && (
        <path
          d={pathD}
          fill={fill}
          stroke={stroke}
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
