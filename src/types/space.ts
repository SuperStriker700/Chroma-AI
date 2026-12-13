export interface CelestialStar {
  id: string;
  name: string;
  bayerDesignation: string;
  constellation: string;
  spectralClass: string;
  apparentMagnitude: number;
  distanceLightYears: number;
  rightAscension: string;
  declination: string;
  color: string; // Hex color representing spectral temperature
  loreAndFacts: string;
  earthVisibility: string;
}

export interface Constellation {
  id: string;
  name: string;
  latinName: string;
  englishMeaning: string;
  hemisphere: 'Northern' | 'Southern' | 'Equatorial';
  brightestStar: string;
  bestMonth: string;
  areaSqDeg: number;
  description: string;
  stars: string[];
}

export interface EarthOrbitalData {
  orbitalVelocityKmS: number;
  distanceToSunKm: string;
  solarTransitTimeSec: string;
  axialTiltDegrees: string;
  eccentricity: string;
  galacticVelocityKmS: number;
  distanceFromGalacticCenterLy: string;
}

export interface VantagePoint {
  orbit: string;
  altitude: string;
  velocity: string;
  period: string;
  station: string;
  perspective: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isForbidden?: boolean;
  statusCode?: number;
  errorCode?: string;
  forbiddenMessage?: string;
  googleSearchUrl?: string;
  celestialContext?: {
    primarySubject?: string;
    category?: string;
    cosmicDistanceOrAltitude?: string;
    notableFact?: string;
  };
  suggestedQueries?: string[];
}

export interface StarIdentificationResult {
  isForbidden: boolean;
  statusCode: number;
  errorCode?: string;
  forbiddenMessage?: string;
  googleSearchUrl?: string;
  identifiedName?: string;
  alternateNames?: string[];
  constellation?: string;
  spectralClass?: string;
  apparentMagnitude?: string;
  distanceLightYears?: string;
  celestialCoordinates?: {
    rightAscension?: string;
    declination?: string;
  };
  visibilityFromEarth?: string;
  scientificSummary?: string;
  astrophysicalProperties?: string[];
}
