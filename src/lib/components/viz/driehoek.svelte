<script lang="ts">
  import Label from "../ui/label/label.svelte";
  import Switch from "../ui/switch/switch.svelte";

  interface Point {
    id: string;
    x: number;
    y: number;
    label: string;
  }
  interface Vector {
    x: number;
    y: number;
  }

  let showAllLengths = $state(false);
  let points = $state<Point[]>([
    { id: "a", x: 200, y: 150, label: "A" },
    { id: "b", x: 800, y: 200, label: "B" },
    { id: "c", x: 500, y: 500, label: "C" },
  ]);
  let activeHandle: Point | null = $state(null);
  let offset = $state({ x: 0, y: 0 });
  let svgElement: SVGSVGElement;

  const subtract = (p1: Point | Vector, p2: Point | Vector): Vector => ({
    x: p1.x - p2.x,
    y: p1.y - p2.y,
  });
  const magnitude = (p: Vector): number => Math.sqrt(p.x * p.x + p.y * p.y);
  const normalize = (p: Vector): Vector => {
    const mag = magnitude(p);
    return mag === 0 ? { x: 0, y: 0 } : { x: p.x / mag, y: p.y / mag };
  };
  const add = (p1: Vector, p2: Vector): Vector => ({
    x: p1.x + p2.x,
    y: p1.y + p2.y,
  });
  const scale = (p: Vector, s: number): Vector => ({
    x: p.x * s,
    y: p.y * s,
  });

  const getDistance = (p1: Point, p2: Point): number =>
    Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));

  const getAngle = (a: number, b: number, c: number): number => {
    const val = (b * b + c * c - a * a) / (2 * b * c);
    const clampedVal = Math.max(-1, Math.min(1, val));
    return Math.acos(clampedVal) * (180 / Math.PI);
  };

  const triangleData = $derived.by(() => {
    const [pA, pB, pC] = points;
    const lenAB = getDistance(pA, pB);
    const lenBC = getDistance(pB, pC);
    const lenCA = getDistance(pC, pA);
    const angleA = getAngle(lenBC, lenAB, lenCA);
    const angleB = getAngle(lenCA, lenAB, lenBC);
    const angleC = getAngle(lenAB, lenBC, lenCA);
    return {
      points: [pA, pB, pC],
      lengths: { AB: lenAB, BC: lenBC, CA: lenCA },
      angles: { A: angleA, B: angleB, C: angleC },
    };
  });

  let { distances = $bindable(), angles = $bindable() } = $props();

  $effect(() => {
    distances = {
      AB: triangleData.lengths.AB,
      BC: triangleData.lengths.BC,
      CA: triangleData.lengths.CA,
    };
    angles = {
      A: triangleData.angles.A,
      B: triangleData.angles.B,
      C: triangleData.angles.C,
    };
  });

  const polygonPoints = $derived.by(() =>
    points.map((p) => `${p.x},${p.y}`).join(" "),
  );

  const getAngleLabelPosition = (pAngle: Point, pAdj1: Point, pAdj2: Point) => {
    const vec1 = normalize(subtract(pAdj1, pAngle));
    const vec2 = normalize(subtract(pAdj2, pAngle));
    const bisector = normalize(add(vec1, vec2));
    return add(pAngle, scale(bisector, 45));
  };
  const getSideLabelPosition = (p1: Point, p2: Point) => {
    const midPoint = scale(add(p1, p2), 0.5);
    const vec = subtract(p2, p1);
    const normal = normalize({ x: -vec.y, y: vec.x });
    return add(midPoint, scale(normal, 18));
  };

  const getCoords = (event: MouseEvent | TouchEvent) => {
    if (event instanceof MouseEvent) {
      return { clientX: event.clientX, clientY: event.clientY };
    }
    const touch = event.touches[0] || event.changedTouches[0];
    return { clientX: touch.clientX, clientY: touch.clientY };
  };

  const startDrag = (event: MouseEvent | TouchEvent, point: Point) => {
    event.preventDefault();
    activeHandle = point;
    const coords = getCoords(event);
    const CTM = svgElement.getScreenCTM();
    if (CTM) {
      offset.x = (coords.clientX - CTM.e) / CTM.a - point.x;
      offset.y = (coords.clientY - CTM.f) / CTM.d - point.y;
    }
  };

  const drag = (event: MouseEvent | TouchEvent) => {
    if (activeHandle) {
      event.preventDefault();
      const coords = getCoords(event);
      const CTM = svgElement.getScreenCTM();
      if (CTM) {
        const coordX = (coords.clientX - CTM.e) / CTM.a;
        const coordY = (coords.clientY - CTM.f) / CTM.d;
        activeHandle.x = coordX - offset.x;
        activeHandle.y = coordY - offset.y;

        points = [...points];
      }
    }
  };
  const endDrag = () => {
    activeHandle = null;
  };
</script>

<svelte:window
  on:mousemove={drag}
  on:mouseup={endDrag}
  on:mouseleave={endDrag}
  on:touchmove|preventDefault={drag}
  on:touchend={endDrag}
  on:touchcancel={endDrag}
/>

<div class="mt-8 w-full not-prose">
  <div class="w-full flex flex-row gap-1 mb-1 items-center">
    <span class="font-display font-medium">Interactieve demo</span>
    <div class="flex-1"></div>
    <div class="flex items-center space-x-2">
      <Switch bind:checked={showAllLengths} id="results" />
      <Label for="results" class="cursor-pointer">
        <span>Laat resultaten zien</span>
      </Label>
    </div>
  </div>
  <div
    class="bg-background border relative aspect-[16/9] rounded-lg overflow-hidden"
  >
    <!-- Use viewBox to make the SVG content responsive -->
    <svg bind:this={svgElement} class="w-full h-full" viewBox="0 0 1000 600">
      <g id="triangle-group">
        <polygon
          points={polygonPoints}
          class="triangle-line stroke-primary/60 stroke-2 fill-background"
        />
      </g>
      <g id="labels-group">
        {#if showAllLengths}
          {@const abPos = getSideLabelPosition(
            triangleData.points[0],
            triangleData.points[1],
          )}
          <text x={abPos.x} y={abPos.y} class="label-text" text-anchor="middle">
            {triangleData.lengths.AB.toFixed(0)} m
          </text>
          {@const bcPos = getSideLabelPosition(
            triangleData.points[1],
            triangleData.points[2],
          )}
          <text x={bcPos.x} y={bcPos.y} class="label-text" text-anchor="middle">
            {triangleData.lengths.BC.toFixed(0)} m
          </text>
          {@const caPos = getSideLabelPosition(
            triangleData.points[2],
            triangleData.points[0],
          )}
          <text x={caPos.x} y={caPos.y} class="label-text" text-anchor="middle">
            {triangleData.lengths.CA.toFixed(0)} m
          </text>
        {:else}
          {@const abPos = getSideLabelPosition(
            triangleData.points[0],
            triangleData.points[1],
          )}
          <text x={abPos.x} y={abPos.y} class="label-text" text-anchor="middle">
            {triangleData.lengths.AB.toFixed(0)} m
          </text>
          {@const angleAPos = getAngleLabelPosition(
            triangleData.points[0],
            triangleData.points[1],
            triangleData.points[2],
          )}
          <text
            x={angleAPos.x}
            y={angleAPos.y}
            class="label-text"
            text-anchor="middle"
          >
            {triangleData.angles.A.toFixed(0)}°
          </text>
          {@const angleBPos = getAngleLabelPosition(
            triangleData.points[1],
            triangleData.points[0],
            triangleData.points[2],
          )}
          <text
            x={angleBPos.x}
            y={angleBPos.y}
            class="label-text"
            text-anchor="middle"
          >
            {triangleData.angles.B.toFixed(0)}°
          </text>
        {/if}
      </g>
      <g id="handles-group">
        {#each points as point, index (point.id)}
          <g
            class="handle-group handle-touch-area"
            onmousedown={(e) => startDrag(e, point)}
            ontouchstart={(e) => {
              e.preventDefault();
              startDrag(e, point);
            }}
            role="button"
            tabindex={index}
          >
            <!-- The circles and text now use the viewBox's coordinates -->
            <circle cx={point.x} cy={point.y} r="30" class="" />
            <circle
              cx={point.x}
              cy={point.y}
              r="15"
              class="handle-visual fill-primary"
            />
            <text
              x={point.x}
              y={point.y}
              dy="0.35em"
              class="font-display font-semibold text-sm"
              text-anchor="middle"
              fill="white"
              style="pointer-events: none;"
            >
              {point.label}
            </text>
          </g>
        {/each}
      </g>
    </svg>
  </div>
</div>

<style>
  .handle-touch-area {
    fill: transparent;
    cursor: move;
  }
  .label-text {
    font-size: 14px;
    font-weight: 500;
    fill: var(--color-foreground);
    pointer-events: none;
    user-select: none;
  }
</style>
