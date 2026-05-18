"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as d3 from "d3";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import {
  NUMERIC_TO_ID,
  STATE_NAMES,
  V1_STATES,
  isV1State,
  type StateId,
} from "@/data/config";

interface MapFeature extends Feature<Geometry> {
  id?: string | number;
}

type Topology = {
  objects: { states: { type: string } };
  arcs: unknown[];
  transform?: unknown;
  type: "Topology";
};

const WIDTH = 975;
const HEIGHT = 610;

export default function USMap() {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [features, setFeatures] = useState<MapFeature[]>([]);
  const [hovered, setHovered] = useState<StateId | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    fetch("/us-states-10m.json")
      .then((r) => r.json())
      .then((topology: Topology) => {
        const fc = feature(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          topology as any,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (topology as any).objects.states,
        ) as unknown as FeatureCollection;
        setFeatures(fc.features as MapFeature[]);
      })
      .catch((err) => {
        console.error("Failed to load US map data", err);
      });
  }, []);

  const path = useMemo(() => {
    const projection = d3
      .geoAlbersUsa()
      .scale(1300)
      .translate([WIDTH / 2, HEIGHT / 2]);
    return d3.geoPath().projection(projection);
  }, []);

  const handleMouseEnter = (
    e: React.MouseEvent<SVGPathElement>,
    stateId: StateId | undefined,
  ) => {
    if (!stateId) return;
    setHovered(stateId);
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const svgRect = svgRef.current?.getBoundingClientRect();
    if (svgRect) {
      setTooltipPos({
        x: rect.left + rect.width / 2 - svgRect.left,
        y: rect.top - svgRect.top,
      });
    }
  };

  return (
    <div className="relative w-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-auto"
        onMouseLeave={() => {
          setHovered(null);
          setTooltipPos(null);
        }}
      >
        <g>
          {features.map((f, i) => {
            const numericId = String(f.id).padStart(2, "0");
            const stateId = NUMERIC_TO_ID[numericId];
            const active = isV1State(stateId);
            const isHovered = hovered === stateId;
            const d = path(f as never);
            if (!d) return null;

            const fill = active
              ? isHovered
                ? "var(--terracotta)"
                : "var(--olive)"
              : "var(--cream-dark)";
            const stroke = active ? "var(--olive-dark)" : "#b0a892";

            return (
              <path
                key={i}
                d={d}
                fill={fill}
                stroke={stroke}
                strokeWidth={0.7}
                style={{
                  cursor: active ? "pointer" : "not-allowed",
                  transition: "fill 120ms ease",
                }}
                onMouseEnter={(e) => handleMouseEnter(e, stateId)}
                onClick={() => {
                  if (active && stateId) {
                    router.push(`/state/${stateId}`);
                  }
                }}
                aria-label={stateId ? STATE_NAMES[stateId] : undefined}
              />
            );
          })}
        </g>
      </svg>

      {hovered && tooltipPos && (
        <div
          className="pointer-events-none absolute z-10 rounded bg-foreground px-3 py-1 text-sm font-semibold text-background shadow-lg"
          style={{
            left: tooltipPos.x,
            top: tooltipPos.y - 8,
            transform: "translate(-50%, -100%)",
            whiteSpace: "nowrap",
          }}
        >
          {STATE_NAMES[hovered]}
          {!isV1State(hovered) && (
            <span className="ml-1 text-terracotta-light">· coming soon</span>
          )}
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted">
        {V1_STATES.length} of 50 states ready · more coming soon
      </p>
    </div>
  );
}
