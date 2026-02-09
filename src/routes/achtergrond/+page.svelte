<script lang="ts">
  import Logo from "$lib/components/logo.svelte";
  import onzelievevrouwetorenTekening from "$lib/assets/onzelievevrouwetoren-tekening.webp";
  import onzelievevrouwetorenFoto from "$lib/assets/onzelievevrouwetoren-foto.webp";
  import garmin from "$lib/assets/garmin.webp";
  import kaart from "$lib/assets/kaart.webp";
  import correctie from "$lib/assets/correctie.webp";
  import nulpunt from "$lib/assets/nulpunt.webp";
  import stereografischeProjectie from "$lib/assets/stereografische-projectie.webp";
  import { MetaTags } from "svelte-meta-tags";
  import Driehoek from "$lib/components/viz/driehoek.svelte";
  import Katex from "$lib/components/katex.svelte";
  import Button from "$lib/components/ui/button/button.svelte";

  type Angles = { A: number; B: number; C: number };
  type Distances = { AB: number; AC: number; BC: number };

  let distances: Distances | undefined = $state();
  let angles: Angles | undefined = $state();

  let calc = $derived(
    angles && distances
      ? Math.sin((angles["C"] * Math.PI) / 180) / distances["AB"]
      : 0,
  );
</script>

<MetaTags
  title="Achtergrond & Geschiedenis – Het Verhaal van het Rijksdriehoekstelsel"
  description="Ontdek de fascinerende geschiedenis van het Rijksdriehoekstelsel: van de eerste metingen in de Franse tijd tot de moderne precisie met GPS. Leer waarom RD-coördinaten essentieel zijn voor Nederland."
  canonical="https://www.rijksdriehoek.nl/achtergrond"
  openGraph={{
    url: "https://www.rijksdriehoek.nl/achtergrond",
    title:
      "Achtergrond & Geschiedenis – Het Verhaal van het Rijksdriehoekstelsel",
    description:
      "De geschiedenis van het Rijksdriehoekstelsel: van Franse inzichten tot moderne GPS-technologie.",
    images: [
      {
        url: "https://www.rijksdriehoek.nl/og-image.png",
        width: 1200,
        height: 630,
        alt: "Uitleg over het Rijksdriehoekstelsel",
      },
    ],
    siteName: "Rijksdriehoek.nl",
  }}
/>

<div class="container mx-auto px-4 py-24">
  <header class="mx-auto mb-16 max-w-3xl text-center">
    <h1
      class="mb-6 scroll-m-20 flex items-center justify-center gap-3 text-4xl font-semibold lg:text-5xl font-display"
    >
      <span>Het Verhaal van de Rijksdriehoek</span>
    </h1>
    <p class="text-muted-foreground mb-8 text-xl">
      Een reis door de geschiedenis van Nederlands meest nauwkeurige
      kaartensysteem, van Franse inzichten tot moderne GPS.
    </p>
  </header>

  <main
    class="prose prose-lg prose-slate mx-auto max-w-3xl dark:prose-invert prose-headings:font-display prose-headings:tracking-tight prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-3xl prose-h2:font-semibold prose-h3:mt-8 prose-h3:text-2xl prose-h3:font-semibold"
  >
    <p>
      Stel je voor: je staat ergens in Nederland met een GPS in je hand. Die
      toont je locatie in graden en minuten – maar ergens in een kantoor van het
      Kadaster wordt diezelfde plek aangeduid met coördinaten als 155.000,
      463.000. Welkom in de wereld van het Rijksdriehoekstelsel, een van de
      meest ingenieuze en nauwkeurige coördinatenstelsels ter wereld.
    </p>

    <div
      class="grid grid-cols-3 grid-rows-2 gap-2 overflow-hidden mb-6 rounded-xl"
    >
      <img
        alt="Kaart met RD stelsel"
        class="object-cover h-full w-full rounded-tl-xl"
        src={kaart}
      />
      <img
        alt="GPS"
        class="h-full w-full object-cover col-span-2 row-span-2 rounded-r-xl"
        src={garmin}
      />
      <img
        alt="Nulpunt RD stelsel"
        class="object-cover h-full w-full rounded-bl-xl"
        src={nulpunt}
      />
    </div>

    <h2>Het begin: de droom van de perfecte kaart</h2>
    <p>
      Ons verhaal begint aan het einde van de 18e eeuw, in een tijd van
      revolutie en wetenschappelijke vooruitgang. In Frankrijk werkten de
      knapste koppen aan een project dat de wereld zou veranderen: het exact
      opmeten van de aarde. Wiskundigen als Pierre-Simon Laplace legden de basis
      voor de moderne geodesie: de wetenschap van het nauwkeurig meten van de
      aarde. Hun doel: een gestandaardiseerd, betrouwbaar systeem, essentieel
      voor administratie, belastingen en natuurlijk militaire strategie, een
      obsessie van de latere keizer Napoleon.
    </p>

    <p>
      Hier krijgt ons verhaal een Nederlandse wending. Onder invloed van deze
      Franse ontwikkelingen kreeg de Nederlandse arts, generaal en wetenschapper
      Cornelis Krayenhoff rond 1800 de opdracht van de toenmalige Bataafse
      Republiek om heel Nederland voor het eerst systematisch in kaart te
      brengen. Gewapend met de revolutionaire Franse meettechnieken, de
      modernste theodolieten en een ongekende precisiedrang, begon hij aan een
      mammoetproject.
    </p>

    <h2>De geboorte van de driehoek</h2>
    <p>
      Krayenhoff en zijn team stonden voor een enorme uitdaging: hoe karteer je
      een land dat zo vlak, drassig en uitgestrekt is? Hoe meet je afstanden
      over polders, rivieren en heidevelden?
    </p>
    <p>
      Hun oplossing was zo elegant dat we hem vandaag de dag nog steeds
      gebruiken: triangulatie. In plaats van het hele land meter voor meter op
      te meten, kozen ze strategische, hoge punten (zoals kerktorens) en maten
      ze uiterst precies de hoeken tussen die punten. De rest? Dat rekenden ze
      uit.
    </p>
    <p>
      Het principe is verrassend eenvoudig. Als je de lengte kent van één zijde
      van een driehoek (de basislijn), en je meet de hoeken naar een derde punt,
      kun je met trigonometrie feilloos de lengte van de andere zijden en de
      exacte positie van dat derde punt berekenen. Vanaf dat nieuwe punt maak je
      weer nieuwe driehoeken, en zo weef je een onzichtbaar web van precisie
      over het hele land.
    </p>

    <h2 id="wiskunde">De wiskunde achter de magie</h2>
    <a href="#wiskunde-overslaan" class="text-primary">Wiskunde overslaan</a>

    <p>
      Voor de wiskundige zielen onder ons: het hart van de driehoeksmeting is de
      <em>sinusregel</em>:
    </p>

    <Katex
      math={`\\frac{\\sin(A)}{BC} = \\frac{\\sin(B)}{AC} = \\frac{\\sin(C)}{AB}`}
      displayMode
    />

    <p>Hierbij stellen we:</p>

    <ul class="list-disc pl-6">
      <li>
        <Katex math={`BC`} /> de afstand tussen torens B en C
      </li>
      <li>
        <Katex math={`AC`} /> de afstand tussen torens A en C
      </li>
      <li>
        <Katex math={`AB`} /> de afstand tussen torens A en B
      </li>
    </ul>

    <Driehoek bind:distances bind:angles />

    <p>
      Stel, je weet de afstand tussen kerktoren A en kerktoren B:
      <strong>{distances ? distances["AB"].toFixed(0) : "?"} m</strong>. Vanaf
      toren A en B meet je de hoeken die de torens aan de horizon maken (sleep
      de punten om de hoeken te veranderen):
    </p>

    <ul class="list-disc pl-6">
      <li>
        Hoek bij toren A: <strong
          >{angles ? angles["A"].toFixed(0) : "?"}°</strong
        >
      </li>
      <li>
        Hoek bij toren B: <strong
          >{angles ? angles["B"].toFixed(0) : "?"}°</strong
        >
      </li>
    </ul>

    <p>
      Met deze gegevens kun je exact uitrekenen waar toren C ligt, zonder deze
      ooit te beklimmen. De ontbrekende hoek bij toren C volgt uit het feit dat
      de hoeksom van een driehoek altijd 180° is:
    </p>

    <Katex
      math={`\\begin{align}A + B + C = 180^\\circ \\iff C &= 180^\\circ - A - B \\\\ &= 180^\\circ - ${angles ? angles["A"].toFixed(0) : "?"}^\\circ - ${angles ? angles["B"].toFixed(0) : "?"}^\\circ \\\\ &=  ${angles ? 180 - angles["A"].toFixed(0) - angles["B"].toFixed(0) : "?"}^\\circ \\end{align}`}
      displayMode
    />

    <p>
      Zodra alle hoeken bekend zijn, kunnen deze waardes en de afstand tussen
      torens A en B in de formule invullen:
    </p>

    <Katex
      math={`\\frac{\\sin(${angles ? angles["A"].toFixed(0) : "?"})}{BC} = \\frac{\\sin(${angles ? angles["B"].toFixed(0) : "?"})}{AC} = \\frac{\\sin(${angles ? 180 - angles["A"].toFixed(0) - angles["B"].toFixed(0) : "?"})}{${distances ? distances["AB"].toFixed(0) : "?"}}`}
      displayMode
    />

    De laatste van deze drie kunnen we uitrekenen:
    <Katex
      math={`\\frac{\\sin(${angles ? 180 - angles["A"].toFixed(0) - angles["B"].toFixed(0) : "?"})}{${distances ? distances["AB"].toFixed(0) : "?"}} = \\frac{${angles ? Math.sin((angles["C"] * Math.PI) / 180).toFixed(3) : "?"}}{${distances ? distances["AB"].toFixed(0) : "?"}} = ${angles && distances ? calc.toFixed(3) : "?"}`}
      displayMode
    />

    Omdat alle andere breuken hieraan gelijk moeten zijn, kunnen we ook de
    andere twee lengtes uitrekenen:
    <Katex
      math={`BC = \\frac{\\sin(${angles ? angles["A"].toFixed(0) : "?"})}{${angles && distances ? calc.toFixed(3) : "?"}} = \\frac{${angles ? Math.sin((angles["A"] * Math.PI) / 180).toFixed(3) : "?"}}{${angles && distances ? calc.toFixed(3) : "?"}} = ${angles ? (Math.sin((angles["A"] * Math.PI) / 180) / calc).toFixed(0) : "?"}`}
      displayMode
    />
    <Katex
      math={`AC = \\frac{\\sin(${angles ? angles["B"].toFixed(0) : "?"})}{${angles && distances ? calc.toFixed(3) : "?"}} = \\frac{${angles ? Math.sin((angles["B"] * Math.PI) / 180).toFixed(3) : "?"}}{${angles && distances ? calc.toFixed(3) : "?"}} = ${angles ? (Math.sin((angles["B"] * Math.PI) / 180) / calc).toFixed(0) : "?"}`}
      displayMode
    />

    <h2 id="wiskunde-overslaan">
      Van chaos naar systeem: het moderne RD-stelsel
    </h2>
    <p>
      Het netwerk van Krayenhoff was een meesterwerk voor zijn tijd. Maar na een
      eeuw van gebruik en nieuwe inzichten, werd in de vroege 20e eeuw besloten
      dat het tijd was voor een compleet nieuw, wiskundig zuiverder systeem. Hoe
      zorg je ervoor dat al die duizenden driehoeken één consistent, nationaal
      geheel vormen?
    </p>
    <p>
      De oplossing was een centraal referentiepunt. Voor Nederland werd gekozen
      voor de Onze-Lieve-Vrouwetoren in Amersfoort. De reden? Simpel: het is de
      meest centrale kerktoren van het land.
    </p>
    <div class="grid grid-cols-3 gap-2 overflow-hidden mb-6 rounded-xl">
      <img
        alt="Tekening van de Onze-Lieve-Vrouwetoren in Amersfoort"
        class="h-full w-full object-cover col-span-2 rounded-l-xl"
        src={onzelievevrouwetorenTekening}
      />
      <img
        alt="Foto van de Onze-Lieve-Vrouwetoren in Amersfoort"
        class="object-cover h-full w-full rounded-r-xl"
        src={onzelievevrouwetorenFoto}
      />
    </div>
    <p>
      Pas rond 1930 kreeg dit punt, na jaren van complexe berekeningen, zijn nu
      beroemde coördinaten: X=155.000, Y=463.000. Die getallen lijken
      willekeurig, maar zijn slim gekozen zodat alle coördinaten in Nederland
      positief zijn en de getallen niet onnodig groot worden. Dit was de
      geboorte van het moderne Rijksdriehoekstelsel.
    </p>
    <h2>Waarom RD nog steeds beter is dan GPS (voor Nederland)</h2>
    <p>
      Fast forward naar de 21e eeuw. Waar Krayenhoff met telescopen op
      kerktorens klom, hebben we nu GPS-satellieten die tot op de centimeter
      nauwkeurig zijn. Toch gebruiken we nog steeds het Rijksdriehoekstelsel.
      Waarom?
    </p>
    <p>
      Het antwoord ligt in de lokale precisie. GPS werkt wereldwijd, maar het
      Rijksdriehoekstelsel is specifiek ontworpen voor Nederland. Het houdt
      rekening met de specifieke vorm van de aarde ter plaatse, lokale
      geologische verschuivingen en zelfs met bodemdaling door gaswinning.
    </p>
    <p>
      GPS-coördinaten zijn gebaseerd op een ideale ellipsoïde – een perfect
      gladde, wiskundige benadering van de aardbol. Maar de werkelijke aarde (de
      geoïde) is grillig, met dalen en heuvels. In Nederland kan het verschil
      tussen de GPS-ellipsoïde en de werkelijkheid oplopen tot meters!
    </p>
    <p>
      Het RD-stelsel is daarentegen gekalibreerd op de échte vorm van Nederland.
      Het resultaat? Voor precisiewerk binnen onze landsgrenzen zijn
      RD-coördinaten betrouwbaarder en nauwkeuriger dan onbewerkte
      GPS-coördinaten.
    </p>
    <img
      alt="weergave van de stereografische projectie"
      class="rounded-xl max-h-96 bg-white"
      src={correctie}
    />

    <h2 id="projectie">Converteren: van GPS naar RD en terug</h2>
    <p>
      Nu we weten waarom beide systemen bestaan, ontstaat de vraag: hoe vertaal
      je tussen beide? Dit is waar complexe wiskunde om de hoek komt kijken.
    </p>
    <img
      alt="weergave van de stereografische projectie"
      class="rounded-xl w-full"
      src={stereografischeProjectie}
    />
    <p>
      Het proces heet 'projectie', en het is vergelijkbaar met het proberen een
      sinaasappelschil plat op tafel te leggen – dat kan niet zonder te scheuren
      of te vervormen. Voor Nederland gebruiken we de 'stereografische
      projectie': stel je voor dat er een lamp in het middelpunt van de aarde
      zit, die alle punten op het aardoppervlak projecteert op een plat vlak dat
      Nederland raakt.
    </p>
    <h2>De formules (voor de dapperen)</h2>
    <p>
      Voor wie het echt wil weten, hier is een conceptuele weergave van de
      transformatie.
    </p>
    <p>Wiskunde komt hier</p>
    <p>
      Waar ϕ de breedtegraad is, λ de lengtegraad, en Kpq​ en Lpq​ vooraf
      berekende coëfficiënten zijn. Let op: dit is een vereenvoudigde weergave.
      In werkelijkheid is de officiële transformatie (RDNAPTRANS™) nog
      complexer en maakt deze gebruik van een grid met correctiewaarden om de
      hoogste nauwkeurigheid te garanderen.
    </p>
    <div class="bg-background border rounded-xl p-6 text-center not-prose">
      <h2 class="font-display text-2xl font-semibold mb-2">
        Zelf converteren?
      </h2>
      <p class="text-muted-foreground mb-4 text-lg">
        Probeer onze omzettool direct op <span class="font-medium"
          >Rijksdriehoek.nl</span
        >
      </p>
      <Button href="/">Ga naar de converter</Button>
    </div>

    <h2>De toekomst: wat komt er na RD?</h2>
    <p>
      De fundamenten van het Rijksdriehoekstelsel zijn nu meer dan 200 jaar oud,
      hoewel het moderne systeem zelf dateert uit de vroege 20e eeuw. Gaat het
      ooit vervangen worden? Waarschijnlijk niet binnenkort. Het stelsel is zo
      diep geworteld in de Nederlandse infrastructuur dat vervanging praktisch
      onmogelijk is.
    </p>
    <p>
      Wel wordt het systeem voortdurend verfijnd. Moderne technieken zoals GNSS
      (het overkoepelende systeem van o.a. GPS) worden gebruikt om het stelsel
      nog nauwkeuriger te maken. En met technieken als RTK (Real-Time Kinematic)
      kunnen we nu relatieve nauwkeurigheden bereiken van enkele centimeters.
    </p>
    <h2>De kracht van precisie</h2>
    <p>
      Waarom maakt dit allemaal uit? In een land als Nederland, waar elke
      vierkante meter telt, is precisie essentieel. Of het nu gaat om het
      plaatsen van windmolens op zee, het aanleggen van nieuwe wijken, of het
      beschermen tegen overstromingen – alles begint met het exact weten waar je
      bent.
    </p>
    <p>
      Het Rijksdriehoekstelsel is meer dan alleen een coördinatenstelsel: het is
      de onzichtbare basis onder onze hele samenleving. Van je huisadres tot de
      navigatie in je auto, van de plaatsing van verkeerslichten tot de grenzen
      van natuurgebieden – alles is gebaseerd op die nauwkeurige coördinaten die
      hun oorsprong vinden in de visionaire meetcampagnes van meer dan twee
      eeuwen geleden.
    </p>

    <h2>Zelf aan de slag</h2>
    <p>
      Nieuwsgierig geworden naar je eigen coördinaten? Het converteren tussen
      GPS en RD is complex, maar gelukkig hoef je de formules niet zelf uit te
      voeren. Rijksdriehoek.nl biedt tools om moeiteloos tussen beide stelsels
      wisselen.
    </p>
    <p>
      Want uiteindelijk, of je nu werkt met 52.3676° N, 4.9041° E of met
      121.538, 487.548 – je bent op dezelfde plek. Het verschil zit hem in hoe
      nauwkeurig en eenduidig je weet waar die plek precies is.
    </p>
    <blockquote>
      Het Rijksdriehoekstelsel: twee eeuwen nauwkeurigheid, gebouwd op de
      fundamenten van Franse ambitie en Nederlandse precisie.
    </blockquote>
  </main>
</div>
