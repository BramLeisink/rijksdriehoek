import type { CoordinateInput, CoordinateStore, WGS84Decimal, WGS84Seconds, RDCoordinate, UTMCoordinate } from './types';

// API client for coordinate transformations with batch support
class CoordinateTransformAPI {
    private static async batchTransform(
        sourceSystem: string,
        targetSystems: string[],
        coordinates: number[]
    ): Promise<Record<string, number[]>> {
        const response = await fetch('/api/transform', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                sourceSystem,
                targetSystems,
                coordinates
            })
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Transformation failed: ${error}`);
        }

        const result = await response.json();
        if (!result.success) {
            throw new Error(result.error || 'Transformation failed');
        }

        return result.results;
    }

    static async transformToAllFormats(coord: CoordinateInput): Promise<{
        wgs84: WGS84Decimal;
        rd: RDCoordinate;
        utm: UTMCoordinate;
    }> {
        let sourceSystem: string;
        let coordinates: number[];
        let sourceIsWGS84 = false;

        // Determine source system and coordinates
        if (coord.system === 'WGS84') {
            sourceSystem = 'WGS84';
            if (coord.format === 'decimal') {
                const decimal = coord as WGS84Decimal;
                coordinates = [decimal.lat, decimal.lon];
            } else {
                // Convert seconds to decimal first
                const seconds = coord as WGS84Seconds;
                const lat = seconds.latDeg + seconds.latMin / 60 + seconds.latSec / 3600;
                const lon = seconds.lonDeg + seconds.lonMin / 60 + seconds.lonSec / 3600;
                coordinates = [
                    seconds.latDir === "S" ? -lat : lat,
                    seconds.lonDir === "W" ? -lon : lon
                ];
            }
            sourceIsWGS84 = true;
        } else if (coord.system === 'RD') {
            sourceSystem = 'RD';
            coordinates = [coord.x, coord.y];
        } else {
            sourceSystem = 'UTM31N';
            coordinates = [coord.easting, coord.northing];
        }

        // Request all needed formats at once
        const targetSystems = sourceIsWGS84 ? ['RD', 'UTM31N'] : ['WGS84', 'RD', 'UTM31N'];
        const results = await this.batchTransform(sourceSystem, targetSystems, coordinates);

        // Build return object
        let wgs84: WGS84Decimal;
        let rd: RDCoordinate;
        let utm: UTMCoordinate;

        if (sourceIsWGS84) {
            wgs84 = {
                system: "WGS84",
                format: "decimal",
                lat: coordinates[0],
                lon: coordinates[1]
            };
        } else {
            const [lat, lon] = results.WGS84;
            wgs84 = {
                system: "WGS84",
                format: "decimal",
                lat,
                lon
            };
        }

        if (sourceSystem === 'RD') {
            rd = coord as RDCoordinate;
        } else {
            const [x, y] = results.RD;
            rd = {
                system: "RD",
                x,
                y
            };
        }

        if (sourceSystem === 'UTM31N') {
            utm = coord as UTMCoordinate;
        } else {
            const [easting, northing] = results.UTM31N;
            const zone = wgs84.lon < 6 ? 31 : 32;
            const band = wgs84.lat >= 56 ? 'U' : 'T';

            utm = {
                system: "UTM",
                zone,
                band,
                easting,
                northing
            };
        }

        return { wgs84, rd, utm };
    }
}

class CoordinateManager {
    private store = $state<CoordinateStore>({
        lastUpdated: 'timestamp',
        timestamp: Date.now()
    });

    // Conversion function for WGS84 decimal to seconds (local, no API needed)
    private convertWGS84DecimalToSeconds(coord: WGS84Decimal): WGS84Seconds {
        const latDeg = Math.floor(Math.abs(coord.lat));
        const latMinFloat = (Math.abs(coord.lat) - latDeg) * 60;
        const latMin = Math.floor(latMinFloat);
        const latSec = Math.round((latMinFloat - latMin) * 60 * 1000) / 1000;

        const lonDeg = Math.floor(Math.abs(coord.lon));
        const lonMinFloat = (Math.abs(coord.lon) - lonDeg) * 60;
        const lonMin = Math.floor(lonMinFloat);
        const lonSec = Math.round((lonMinFloat - lonMin) * 60 * 1000) / 1000;

        return {
            system: "WGS84",
            format: "seconds",
            lat: coord.lat,
            lon: coord.lon,
            latDeg,
            latMin,
            latSec,
            latDir: coord.lat >= 0 ? "N" : "S",
            lonDeg,
            lonMin,
            lonSec,
            lonDir: coord.lon >= 0 ? "E" : "W"
        };
    }

    // Main conversion using batch API
    private async fillAllFormats(inputCoord: CoordinateInput) {
        try {
            // Get all formats in one API call
            const { wgs84, rd, utm } = await CoordinateTransformAPI.transformToAllFormats(inputCoord);

            // Convert WGS84 decimal to seconds locally
            const wgs84Seconds = this.convertWGS84DecimalToSeconds(wgs84);

            // Update store with all formats
            this.store = {
                wgs84_decimal: wgs84,
                wgs84_seconds: wgs84Seconds,
                rd,
                utm,
                lastUpdated: inputCoord.system === 'WGS84'
                    ? (inputCoord.format === 'decimal' ? 'wgs84_decimal' : 'wgs84_seconds')
                    : inputCoord.system === 'RD' ? 'rd' : 'utm',
                timestamp: Date.now()
            };
        } catch (error) {
            console.error('Error filling coordinate formats:', error);
            throw error;
        }
    }

    // Public methods
    async setCoordinate(coord: CoordinateInput) {
        await this.fillAllFormats(coord);
    }

    clearCoordinates() {
        this.store = {
            lastUpdated: 'timestamp',
            timestamp: Date.now()
        };
    }

    // Getters for reactive access
    get coordinates() {
        return this.store;
    }

    get wgs84Decimal() {
        return this.store.wgs84_decimal;
    }

    get wgs84Seconds() {
        return this.store.wgs84_seconds;
    }

    get rd() {
        return this.store.rd;
    }

    get utm() {
        return this.store.utm;
    }

    get hasCoordinates() {
        return !!(this.store.wgs84_decimal || this.store.wgs84_seconds || this.store.rd || this.store.utm);
    }

    get lastUpdatedSystem() {
        return this.store.lastUpdated;
    }

    // Helper method to get transformation status
    get transformationStatus() {
        const count = [
            this.store.wgs84_decimal,
            this.store.wgs84_seconds,
            this.store.rd,
            this.store.utm
        ].filter(Boolean).length;

        return {
            total: 4,
            completed: count,
            isComplete: count === 4 || count === 0,
            percentage: count === 0 ? 0 : Math.round((count / 4) * 100)
        };
    }
}

// Export singleton instance
export const coordinateManager = new CoordinateManager();

// Enhanced Svelte page with integrated coordinate management
export function createCoordinatePage() {
    return {
        async handleCoordinateInput(value: CoordinateInput | null) {
            if (value) {
                console.log('New coordinate input:', value);
                try {
                    await coordinateManager.setCoordinate(value);
                    console.log('All coordinate formats:', coordinateManager.coordinates);
                    console.log('Transformation status:', coordinateManager.transformationStatus);
                } catch (error) {
                    console.error('Failed to process coordinate input:', error);
                }
            } else {
                coordinateManager.clearCoordinates();
                console.log('Coordinates cleared');
            }
        },

        get allCoordinates() {
            return coordinateManager.coordinates;
        },

        get mapCoordinate() {
            // Return WGS84 decimal for map display, or null if not available
            return coordinateManager.wgs84Decimal;
        },

        get transformationStatus() {
            return coordinateManager.transformationStatus;
        }
    };
}