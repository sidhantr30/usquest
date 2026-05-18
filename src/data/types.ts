export type Region = "Northeast" | "South" | "Midwest" | "West";

export type Biome =
  | "desert"
  | "forest"
  | "plains"
  | "mountains"
  | "coastal"
  | "mixed";

export interface StateIdentity {
  capital: string;
  largestCity: string;
  otherCities: string[];
  nickname: string;
  yearAdmitted: number;
  admittedOrder: number;
  flagEmoji?: string;
  flagDescription: string;
}

export interface StateGeography {
  region: Region;
  borders: string[];
  area: string;
  population: string;
  climate: string;
  biome: Biome[];
  highestPeak: { name: string; height: string };
  rivers: string[];
  lakes?: string[];
  coastline?: string;
  landmarks: string[];
  nationalParks: string[];
  knownFor: string[];
  subregions?: { id: string; label: string; cities: string[] }[];
}

export interface FamousPerson {
  name: string;
  description: string;
  subregion?: string;
}

export interface StateHistory {
  admission: string;
  nativeNations: string[];
  bigEvents: string[];
  famousPeople: FamousPerson[];
}

export interface StateData {
  id: string;
  name: string;
  identity: StateIdentity;
  geography: StateGeography;
  history: StateHistory;
}

export type QuizCategory =
  | "location"
  | "geography"
  | "history"
  | "famous-person";

export interface QuizQuestion {
  category: QuizCategory;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  subregion?: string;
}
