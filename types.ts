
export interface CountryInfo {
  name: string;
  capital: string;
  funFacts: string[];
  food: string;
  animal: string;
  greeting: string;
  emoji: string;
}

export interface PlaceInfo {
  name: string;
  location: string;
  story: string;
  funFacts: string[];
  builtBy: string;
  age: string;
  emoji: string;
  generatedImageUrl?: string;
}

export interface HistoricalPlace {
  id: string;
  name: string;
  country: string;
  coordinates: [number, number]; // [lon, lat]
  thumbnailUrl: string;
}

export interface GeoData {
  type: string;
  features: any[];
}

export interface GlobeState {
  rotation: [number, number, number];
  scale: number;
}
