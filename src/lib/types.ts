// types.ts

export interface WGS84Decimal {
    system: "WGS84";
    format: "decimal";
    lat: number;
    lon: number;
}

export interface WGS84Seconds {
    system: "WGS84";
    format: "seconds";
    lat: number;
    lon: number;
    latDeg: number;
    latMin: number;
    latSec: number;
    latDir: "N" | "S";
    lonDeg: number;
    lonMin: number;
    lonSec: number;
    lonDir: "E" | "W";
}

export interface RDCoordinate {
    system: "RD";
    x: number;
    y: number;
}

export interface UTMCoordinate {
    system: "UTM";
    zone: number;
    band: string;
    easting: number;
    northing: number;
}

export type CoordinateInput = WGS84Decimal | WGS84Seconds | RDCoordinate | UTMCoordinate;

export interface CoordinateStore {
    wgs84_decimal?: WGS84Decimal;
    wgs84_seconds?: WGS84Seconds;
    rd?: RDCoordinate;
    utm?: UTMCoordinate;
    lastUpdated: keyof CoordinateStore;
    timestamp: number;
}

// API Types
export interface TransformRequest {
    sourceSystem: string;
    targetSystem: string;
    coordinates: number[];
    sourceEpsg?: number;
    targetEpsg?: number;
}

export interface TransformResponse {
    success: boolean;
    coordinates?: number[];
    error?: string;
}

// Transformation Status
export interface TransformationStatus {
    total: number;
    completed: number;
    isComplete: boolean;
    percentage: number;
}

// NSGI API GeoJSON Types
export interface NSGIGeoJSONFeature {
    type: "Feature";
    geometry: {
        type: "Point";
        coordinates: number[];
    };
    properties: Record<string, any>;
}

export interface NSGIGeoJSONRequest {
    type: "FeatureCollection";
    crs: {
        type: "name";
        properties: {
            name: string;
        };
    };
    target_crs?: {
        type: "name";
        properties: {
            name: string;
        };
    };
    features: NSGIGeoJSONFeature[];
}

export interface NSGIGeoJSONResponse {
    type: "FeatureCollection";
    crs: {
        type: "name";
        properties: {
            name: string;
        };
    };
    features: NSGIGeoJSONFeature[];
}

// Supported coordinate systems
export const SUPPORTED_SYSTEMS = ['WGS84', 'RD', 'UTM31N', 'ETRS89'] as const;
export type SupportedSystem = typeof SUPPORTED_SYSTEMS[number];