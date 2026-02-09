<script lang="ts">
  import { createEventDispatcher } from "svelte";
  import Input from "$lib/components/ui/input/input.svelte";
  import Button from "$lib/components/ui/button/button.svelte";
  import { Badge } from "$lib/components/ui/badge";
  import { Check, ArrowUpRight, ArrowRight } from "lucide-svelte";

  type CoordinateSystem = "RD" | "WGS84" | "UTM" | "auto";
  type WGSFormat = "decimal" | "minutes" | "seconds";
  type Direction = "N" | "S" | "E" | "W";

  interface CoordinateFormat {
    name: string;
    example: string;
    description: string;
    parse: (input: string) => ParsedCoordinate | null;
  }
  interface RDCoordinate {
    system: "RD";
    x: number;
    y: number;
  }
  interface WGS84DecimalCoordinate {
    system: "WGS84";
    lat: number;
    lon: number;
    format: "decimal";
  }
  interface WGS84MinutesCoordinate {
    system: "WGS84";
    lat: number;
    lon: number;
    format: "minutes";
    latDeg: number;
    latMin: number;
    latDir: Direction;
    lonDeg: number;
    lonMin: number;
    lonDir: Direction;
  }
  interface WGS84SecondsCoordinate {
    system: "WGS84";
    lat: number;
    lon: number;
    format: "seconds";
    latDeg: number;
    latMin: number;
    latSec: number;
    latDir: Direction;
    lonDeg: number;
    lonMin: number;
    lonSec: number;
    lonDir: Direction;
  }
  interface UTMCoordinate {
    system: "UTM";
    zone: number;
    band: string;
    easting: number;
    northing: number;
  }
  type WGS84Coordinate =
    | WGS84DecimalCoordinate
    | WGS84MinutesCoordinate
    | WGS84SecondsCoordinate;
  type ParsedCoordinate = RDCoordinate | WGS84Coordinate | UTMCoordinate;
  interface MatchResult {
    format: CoordinateFormat;
    coordinate: ParsedCoordinate;
    isSelected: boolean;
  }

  let {
    value = $bindable<ParsedCoordinate | null>(null),
    placeholder = "Coördinaat of kaart URL...",
    autoMode = $bindable(true),
    forceExplicitMode = false,
    preferredSystem = "auto" as CoordinateSystem,
    showParsedResult = true,
    showCopyButton = true,
    showSystemBadge = true,
    disabled = false,
    onconvert,
    class: className = "",
  } = $props();

  const dispatch = createEventDispatcher<{
    change: ParsedCoordinate | null;
    copy: ParsedCoordinate;
    convert: ParsedCoordinate;
  }>();

  let inputValue = $state("");
  let inputFocused = $state(false);
  let matchedResults: MatchResult[] = $state([]);
  let selectedCoordinate: ParsedCoordinate | null = $state(null);
  let hasMatches = $state(false);

  function padRDCoordinate(value: number): number {
    const str = value.toString();
    if (str.length < 6) {
      return parseInt(str.padEnd(6, "0"));
    }
    return value;
  }

  const coordinateFormats: CoordinateFormat[] = [
    {
      name: "Kaart URL",
      example: "https://www.google.com/maps/@52.3676,4.9041,15z",
      description: "URL van Google Maps of Apple Maps",
      parse: (input: string): WGS84DecimalCoordinate | null => {
        // Try Google Maps format: @lat,lon
        let match = input.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        // If not found, try Apple Maps format: ?ll=lat,lon
        if (!match) {
          match = input.match(/\?ll=(-?\d+\.\d+),(-?\d+\.\d+)/);
        }
        if (!match) return null;

        const lat = parseFloat(match[1]);
        const lon = parseFloat(match[2]);
        if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
          return { system: "WGS84", lat, lon, format: "decimal" };
        }
        return null;
      },
    },
    {
      name: "RD coördinaten",
      example: "155000, 463000",
      description: "Rijksdriehoekscoördinaten (X, Y)",
      parse: (input: string): RDCoordinate | null => {
        const cleaned = input.replace(/[,\s]+/g, " ").trim();
        const parts = cleaned.split(/\s+/);
        if (parts.length !== 2) return null;
        const [first, second] = parts.map((p) => parseInt(p));
        if (isNaN(first) || isNaN(second)) return null;

        // Pad coordinates to 6 digits
        const paddedFirst = padRDCoordinate(first);
        const paddedSecond = padRDCoordinate(second);

        let x: number, y: number;
        // Check if first coordinate is X (should be between 10000-300000 when padded)
        if (
          paddedFirst >= 10000 &&
          paddedFirst <= 300000 &&
          paddedSecond >= 300000 &&
          paddedSecond <= 700000
        ) {
          x = paddedFirst;
          y = paddedSecond;
        } else if (
          paddedSecond >= 10000 &&
          paddedSecond <= 300000 &&
          paddedFirst >= 300000 &&
          paddedFirst <= 700000
        ) {
          x = paddedSecond;
          y = paddedFirst;
        } else {
          return null;
        }
        return { system: "RD", x, y };
      },
    },
    {
      name: "WGS84 Decimale graden",
      example: "52.3676, 4.9041",
      description: "Breedtegraad, lengtegraad in decimale graden",
      parse: (input: string): WGS84DecimalCoordinate | null => {
        const match = input.trim().match(/^(-?\d+\.?\d*)[,\s]+(-?\d+\.?\d*)$/);
        if (!match) return null;
        const lat = parseFloat(match[1]);
        const lon = parseFloat(match[2]);
        if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
          return { system: "WGS84", lat, lon, format: "decimal" };
        }
        return null;
      },
    },
    {
      name: "WGS84 Graden, minuten, seconden",
      example: "52°22'03\"N 4°54'15\"E",
      description: "Graden, minuten, seconden met richting",
      parse: (input: string): WGS84SecondsCoordinate | null => {
        const match = input
          .trim()
          .match(
            /^(\d+)°(\d+)'(\d+\.?\d*)"([NS])\s+(\d+)°(\d+)'(\d+\.?\d*)"([EW])$/i,
          );
        if (!match) return null;
        const [
          ,
          latDeg,
          latMin,
          latSec,
          latDir,
          lonDeg,
          lonMin,
          lonSec,
          lonDir,
        ] = match;
        const latDegNum = parseInt(latDeg);
        const latMinNum = parseInt(latMin);
        const latSecNum = parseFloat(latSec);
        const lonDegNum = parseInt(lonDeg);
        const lonMinNum = parseInt(lonMin);
        const lonSecNum = parseFloat(lonSec);
        let lat = latDegNum + latMinNum / 60 + latSecNum / 3600;
        let lon = lonDegNum + lonMinNum / 60 + lonSecNum / 3600;
        if (latDir.toUpperCase() === "S") lat = -lat;
        if (lonDir.toUpperCase() === "W") lon = -lon;
        if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
          return {
            system: "WGS84",
            lat,
            lon,
            format: "seconds",
            latDeg: latDegNum,
            latMin: latMinNum,
            latSec: latSecNum,
            latDir: latDir.toUpperCase() as Direction,
            lonDeg: lonDegNum,
            lonMin: lonMinNum,
            lonSec: lonSecNum,
            lonDir: lonDir.toUpperCase() as Direction,
          };
        }
        return null;
      },
    },
    // TODO: This one doesn't work
    // {
    //   name: "WGS84 Graden, decimale minuten",
    //   example: "52°22.05'N 4°54.25'E",
    //   description: "Graden en decimale minuten met richting", // Translated
    //   parse: (input: string): WGS84MinutesCoordinate | null => {
    //     const match = input
    //       .trim()
    //       .match(/^(\d+)°(\d+\.?\d*)'([NS])\s+(\d+)°(\d+\.?\d*)'([EW])$/i);
    //     if (!match) return null;
    //     const [, latDeg, latMin, latDir, lonDeg, lonMin, lonDir] = match;
    //     const latDegNum = parseInt(latDeg);
    //     const latMinNum = parseFloat(latMin);
    //     const lonDegNum = parseInt(lonDeg);
    //     const lonMinNum = parseFloat(lonMin);
    //     let lat = latDegNum + latMinNum / 60;
    //     let lon = lonDegNum + lonMinNum / 60;
    //     if (latDir.toUpperCase() === "S") lat = -lat;
    //     if (lonDir.toUpperCase() === "W") lon = -lon;
    //     if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
    //       return {
    //         system: "WGS84",
    //         lat,
    //         lon,
    //         format: "minutes",
    //         latDeg: latDegNum,
    //         latMin: latMinNum,
    //         latDir: latDir.toUpperCase() as Direction,
    //         lonDeg: lonDegNum,
    //         lonMin: lonMinNum,
    //         lonDir: lonDir.toUpperCase() as Direction,
    //       };
    //     }
    //     return null;
    //   },
    // },
    {
      name: "UTM coördinaten",
      example: "32T 0625634 5809027",
      description: "Zone, Band, Easting en Northing",
      parse: (input: string): UTMCoordinate | null => {
        const match = input.trim().match(/^(\d+)([A-Z])\s+(\d+)\s+(\d+)$/i);
        if (!match) return null;
        const [, zone, band, easting, northing] = match;
        const zoneNum = parseInt(zone);
        const eastingNum = parseInt(easting);
        const northingNum = parseInt(northing);
        if (
          zoneNum >= 1 &&
          zoneNum <= 60 &&
          eastingNum > 0 &&
          northingNum > 0
        ) {
          return {
            system: "UTM",
            zone: zoneNum,
            band: band.toUpperCase(),
            easting: eastingNum,
            northing: northingNum,
          };
        }
        return null;
      },
    },
  ];

  function formatCoordinate(coord: ParsedCoordinate): string {
    if (coord.system === "RD") {
      return `${coord.x.toLocaleString()}, ${coord.y.toLocaleString()}`;
    } else if (coord.system === "WGS84") {
      if (coord.format === "decimal") {
        return `${coord.lat.toFixed(6)}°, ${coord.lon.toFixed(6)}°`;
      } else if (coord.format === "minutes") {
        return `${coord.latDir} ${coord.latDeg}° ${coord.latMin.toFixed(
          3,
        )}', ${coord.lonDir} ${coord.lonDeg}° ${coord.lonMin.toFixed(3)}'`;
      } else if (coord.format === "seconds") {
        return `${coord.latDir} ${coord.latDeg}° ${coord.latMin}' ${coord.latSec.toFixed(
          1,
        )}", ${coord.lonDir} ${coord.lonDeg}° ${coord.lonMin}' ${coord.lonSec.toFixed(1)}"`;
      }
    } else if (coord.system === "UTM") {
      return `${coord.zone}${coord.band} ${coord.easting} ${coord.northing}`;
    }
    return "";
  }

  function updateMatches(): void {
    if (!inputValue.trim()) {
      matchedResults = [];
      selectedCoordinate = null;
      hasMatches = false;
      value = null;
      dispatch("change", null);
      return;
    }
    const results: MatchResult[] = [];
    coordinateFormats.forEach((format) => {
      try {
        const parsed = format.parse(inputValue);
        if (parsed) {
          results.push({
            format,
            coordinate: parsed,
            isSelected: results.length === 0, // First match is selected by default
          });
        }
      } catch (e) {
        // Skip invalid parses
      }
    });
    matchedResults = results;
    hasMatches = results.length > 0;
    if (results.length > 0) {
      selectedCoordinate = results[0].coordinate;
      value = results[0].coordinate;
      dispatch("change", results[0].coordinate);
    } else {
      selectedCoordinate = null;
      value = null;
      dispatch("change", null);
    }
  }

  function selectMatch(result: MatchResult): void {
    matchedResults = matchedResults.map((r) => ({
      ...r,
      isSelected: r === result,
    }));
    selectedCoordinate = result.coordinate;
    value = result.coordinate;
    dispatch("change", result.coordinate);
    inputFocused = false;
  }

  function handleConvert(): void {
    if (selectedCoordinate) {
      dispatch("convert", selectedCoordinate);
    }
  }

  async function copyToClipboard(): Promise<void> {
    if (selectedCoordinate) {
      try {
        await navigator.clipboard.writeText(
          formatCoordinate(selectedCoordinate),
        );
        dispatch("copy", selectedCoordinate);
      } catch (err) {
        console.error("Failed to copy to clipboard", err);
      }
    }
  }

  function fillExample(example: string): void {
    inputValue = example;
  }

  $effect(() => {
    if (autoMode) {
      updateMatches();
    }
  });

  $effect(() => {
    if (value && !inputValue) {
      inputValue = formatCoordinate(value);
      selectedCoordinate = value;
    }
  });
</script>

<div class="w-full flex flex-row gap-1 mb-1 items-center">
  <h2 class="font-display font-medium">Coördinaten input</h2>
</div>
<div class="relative flex sm:grid grid-cols-3 gap-2">
  <div class="col-span-2 flex-1 relative">
    <div class="w-full text-card-foreground rounded-xl">
      <Input
        type="text"
        bind:value={inputValue}
        onfocus={() => (inputFocused = true)}
        onblur={() => setTimeout(() => (inputFocused = false), 200)}
        class="h-10 text-base focus-visible:ring-0 focus-visible:ring-offset-0 {selectedCoordinate
          ? 'pr-20'
          : ''}"
        {placeholder}
        {disabled}
      />
    </div>
    {#if inputFocused}
      <div
        class="absolute top-full left-0 right-0 mt-2 z-50 bg-background border rounded-xl shadow-lg"
      >
        <div class="p-4">
          {#if !inputValue.trim()}
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-primary"></div>
                <span class="text-sm font-medium text-muted-foreground">
                  Ondersteunde formaten:
                </span>
              </div>
              <div class="grid gap-2 max-h-72 overflow-y-auto pr-2">
                {#each coordinateFormats as format}
                  <div
                    class="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 transition-colors cursor-pointer group"
                    role="button"
                    aria-label="selecteer format {format.description}"
                    tabindex="0"
                    onkeydown={(e) =>
                      e.key === "Enter" && fillExample(format.example)}
                    onclick={() => fillExample(format.example)}
                  >
                    <div class="flex flex-col gap-1">
                      <code
                        class="text-sm font-mono text-foreground group-hover:text-primary transition-colors"
                      >
                        {format.example}
                      </code>
                      <span class="text-xs text-muted-foreground">
                        {format.description}
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      class="text-xs opacity-60 group-hover:opacity-100 transition-opacity"
                    >
                      {format.name.split(" ")[0]}
                    </Badge>
                  </div>
                {/each}
              </div>
            </div>
          {:else if hasMatches}
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-success"></div>
                <span class="text-sm font-medium text-muted-foreground">
                  {matchedResults.length === 1
                    ? "Formaat herkend:"
                    : "Mogelijke formaten:"}
                </span>
              </div>
              <div class="grid gap-2">
                {#each matchedResults as result}
                  <button
                    class="w-full text-left p-3 rounded-lg border hover:bg-muted/50 transition-colors {result.isSelected
                      ? 'border-primary'
                      : 'border-border'}"
                    aria-label="selecteer format {result.format.name}"
                    onclick={() => selectMatch(result)}
                  >
                    <div class="flex items-center justify-between">
                      <div class="flex flex-col gap-1">
                        <code
                          class="text-sm font-mono text-foreground group-hover:text-primary transition-colors"
                        >
                          {formatCoordinate(result.coordinate)}
                        </code>
                        <span class="text-xs text-muted-foreground">
                          {result.format.name}
                        </span>
                      </div>
                      {#if result.isSelected}
                        <Check class="h-4 w-4 text-primary" />
                      {/if}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {:else}
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <div class="w-2 h-2 rounded-full bg-destructive"></div>
                <span class="text-sm font-medium text-muted-foreground">
                  Formaat niet herkend
                </span>
              </div>
              <div class="text-sm text-muted-foreground mb-3">
                Probeer een van deze ondersteunde formaten:
              </div>
              <div class="grid gap-2 max-h-72 overflow-y-auto pr-2">
                {#each coordinateFormats as format}
                  <div
                    class="flex items-center justify-between p-2 rounded-md opacity-75"
                  >
                    <div class="flex flex-col gap-1">
                      <code class="text-sm font-mono text-foreground">
                        {format.example}
                      </code>
                      <span class="text-xs text-muted-foreground">
                        {format.description}
                      </span>
                    </div>
                    <Badge variant="outline" class="text-xs">
                      {format.name.split(" ")[0]}
                    </Badge>
                  </div>
                {/each}
              </div>
            </div>
          {/if}
        </div>
      </div>
    {/if}
  </div>
  <Button
    class="sm:hidden size-10"
    size="icon"
    onclick={onconvert}
    disabled={!selectedCoordinate}
    aria-label="Coördinaat omzetten"
  >
    <ArrowUpRight />
  </Button>
  <Button
    size="lg"
    class="hidden sm:inline"
    onclick={onconvert}
    disabled={!selectedCoordinate}
  >
    <span>
      Coördinaat omzetten
      {#if selectedCoordinate && showSystemBadge}
        <Badge class="ml-4 hidden lg:inline-flex" variant="secondary">
          {selectedCoordinate.system}
          <ArrowRight class="ml-1 h-3 w-3" />
          {selectedCoordinate.system === "RD" ? "WGS84" : "RD"}
        </Badge>
      {/if}
    </span>
  </Button>
</div>
