<script lang="ts">
  import { MetaTags } from "svelte-meta-tags";
  import Button from "$lib/components/ui/button/button.svelte";
  import { ArrowLeft } from "lucide-svelte";
</script>

<MetaTags
  title="Privacyverklaring – Rijksdriehoek.nl"
  description="Privacyverklaring van Rijksdriehoek.nl. Lees hoe wij omgaan met gebruiksgegevens en waarom wij geen persoonlijke informatie verzamelen."
  canonical="https://www.rijksdriehoek.nl/privacy"
  openGraph={{
    url: "https://www.rijksdriehoek.nl/privacy",
    title: "Privacyverklaring – Rijksdriehoek.nl",
    description:
      "Privacyverklaring: wij verzamelen alleen geanonimiseerde gebruiksgegevens voor statistische doeleinden.",
    siteName: "Rijksdriehoek.nl",
  }}
/>

<div class="container mx-auto px-4 py-16 md:py-24">
  <div class="mx-auto max-w-3xl">
    <div class="mb-8">
      <Button href="/" variant="ghost" class="group -ml-4">
        <ArrowLeft
          class="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1"
        />
        Terug naar home
      </Button>
    </div>

    <article
      class="prose prose-lg prose-slate dark:prose-invert max-w-none
             prose-headings:font-display prose-headings:tracking-tight
             prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-4
             prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-12 prose-h2:mb-4
             prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3
             prose-p:leading-relaxed prose-p:text-muted-foreground
             prose-ul:my-4 prose-li:my-2
             prose-strong:text-foreground prose-strong:font-semibold"
    >
      <h1>Privacyverklaring rijksdriehoek.nl</h1>

      <p class="text-lg"><strong>Laatst bijgewerkt: oktober 2025</strong></p>

      <h2>1. Introductie</h2>
      <p>
        Welkom bij rijksdriehoek.nl! Wij bieden een handige tool voor het
        converteren van RD-coördinaten (Rijksdriehoekscoördinaten) naar
        WGS84-coördinaten. Deze privacyverklaring legt uit hoe wij omgaan met
        informatie wanneer je onze website gebruikt.
      </p>

      <h2>2. Welke gegevens verzamelen wij?</h2>

      <h3>2.1 Gebruiksgegevens</h3>
      <p>
        Wij verzamelen geanonimiseerde gebruiksgegevens om onze service te
        verbeteren en statistieken bij te houden. Dit omvat:
      </p>
      <ul>
        <li>Bezochte pagina's op onze website</li>
        <li>
          API-verzoeken (requests) die worden gedaan voor coördinaatconversies
        </li>
        <li>Tijdstip van het bezoek</li>
        <li>
          Algemene technische informatie (zoals browsertype en
          besturingssysteem)
        </li>
      </ul>
      <p>
        <strong>Belangrijke opmerking:</strong> Deze gegevens worden volledig geanonimiseerd
        verzameld en kunnen niet worden herleid naar individuele gebruikers.
      </p>

      <h3>2.2 Wat verzamelen wij NIET?</h3>
      <ul>
        <li>
          Persoonlijke identificeerbare informatie (naam, e-mailadres, etc.)
        </li>
        <li>IP-adressen worden niet opgeslagen</li>
        <li>Locatiegegevens van gebruikers</li>
        <li>Cookies of tracking-mechanismen</li>
      </ul>

      <h2>3. Waarvoor gebruiken wij deze gegevens?</h2>
      <p>
        De verzamelde geanonimiseerde gegevens worden uitsluitend gebruikt voor:
      </p>
      <ul>
        <li>
          <strong>Statistische doeleinden:</strong> inzicht krijgen in hoeveel conversies
          er worden uitgevoerd
        </li>
        <li>
          <strong>Serviceverbetering:</strong> begrijpen welke functionaliteiten
          het meest worden gebruikt
        </li>
        <li>
          <strong>Technisch onderhoud:</strong> zorgen dat de service goed blijft
          functioneren
        </li>
      </ul>

      <h2>4. Bewaartermijn</h2>
      <p>
        Alle verzamelde gebruiksgegevens worden automatisch verwijderd na <strong
          >48 uur</strong
        >. Wij bewaren geen historische data langer dan deze periode.
      </p>

      <h2>5. Cookies</h2>
      <p>
        Onze website maakt <strong>geen gebruik van cookies</strong> of vergelijkbare
        tracking-technologieën.
      </p>

      <h2>6. Delen met derden</h2>
      <p>
        Wij delen geen gegevens met derden. Alle data blijft binnen onze eigen
        systemen en wordt, zoals vermeld, na 48 uur automatisch verwijderd.
      </p>

      <h2>7. Beveiliging</h2>
      <p>
        Hoewel de verzamelde gegevens geanonimiseerd zijn, nemen wij passende
        technische maatregelen om de data te beschermen tijdens de bewaartermijn
        van 48 uur.
      </p>

      <h2>8. Jouw rechten</h2>
      <p>
        Omdat wij alleen geanonimiseerde gegevens verzamelen die niet tot
        individuen kunnen worden herleid, zijn de gebruikelijke privacy-rechten
        (zoals inzage en verwijdering) niet van toepassing. De gegevens worden
        immers automatisch na 48 uur verwijderd en kunnen niet aan specifieke
        personen worden gekoppeld.
      </p>

      <h2>9. Wijzigingen in deze privacyverklaring</h2>
      <p>
        Wij behouden ons het recht voor om deze privacyverklaring te wijzigen.
        Eventuele wijzigingen worden op deze pagina gepubliceerd.
      </p>

      <h2>10. Contact</h2>
      <p>
        Heb je vragen over deze privacyverklaring of over hoe wij omgaan met
        gegevens? Neem dan contact met ons op via de contactgegevens op onze
        website.
      </p>
    </article>

    <div class="mt-16 text-center">
      <Button href="/" size="lg">Terug naar de converter</Button>
    </div>
  </div>
</div>
