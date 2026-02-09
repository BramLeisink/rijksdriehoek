<script lang="ts">
  import CoordinateInput from "$lib/components/coordinate-input.svelte";
  import Badge from "$lib/components/ui/badge/badge.svelte";
  import Button from "$lib/components/ui/button/button.svelte";
  import { Skeleton } from "$lib/components/ui/skeleton";
  import * as Accordion from "$lib/components/ui/accordion";
  import * as Card from "$lib/components/ui/card";
  import {
    Check,
    Compass,
    Copy,
    ExternalLink,
    Globe,
    Grid3X3,
    MapPin,
    Zap,
    Shield,
    ArrowRight,
    BookOpen,
  } from "lucide-svelte";
  import { MetaTags } from "svelte-meta-tags";
  import {
    coordinateManager,
    createCoordinatePage,
  } from "$lib/coordinateStore.svelte";
  import Logo from "$lib/components/logo.svelte";

  const coordinatePage = createCoordinatePage();
  let value = $state(null);
  let isConverting = $state(false);

  async function handleCoordinateChange() {
    if (!value) return;
    isConverting = true;
    try {
      await coordinatePage.handleCoordinateInput(value);
    } finally {
      isConverting = false;
    }
  }

  let allCoordinates = $derived(coordinatePage.allCoordinates);
  let hasCoordinates = $derived(coordinateManager.hasCoordinates);
  let copiedStatus = $state<{ [key: string]: boolean }>({});

  function copyToClipboard(text: string, key: string) {
    navigator.clipboard.writeText(text).then(() => {
      copiedStatus[key] = true;
      setTimeout(() => {
        copiedStatus[key] = false;
      }, 2000);
    });
  }

  function formatDms(coords: any, type: "lat" | "lon"): string {
    if (!coords) return "";
    return `${coords[`${type}Deg`]}° ${coords[`${type}Min`]}' ${
      coords[`${type}Sec`]
    }" ${coords[`${type}Dir`]}`;
  }
</script>

<MetaTags
  title="RD Coördinaten Omzetten naar WGS84 GPS | Gratis Rijksdriehoek Converter"
  description="Converteer Rijksdriehoek (RD) coördinaten naar WGS84 latitude/longitude en andersom. Snelle, nauwkeurige en gratis RD-converter voor Nederland. Inclusief UTM en DMS formaten."
  canonical="https://www.rijksdriehoek.nl/"
  openGraph={{
    url: "https://www.rijksdriehoek.nl/",
    title: "RD Coördinaten Omzetten naar WGS84 GPS | Rijksdriehoek Converter",
    description:
      "Gratis online tool om RD-coördinaten om te zetten naar GPS (WGS84) en terug. Eenvoudig, nauwkeurig en zonder reclame. Perfect voor Kadaster, BAG en topografische data.",
    images: [
      {
        url: "https://www.rijksdriehoek.nl/og-image.png",
        width: 1200,
        height: 630,
        alt: "RD naar GPS coördinaten converter",
      },
    ],
    siteName: "Rijksdriehoek.nl",
    type: "website",
  }}
  additionalMetaTags={[
    {
      name: "keywords",
      content:
        "rd coordinaten, rijksdriehoek, wgs84, rd naar wgs84, coordinaten omzetten, gps coordinaten, kadaster coordinaten, bag coordinaten, amersfoort coordinaten, epsg 28992, rdnaptrans, Nederlandse coordinaten",
    },
  ]}
/>

<svelte:head>
  {@html `
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Rijksdriehoek Converter",
      "alternateName": "RD naar WGS84 Converter",
      "description": "Gratis tool voor het omzetten van Rijksdriehoek (RD) coördinaten naar WGS84, GPS, UTM en DMS formaten",
      "url": "https://www.rijksdriehoek.nl",
      "applicationCategory": "UtilityApplication",
      "operatingSystem": "Any",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "EUR"
      },
      "featureList": [
        "RD naar WGS84 conversie",
        "WGS84 naar RD conversie",
        "UTM coördinaten",
        "DMS formaat",
        "Google Maps integratie",
        "Gratis en zonder reclame"
      ],
      "inLanguage": "nl-NL",
      "serviceArea": {
        "@type": "Country",
        "name": "Nederland"
      }
    }
    </script>
  `}
</svelte:head>

<div class="container mx-auto px-4 py-16 md:py-24">
  <div class="mx-auto mb-16 max-w-3xl text-center">
    <Badge variant="outline" class="mb-6"
      >Eenvoudig. Nauwkeurig. Reclamevrij.</Badge
    >
    <h1
      class="mb-6 scroll-m-20 flex items-center justify-center gap-3 text-4xl font-semibold lg:text-5xl font-display"
    >
      <Logo class="h-12 w-12 lg:h-14 lg:w-14" />
      <span>Rijksdriehoek.nl</span>
    </h1>
    <p class="text-muted-foreground mb-8 text-xl">
      Dé plek voor iedereen die met RD-coördinaten werkt: snel omrekenen van en
      naar RD, zonder gedoe en met maximale nauwkeurigheid.
    </p>
  </div>

  <!-- Converter tool -->
  <div class="mx-auto max-w-5xl">
    <CoordinateInput onconvert={handleCoordinateChange} bind:value />

    <!-- Results section -->
    <div class="mt-8">
      <div class="w-full flex flex-row gap-1 mb-1 items-center">
        <h2 class="font-display font-medium">Conversie resultaten</h2>
      </div>

      {#if !hasCoordinates}
        <div class="rounded-xl border bg-card text-card-foreground">
          <div
            class="p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-48"
          >
            <div class="bg-muted p-3 rounded-full">
              <Compass class="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <h3 class="text-lg font-semibold">Resultaten verschijnen hier</h3>
              <p class="text-sm text-muted-foreground mt-1">
                Voer een RD-coördinaat, GPS-coördinaat of adres in het
                bovenstaande veld in om de conversie te starten.
              </p>
            </div>
          </div>
        </div>
      {:else}
        <div class="space-y-6">
          <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div
              class="bg-background text-card-foreground flex flex-col rounded-xl border"
            >
              <div class="flex items-center justify-between px-4 py-3 border-b">
                <div class="flex items-center gap-3">
                  <Grid3X3 class="h-5 w-5 text-muted-foreground" />
                  <h3 class="font-medium">Rijksdriehoek (RD)</h3>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  class="h-8 w-8"
                  aria-label="Kopieer RD coördinaten"
                  disabled={!allCoordinates.rd}
                  onclick={() =>
                    copyToClipboard(
                      `${allCoordinates.rd?.x}, ${allCoordinates.rd?.y}`,
                      "rd",
                    )}
                >
                  {#if copiedStatus["rd"]}
                    <Check class="h-4 w-4 text-green-500" />
                  {:else}
                    <Copy class="h-4 w-4" />
                  {/if}
                </Button>
              </div>
              <div class="flex-1 p-4 space-y-3">
                <div class="flex items-baseline justify-between">
                  <span class="text-sm text-muted-foreground">X (oost)</span>
                  {#if allCoordinates.rd}
                    <code class="text-lg font-semibold"
                      >{allCoordinates.rd.x.toLocaleString("nl-NL")}</code
                    >
                  {:else}
                    <Skeleton class="h-6 w-28" />
                  {/if}
                </div>
                <div class="flex items-baseline justify-between">
                  <span class="text-sm text-muted-foreground">Y (noord)</span>
                  {#if allCoordinates.rd}
                    <code class="text-lg font-semibold"
                      >{allCoordinates.rd.y.toLocaleString("nl-NL")}</code
                    >
                  {:else}
                    <Skeleton class="h-6 w-32" />
                  {/if}
                </div>
              </div>
            </div>

            <div
              class="bg-background text-card-foreground flex flex-col rounded-xl border"
            >
              <div class="flex items-center justify-between px-4 py-3 border-b">
                <div class="flex items-center gap-3">
                  <Globe class="h-5 w-5 text-muted-foreground" />
                  <h3 class="font-medium">WGS84 GPS (Decimaal)</h3>
                </div>
                <div class="flex items-center gap-1">
                  <a
                    href={allCoordinates.wgs84_decimal
                      ? `https://www.google.com/maps?q=${allCoordinates.wgs84_decimal.lat},${allCoordinates.wgs84_decimal.lon}`
                      : "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!allCoordinates.wgs84_decimal}
                    class:pointer-events-none={!allCoordinates.wgs84_decimal}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      class="h-8 w-8"
                      aria-label="Open op Google Maps"
                      disabled={!allCoordinates.wgs84_decimal}
                    >
                      <ExternalLink class="h-4 w-4" />
                    </Button>
                  </a>
                  <Button
                    variant="ghost"
                    size="icon"
                    class="h-8 w-8"
                    aria-label="Kopieer WGS84 coördinaten"
                    disabled={!allCoordinates.wgs84_decimal}
                    onclick={() =>
                      copyToClipboard(
                        `${allCoordinates.wgs84_decimal?.lat.toFixed(6)}, ${allCoordinates.wgs84_decimal?.lon.toFixed(6)}`,
                        "wgs84_decimal",
                      )}
                  >
                    {#if copiedStatus["wgs84_decimal"]}
                      <Check class="h-4 w-4 text-green-500" />
                    {:else}
                      <Copy class="h-4 w-4" />
                    {/if}
                  </Button>
                </div>
              </div>
              <div class="flex-1 p-4 space-y-3">
                <div class="flex items-baseline justify-between">
                  <span class="text-sm text-muted-foreground">Latitude</span>
                  {#if allCoordinates.wgs84_decimal}
                    <code class="text-lg font-semibold"
                      >{allCoordinates.wgs84_decimal.lat.toFixed(6)}</code
                    >
                  {:else}
                    <Skeleton class="h-6 w-28" />
                  {/if}
                </div>
                <div class="flex items-baseline justify-between">
                  <span class="text-sm text-muted-foreground">Longitude</span>
                  {#if allCoordinates.wgs84_decimal}
                    <code class="text-lg font-semibold"
                      >{allCoordinates.wgs84_decimal.lon.toFixed(6)}</code
                    >
                  {:else}
                    <Skeleton class="h-6 w-32" />
                  {/if}
                </div>
              </div>
            </div>
          </div>
          <div class="space-y-4">
            <h3 class="font-display font-medium text-muted-foreground text-sm">
              Aanvullende formaten
            </h3>
            <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div
                class="bg-background/50 text-card-foreground rounded-lg border px-4 py-3"
              >
                <div class="flex items-center justify-between mb-3">
                  <h5 class="font-medium text-sm">WGS84 (DMS)</h5>
                  <Button
                    variant="ghost"
                    size="icon"
                    class="h-8 w-8"
                    aria-label="Kopieer DMS coördinaten"
                    disabled={!allCoordinates.wgs84_seconds}
                    onclick={() =>
                      copyToClipboard(
                        `${formatDms(allCoordinates.wgs84_seconds, "lat")}, ${formatDms(allCoordinates.wgs84_seconds, "lon")}`,
                        "wgs84_dms",
                      )}
                  >
                    {#if copiedStatus["wgs84_dms"]}
                      <Check class="h-4 w-4 text-green-500" />
                    {:else}
                      <Copy class="h-4 w-4" />
                    {/if}
                  </Button>
                </div>
                <div class="space-y-1">
                  {#if allCoordinates.wgs84_seconds}
                    <code class="text-sm font-mono block"
                      >{formatDms(allCoordinates.wgs84_seconds, "lat")}</code
                    >
                    <code class="text-sm font-mono block"
                      >{formatDms(allCoordinates.wgs84_seconds, "lon")}</code
                    >
                  {:else}
                    <Skeleton class="h-4 w-full mb-2" />
                    <Skeleton class="h-4 w-full" />
                  {/if}
                </div>
              </div>
              <div
                class="bg-background/50 text-card-foreground rounded-lg border px-4 py-3"
              >
                <div class="flex items-center justify-between mb-3">
                  <h5 class="font-medium text-sm">UTM Coördinaten</h5>
                  <Button
                    variant="ghost"
                    size="icon"
                    class="h-8 w-8"
                    aria-label="Kopieer UTM coördinaten"
                    disabled={!allCoordinates.utm}
                    onclick={() =>
                      copyToClipboard(
                        `Zone ${allCoordinates.utm?.zone}${allCoordinates.utm?.band}, E ${allCoordinates.utm?.easting}, N ${allCoordinates.utm?.northing}`,
                        "utm",
                      )}
                  >
                    {#if copiedStatus["utm"]}
                      <Check class="h-4 w-4 text-green-500" />
                    {:else}
                      <Copy class="h-4 w-4" />
                    {/if}
                  </Button>
                </div>
                <div class="space-y-1 text-sm font-mono">
                  {#if allCoordinates.utm}
                    <div>
                      <span class="text-muted-foreground mr-2">Zone:</span
                      >{allCoordinates.utm.zone}{allCoordinates.utm.band}
                    </div>
                    <div>
                      <span class="text-muted-foreground mr-2">E:</span
                      >{allCoordinates.utm.easting.toLocaleString("nl-NL")}
                    </div>
                    <div>
                      <span class="text-muted-foreground mr-2">N:</span
                      >{allCoordinates.utm.northing.toLocaleString("nl-NL")}
                    </div>
                  {:else}
                    <Skeleton class="h-4 w-4/5 mb-2" />
                    <Skeleton class="h-4 w-full mb-2" />
                    <Skeleton class="h-4 w-full" />
                  {/if}
                </div>
              </div>
            </div>
          </div>
        </div>
      {/if}
    </div>

    <!-- Map section -->
    <div class="mt-8">
      <div class="w-full flex flex-row gap-1 mb-1 items-center">
        <h2 class="font-display font-medium">Kaart</h2>
      </div>
      <div
        class="w-full text-card-foreground flex flex-col gap-6 rounded-xl border shadow-sm overflow-hidden bg-muted"
      >
        <iframe
          title="Locatie op de kaart"
          class="block border-0"
          width="100%"
          height="600"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q={allCoordinates
            .wgs84_decimal?.lat},{allCoordinates.wgs84_decimal
            ?.lon}&t=&z={allCoordinates.wgs84_decimal
            ? 14
            : 7}&ie=UTF8&iwloc=B&output=embed"
        ></iframe>
      </div>
    </div>
  </div>

  <article class="mx-auto max-w-5xl mt-32">
    <!-- Intro sectie -->
    <div class="mb-20 space-y-8">
      <div class="space-y-4">
        <h2 class="text-3xl font-bold font-display">
          Waarom RD Coördinaten Omzetten naar WGS84?
        </h2>
        <p class="text-lg text-muted-foreground leading-relaxed">
          Het Rijksdriehoekstelsel is het officiële coördinatensysteem van
          Nederland, gebruikt door het Kadaster, BAG en topografische diensten.
          Deze RD-coördinaten (X en Y waarden) zijn echter niet direct bruikbaar
          in GPS-apparaten, Google Maps of andere internationale
          navigatiesystemen. Daarvoor heb je WGS84 latitude en longitude nodig.
        </p>
      </div>

      <p class="text-lg text-muted-foreground leading-relaxed">
        Onze gratis RD-converter maakt het eenvoudig om tussen deze systemen te
        schakelen. Of je nu Kadaster coördinaten wilt bekijken op Google Maps,
        BAG-data wilt gebruiken in een GPS-app, of topografische gegevens moet
        koppelen aan internationale systemen – deze tool helpt je binnen
        seconden.
      </p>

      <Button href="/achtergrond" variant="outline" class="group">
        Lees het verhaal achter het Rijksdriehoekstelsel
        <ArrowRight
          class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
        />
      </Button>
    </div>

    <!-- Voordelen cards -->
    <section class="mb-20">
      <h2 class="text-3xl font-bold font-display mb-6">
        Voordelen van Rijksdriehoek.nl
      </h2>
      <div class="grid md:grid-cols-3 gap-8">
        <Card.Root>
          <Card.Header>
            <div
              class="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            >
              <Zap class="h-7 w-7 text-primary" />
            </div>
            <Card.Title class="text-xl">Razendsnelle Conversie</Card.Title>
          </Card.Header>
          <Card.Content>
            <p class="text-muted-foreground leading-relaxed">
              Directe omrekening van RD naar WGS84 GPS-coördinaten en andersom.
              Geen wachttijden, geen downloads.
            </p>
          </Card.Content>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <div
              class="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            >
              <Shield class="h-7 w-7 text-primary" />
            </div>
            <Card.Title class="text-xl">Maximale Nauwkeurigheid</Card.Title>
          </Card.Header>
          <Card.Content>
            <p class="text-muted-foreground leading-relaxed">
              Gebruikt officiële RDNAP-transformatie parameters voor
              centimeter-nauwkeurige resultaten binnen heel Nederland.
            </p>
          </Card.Content>
        </Card.Root>

        <Card.Root>
          <Card.Header>
            <div
              class="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            >
              <MapPin class="h-7 w-7 text-primary" />
            </div>
            <Card.Title class="text-xl">Meerdere Formaten</Card.Title>
          </Card.Header>
          <Card.Content>
            <p class="text-muted-foreground leading-relaxed">
              Krijg je coördinaten in RD, WGS84 decimaal, DMS en UTM formaat.
              Plus directe Google Maps integratie.
            </p>
          </Card.Content>
        </Card.Root>
      </div>
    </section>

    <!-- Wat zijn RD en WGS84 -->
    <section class="mb-20 space-y-16">
      <div class="space-y-6">
        <h2 class="text-3xl font-bold font-display mb-6">
          Wat zijn rijksdriehoek coördinaten?
        </h2>
        <p class="text-lg text-muted-foreground leading-relaxed">
          Het Rijksdriehoekstelsel (officieel: Stelsel van de
          Rijksdriehoeksmeting) is sinds 1918 het standaard coördinatensysteem
          voor Nederland. Het gebruikt een <a
            href="/achtergrond#stereografische-projectie"
            class="text-primary hover:underline">stereografische projectie</a
          > met als nulpunt de Onze-Lieve-Vrouwetoren in Amersfoort. Coördinaten
          worden uitgedrukt in X (oost-west) en Y (noord-zuid) waarden in meters.
        </p>
        <p class="text-lg text-muted-foreground leading-relaxed">
          RD-coördinaten worden gebruikt in vrijwel alle officiële Nederlandse
          kaarten en databases, waaronder het Kadaster, de Basisregistratie
          Adressen en Gebouwen (BAG), topografische kaarten en GIS-systemen. De
          nauwkeurigheid van het systeem is enkele centimeters.
        </p>
      </div>

      <div class="space-y-6">
        <h2 class="text-3xl font-bold font-display mb-6">
          Wat is WGS84 en waarom is het belangrijk?
        </h2>
        <p class="text-lg text-muted-foreground leading-relaxed">
          WGS84 (World Geodetic System 1984) is het wereldwijde
          referentiesysteem voor GPS-coördinaten. Het gebruikt latitude
          (breedtegraad) en longitude (lengtegraad) om posities op aarde aan te
          geven. Dit systeem wordt gebruikt door alle GPS-satellieten,
          smartphones, navigatiesystemen en populaire diensten zoals Google
          Maps, Apple Maps en OpenStreetMap.
        </p>
        <p class="text-lg text-muted-foreground leading-relaxed">
          Om Nederlandse RD-coördinaten te gebruiken in deze internationale
          systemen, moet je ze eerst omzetten naar WGS84. Onze converter doet
          dit automatisch en geeft je zowel decimale graden als DMS (graden,
          minuten, seconden) formaat.
        </p>
      </div>
    </section>

    <!-- Toepassingen -->
    <section class="mb-20">
      <h2 class="text-3xl font-bold font-display mb-6">
        Veelvoorkomende toepassingen
      </h2>
      <div class="space-y-4">
        <div class="border-l-4 border-primary pl-4 py-2">
          <h3 class="font-semibold mb-2">Kadaster data op Google Maps</h3>
          <p class="text-muted-foreground">
            Bekijk perceel- en eigendomsgegevens direct op een interactieve
            kaart door RD-coördinaten om te zetten naar GPS.
          </p>
        </div>
        <div class="border-l-4 border-primary pl-4 py-2">
          <h3 class="font-semibold mb-2">BAG adressen geocoderen</h3>
          <p class="text-muted-foreground">
            Converteer Basisregistratie Adressen en Gebouwen coördinaten voor
            gebruik in navigatie-apps en routeplanning.
          </p>
        </div>
        <div class="border-l-4 border-primary pl-4 py-2">
          <h3 class="font-semibold mb-2">GIS data koppelen</h3>
          <p class="text-muted-foreground">
            Integreer Nederlandse topografische data met internationale
            GIS-systemen door coördinaten te transformeren.
          </p>
        </div>
        <div class="border-l-4 border-primary pl-4 py-2">
          <h3 class="font-semibold mb-2">Geocaching en oriëntatie</h3>
          <p class="text-muted-foreground">
            Gebruik RD-coördinaten van kaarten in je GPS voor outdoor
            activiteiten en geocaching puzzels.
          </p>
        </div>
        <div class="border-l-4 border-primary pl-4 py-2">
          <h3 class="font-semibold mb-2">Wetenschappelijk onderzoek</h3>
          <p class="text-muted-foreground">
            Combineer Nederlandse meetgegevens met internationale datasets door
            coördinaten te standaardiseren.
          </p>
        </div>
      </div>
    </section>

    <!-- Ondersteunde formaten -->
    <section class="mb-20">
      <h2 class="text-3xl font-bold font-display mb-6">
        Ondersteunde coördinaten formaten
      </h2>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="border rounded-lg p-6 space-y-3">
          <h3 class="font-semibold text-lg">Rijksdriehoek (RD)</h3>
          <p class="text-muted-foreground text-sm">
            Het Nederlandse standaard systeem met X en Y coördinaten in meters.
            Ook bekend als EPSG:28992.
          </p>
          <code class="block bg-muted p-2 rounded text-sm">
            X: 155000, Y: 463000
          </code>
        </div>
        <div class="border rounded-lg p-6 space-y-3">
          <h3 class="font-semibold text-lg">WGS84 Decimaal</h3>
          <p class="text-muted-foreground text-sm">
            Wereldwijd GPS-formaat met latitude en longitude in decimale graden.
            EPSG:4326.
          </p>
          <code class="block bg-muted p-2 rounded text-sm">
            Lat: 52.370216, Lon: 4.895168
          </code>
        </div>
        <div class="border rounded-lg p-6 space-y-3">
          <h3 class="font-semibold text-lg">WGS84 DMS</h3>
          <p class="text-muted-foreground text-sm">
            GPS-coördinaten in graden, minuten en seconden. Vaak gebruikt in
            navigatie en luchtvaart.
          </p>
          <code class="block bg-muted p-2 rounded text-sm">
            52° 22' 12.78" N, 4° 53' 42.60" E
          </code>
        </div>
        <div class="border rounded-lg p-6 space-y-3">
          <h3 class="font-semibold text-lg">UTM</h3>
          <p class="text-muted-foreground text-sm">
            Universal Transverse Mercator coördinaten met zone-indeling. Handig
            voor militaire en wetenschappelijke toepassingen.
          </p>
          <code class="block bg-muted p-2 rounded text-sm">
            Zone 31U, E: 620000, N: 5800000
          </code>
        </div>
      </div>
    </section>

    <!-- FAQ Accordion -->
    <section class="mb-20">
      <h2 class="text-3xl font-bold font-display mb-6">Veelgestelde vragen</h2>
      <Accordion.Root class="w-full" type="single">
        <Accordion.Item value="nauwkeurigheid">
          <Accordion.Trigger class="text-left">
            Hoe nauwkeurig is de RD naar WGS84 conversie?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              Onze converter gebruikt de officiële RDNAPTRANS-transformatie van
              het Kadaster, wat resulteert in een nauwkeurigheid van enkele
              centimeters. Dit is meer dan voldoende voor vrijwel alle
              praktische toepassingen, van navigatie tot professioneel GIS-werk.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="dekking">
          <Accordion.Trigger class="text-left">
            Werkt deze converter overal in Nederland?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              Ja, het Rijksdriehoekstelsel dekt heel Nederland, inclusief de
              Waddeneilanden en de Caribische delen van het Koninkrijk. Voor
              gebieden buiten Nederland zijn de resultaten niet gegarandeerd
              nauwkeurig.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="bidirectioneel">
          <Accordion.Trigger class="text-left">
            Kan ik ook WGS84 naar RD omzetten?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              Absoluut! Onze tool werkt bidirectioneel. Voer gewoon
              GPS-coördinaten (latitude/longitude) in en de converter geeft
              automatisch de bijbehorende RD X- en Y-waarden terug.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="verschil">
          <Accordion.Trigger class="text-left">
            Wat is het verschil tussen RD en GPS-coördinaten?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              RD-coördinaten zijn vlakke X,Y-coördinaten in meters, specifiek
              voor Nederland. GPS gebruikt latitude en longitude in graden voor
              de hele wereld. RD is nauwkeuriger voor Nederland, maar GPS is
              universeel bruikbaar.
              <a
                href="/achtergrond#projectie"
                class="text-primary hover:underline ml-1"
              >
                Lees meer over het verschil →
              </a>
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="kosten">
          <Accordion.Trigger class="text-left">
            Zijn er kosten verbonden aan het gebruik van deze tool?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              Nee, Rijksdriehoek.nl is 100% gratis en zonder reclame. Je kunt
              onbeperkt coördinaten converteren zonder registratie of betaling.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="google-maps">
          <Accordion.Trigger class="text-left">
            Hoe gebruik ik Kadaster coördinaten in Google Maps?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              Voer de RD-coördinaten (X en Y) van het Kadaster in onze converter
              in. Kopieer de WGS84 latitude en longitude, of klik direct op de
              "Open op Google Maps" knop om de locatie te bekijken.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="epsg">
          <Accordion.Trigger class="text-left">
            Wat betekent EPSG:28992 en EPSG:4326?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              Dit zijn standaard codes voor coördinatensystemen. EPSG:28992 is
              de code voor Rijksdriehoek (Amersfoort / RD New), en EPSG:4326 is
              de code voor WGS84. Deze codes worden gebruikt in GIS-software en
              databases.
            </p>
          </Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="technisch">
          <Accordion.Trigger class="text-left">
            Hoe werkt de conversie technisch?
          </Accordion.Trigger>
          <Accordion.Content>
            <p class="text-muted-foreground leading-relaxed">
              De transformatie gebruikt een stereografische projectie en
              complexe wiskundige formules om te corrigeren voor de verschillen
              tussen de lokale Nederlandse ellipsoïde (Bessel 1841) en het
              wereldwijde WGS84 systeem.
              <a
                href="/achtergrond#wiskunde"
                class="text-primary hover:underline ml-1"
              >
                Bekijk de volledige technische uitleg →
              </a>
            </p>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </section>

    <!-- Tips sectie -->
    <section class="mb-20">
      <h2 class="text-3xl font-bold font-display mb-6">
        Tips voor het werken met RD-coördinaten
      </h2>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="flex gap-4">
          <div class="flex-shrink-0">
            <div
              class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
            >
              <span class="text-primary font-bold">1</span>
            </div>
          </div>
          <div class="space-y-1">
            <h3 class="font-semibold">Kopieer snel</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              Gebruik de kopieer-knoppen naast elk coördinatenveld om resultaten
              direct naar je klembord te kopiëren.
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex-shrink-0">
            <div
              class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
            >
              <span class="text-primary font-bold">2</span>
            </div>
          </div>
          <div class="space-y-1">
            <h3 class="font-semibold">Meerdere formaten</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              Check altijd welk formaat je nodig hebt. Voor GPS-apparaten is
              decimaal meestal het beste, voor nautische kaarten DMS.
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex-shrink-0">
            <div
              class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
            >
              <span class="text-primary font-bold">3</span>
            </div>
          </div>
          <div class="space-y-1">
            <h3 class="font-semibold">Kadaster data</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              Bij het Kadaster zijn RD-coördinaten vaak te vinden in de
              perceelgegevens onder "Coördinaten" of "Locatie".
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex-shrink-0">
            <div
              class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
            >
              <span class="text-primary font-bold">4</span>
            </div>
          </div>
          <div class="space-y-1">
            <h3 class="font-semibold">BAG koppeling</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              In de Basisregistratie Adressen en Gebouwen staan bij elk adres
              RD-coördinaten die je kunt omzetten.
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex-shrink-0">
            <div
              class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
            >
              <span class="text-primary font-bold">5</span>
            </div>
          </div>
          <div class="space-y-1">
            <h3 class="font-semibold">Google Maps integratie</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              Klik op het externe link icoon om een locatie direct in Google
              Maps te openen en verder te navigeren.
            </p>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex-shrink-0">
            <div
              class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"
            >
              <span class="text-primary font-bold">6</span>
            </div>
          </div>
          <div class="space-y-1">
            <h3 class="font-semibold">Batch conversie</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              Bookmark deze pagina om snel coördinaten om te kunnen zetten
              wanneer je ze tegenkomt.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Vergelijking tabel -->
    <section class="mb-20">
      <h2 class="text-3xl font-bold font-display mb-6">
        Waarom Rijksdriehoek.nl?
      </h2>
      <div class="rounded-xl border overflow-hidden">
        <table class="w-full">
          <thead class="bg-muted/50">
            <tr>
              <th class="text-left py-4 px-6 font-semibold">Functie</th>
              <th class="text-center py-4 px-6 font-semibold"
                >Rijksdriehoek.nl</th
              >
              <th
                class="text-center py-4 px-6 font-semibold text-muted-foreground"
              >
                Andere tools
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-t">
              <td class="py-4 px-6">Snelheid</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Varieert
              </td>
            </tr>
            <tr class="border-t bg-muted/20">
              <td class="py-4 px-6">Geen reclame</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Vaak wel
              </td>
            </tr>
            <tr class="border-t">
              <td class="py-4 px-6">Meerdere formaten (RD, WGS84, DMS, UTM)</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Beperkt
              </td>
            </tr>
            <tr class="border-t bg-muted/20">
              <td class="py-4 px-6">Google Maps integratie</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Zelden
              </td>
            </tr>
            <tr class="border-t">
              <td class="py-4 px-6">Mobiel vriendelijk</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Soms
              </td>
            </tr>
            <tr class="border-t bg-muted/20">
              <td class="py-4 px-6">Officiële RDNAP transformatie</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Niet altijd
              </td>
            </tr>
            <tr class="border-t">
              <td class="py-4 px-6">Gratis</td>
              <td class="text-center py-4 px-6">
                <Check class="inline h-5 w-5 text-green-500" />
              </td>
              <td class="text-center py-4 px-6 text-muted-foreground text-sm">
                Meestal
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Technische info (link naar achtergrond) -->
    <!-- <section class="mb-20">
      <Card.Root
        class="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20"
      >
        <Card.Content class="p-8 md:p-12">
          <div class="flex items-start gap-6">
            <div class="flex-shrink-0">
              <div
                class="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center"
              >
                <BookOpen class="h-7 w-7 text-primary" />
              </div>
            </div>
            <div class="space-y-4">
              <div>
                <h3 class="text-2xl font-bold font-display mb-2">
                  Benieuwd naar de Technische Achtergrond?
                </h3>
                <p class="text-muted-foreground text-lg leading-relaxed">
                  Ontdek het fascinerende verhaal achter het
                  Rijksdriehoekstelsel: van de eerste driehoeksmetingen in de
                  19e eeuw tot moderne GPS-correcties. Leer hoe stereografische
                  projectie werkt en waarom RD nauwkeuriger is dan GPS voor
                  Nederland.
                </p>
              </div>
              <Button href="/achtergrond" size="lg" class="group">
                Lees het volledige verhaal
                <ArrowRight
                  class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Button>
            </div>
          </div>
        </Card.Content>
      </Card.Root>
    </section> -->

    <!-- CTA sectie -->
    <section class="bg-primary/5 rounded-2xl p-8 md:p-12 text-center space-y-6">
      <h2 class="text-3xl font-bold font-display">
        Klaar om te beginnen met coördinaten omzetten?
      </h2>
      <p class="text-lg text-muted-foreground max-w-2xl mx-auto">
        Gebruik onze gratis RD-converter en converteer Rijksdriehoek coördinaten
        naar WGS84 GPS in een paar seconden. Geen registratie nodig, geen
        kosten, geen gedoe.
      </p>
      <Button
        size="lg"
        onclick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Start met converteren
      </Button>
    </section>
  </article>
</div>
