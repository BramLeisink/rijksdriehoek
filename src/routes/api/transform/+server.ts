import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { PRIVATE_NSGI_API_KEY } from '$env/static/private';

const EPSG_CODES = {
    WGS84: 4326,
    RD: 28992,
    UTM31N: 32631,
    ETRS89: 4258
} as const;

type CoordinateSystem = keyof typeof EPSG_CODES;

interface TransformRequest {
    sourceSystem: CoordinateSystem;
    targetSystems: CoordinateSystem[];
    coordinates: number[];
}

interface TransformResponse {
    success: boolean;
    results?: Record<string, number[]>;
    error?: string;
}

async function transformCoordinates(
    sourceEpsg: number,
    targetEpsg: number,
    coordinates: number[],
    fetch: typeof globalThis.fetch
): Promise<number[]> {
    const response = await fetch('https://api.transformation.nsgi.nl/v2/transform', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'apikey': PRIVATE_NSGI_API_KEY,
            'content-crs': `http://www.opengis.net/def/crs/EPSG/0/${sourceEpsg}`,
            'accept-crs': `http://www.opengis.net/def/crs/EPSG/0/${targetEpsg}`
        },
        body: JSON.stringify({
            type: 'Feature',
            geometry: {
                type: 'Point',
                coordinates
            },
            properties: {}
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`NSGI API error: ${errorText}`);
    }

    const data = await response.json();

    if (!data.geometry?.coordinates) {
        throw new Error('Invalid response from NSGI API');
    }

    return data.geometry.coordinates;
}

function toGeoJsonFormat(system: CoordinateSystem, coords: number[]): number[] {
    return system === 'WGS84' ? [coords[1], coords[0]] : coords;
}

function fromGeoJsonFormat(system: CoordinateSystem, coords: number[]): number[] {
    return system === 'WGS84' ? [coords[1], coords[0]] : coords;
}

async function getWgs84Coordinates(
    sourceSystem: CoordinateSystem,
    sourceEpsg: number,
    sourceCoords: number[],
    apiCoordinates: number[],
    results: Record<string, number[]>,
    fetch: typeof globalThis.fetch
): Promise<number[]> {
    if (sourceSystem === 'WGS84') {
        return sourceCoords;
    }

    if (results.WGS84) {
        return results.WGS84;
    }

    const transformed = await transformCoordinates(
        sourceEpsg,
        EPSG_CODES.WGS84,
        apiCoordinates,
        fetch
    );

    return fromGeoJsonFormat('WGS84', transformed);
}

export const POST: RequestHandler = async ({ request, fetch }) => {
    try {
        const body: TransformRequest = await request.json();
        const { sourceSystem, targetSystems, coordinates } = body;

        if (!sourceSystem || !targetSystems || !coordinates || coordinates.length < 2) {
            return error(400, 'Missing required fields: sourceSystem, targetSystems, coordinates');
        }

        if (!Array.isArray(targetSystems) || targetSystems.length === 0) {
            return error(400, 'targetSystems must be a non-empty array');
        }

        const sourceEpsg = EPSG_CODES[sourceSystem];
        if (!sourceEpsg) {
            return error(400, `Unsupported source system. Supported: ${Object.keys(EPSG_CODES).join(', ')}`);
        }

        const apiCoordinates = toGeoJsonFormat(sourceSystem, coordinates);

        const results: Record<string, number[]> = {};

        await Promise.all(
            targetSystems.map(async (targetSystem) => {
                const targetEpsg = EPSG_CODES[targetSystem];
                if (!targetEpsg) {
                    throw new Error(`Unsupported target system: ${targetSystem}`);
                }

                const transformed = await transformCoordinates(
                    sourceEpsg,
                    targetEpsg,
                    apiCoordinates,
                    fetch
                );

                results[targetSystem] = fromGeoJsonFormat(targetSystem, transformed);
            })
        );

        const response: TransformResponse = {
            success: true,
            results
        };

        return json(response);
    } catch (err) {
        console.error('Coordinate transformation error:', err);
        const message = err instanceof Error ? err.message : 'Unknown error';
        return error(500, `Internal server error: ${message}`);
    }
};

export const GET: RequestHandler = async () => {
    return json({
        service: 'Rijksdriehoek.nl API',
        version: '3.0.0',
        supportedSystems: Object.keys(EPSG_CODES),
        endpoints: {
            transform: 'POST /api/transform'
        },
        usage: {
            method: 'POST',
            body: {
                sourceSystem: 'string (WGS84|RD|UTM31N|ETRS89)',
                targetSystems: 'string[] - array of target systems',
                coordinates: 'number[] [lat, lon] for WGS84 or [x, y] for others'
            },
            response: {
                success: 'boolean',
                results: 'Record<string, number[]> - transformed coordinates',
                error: 'string (if failed)'
            }
        }
    });
};