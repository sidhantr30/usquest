import type { Region } from "./types";

export const V1_STATES = [
  "wa",
  "or",
  "ca",
  "nv",
  "id",
  "ut",
  "az",
  "nm",
  "co",
  "wy",
] as const;

export type V1StateId = (typeof V1_STATES)[number];

export const ALL_STATE_IDS = [
  "al", "ak", "az", "ar", "ca", "co", "ct", "de", "fl", "ga",
  "hi", "id", "il", "in", "ia", "ks", "ky", "la", "me", "md",
  "ma", "mi", "mn", "ms", "mo", "mt", "ne", "nv", "nh", "nj",
  "nm", "ny", "nc", "nd", "oh", "ok", "or", "pa", "ri", "sc",
  "sd", "tn", "tx", "ut", "vt", "va", "wa", "wv", "wi", "wy",
] as const;

export type StateId = (typeof ALL_STATE_IDS)[number];

// FIPS numeric ID -> our state ID (from us-atlas TopoJSON)
export const NUMERIC_TO_ID: Record<string, StateId> = {
  "01": "al", "02": "ak", "04": "az", "05": "ar", "06": "ca",
  "08": "co", "09": "ct", "10": "de", "12": "fl", "13": "ga",
  "15": "hi", "16": "id", "17": "il", "18": "in", "19": "ia",
  "20": "ks", "21": "ky", "22": "la", "23": "me", "24": "md",
  "25": "ma", "26": "mi", "27": "mn", "28": "ms", "29": "mo",
  "30": "mt", "31": "ne", "32": "nv", "33": "nh", "34": "nj",
  "35": "nm", "36": "ny", "37": "nc", "38": "nd", "39": "oh",
  "40": "ok", "41": "or", "42": "pa", "44": "ri", "45": "sc",
  "46": "sd", "47": "tn", "48": "tx", "49": "ut", "50": "vt",
  "51": "va", "53": "wa", "54": "wv", "55": "wi", "56": "wy",
};

export const STATE_NAMES: Record<StateId, string> = {
  al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California",
  co: "Colorado", ct: "Connecticut", de: "Delaware", fl: "Florida", ga: "Georgia",
  hi: "Hawaii", id: "Idaho", il: "Illinois", in: "Indiana", ia: "Iowa",
  ks: "Kansas", ky: "Kentucky", la: "Louisiana", me: "Maine", md: "Maryland",
  ma: "Massachusetts", mi: "Michigan", mn: "Minnesota", ms: "Mississippi", mo: "Missouri",
  mt: "Montana", ne: "Nebraska", nv: "Nevada", nh: "New Hampshire", nj: "New Jersey",
  nm: "New Mexico", ny: "New York", nc: "North Carolina", nd: "North Dakota", oh: "Ohio",
  ok: "Oklahoma", or: "Oregon", pa: "Pennsylvania", ri: "Rhode Island", sc: "South Carolina",
  sd: "South Dakota", tn: "Tennessee", tx: "Texas", ut: "Utah", vt: "Vermont",
  va: "Virginia", wa: "Washington", wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming",
};

export const REGIONS: Record<Region, StateId[]> = {
  Northeast: ["ct", "me", "ma", "nh", "nj", "ny", "pa", "ri", "vt"],
  South: ["al", "ar", "de", "fl", "ga", "ky", "la", "md", "ms", "nc", "ok", "sc", "tn", "tx", "va", "wv"],
  Midwest: ["il", "in", "ia", "ks", "mi", "mn", "mo", "ne", "nd", "oh", "sd", "wi"],
  West: ["ak", "az", "ca", "co", "hi", "id", "mt", "nv", "nm", "or", "ut", "wa", "wy"],
};

export const isV1State = (id: string | undefined): id is V1StateId =>
  !!id && (V1_STATES as readonly string[]).includes(id);
