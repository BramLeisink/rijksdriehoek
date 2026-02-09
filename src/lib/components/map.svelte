<script>
  import { MapLibre } from "svelte-maplibre";
</script>

<MapLibre
  zoom={7}
  class="h-full w-full"
  standardControls
  attributionControl={false}
  bounds={[
    [3.155, 50.55],
    [7.425, 53.85],
  ]}
  maxBounds={[
    [3.155, 50.55],
    [7.425, 53.85],
  ]}
  style="https://api.maptiler.com/maps/01989837-6333-7e04-82a8-16b4c870ea3c/style.json?key=QNLufBt4aFmCDzSVBRTW"
/>
