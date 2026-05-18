"use client";

import { useEffect, useState } from "react";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";

export interface USStateFeature extends Feature<Geometry> {
  id?: string | number;
}

let cached: USStateFeature[] | null = null;
let inflight: Promise<USStateFeature[]> | null = null;

async function loadStates(): Promise<USStateFeature[]> {
  if (cached) return cached;
  if (inflight) return inflight;
  inflight = fetch("/us-states-10m.json")
    .then((r) => r.json())
    .then((topo) => {
      const fc = feature(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        topo as any,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (topo as any).objects.states,
      ) as unknown as FeatureCollection;
      cached = fc.features as USStateFeature[];
      return cached;
    });
  return inflight;
}

export function useUSStates(): USStateFeature[] {
  const [features, setFeatures] = useState<USStateFeature[]>(cached ?? []);
  useEffect(() => {
    if (cached) {
      setFeatures(cached);
      return;
    }
    loadStates().then(setFeatures);
  }, []);
  return features;
}
