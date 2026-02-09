<script lang="ts">
  import "../app.css";
  import favicon from "$lib/assets/favicon.svg";
  import Nav from "$lib/components/nav.svelte";
  import { ModeWatcher } from "mode-watcher";
  import Footer from "$lib/components/footer.svelte";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />
<div class="relative">
  <Nav />
  <div class="absolute inset-0 -z-10 h-full w-full">
    <div
      class="absolute h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"
    ></div>
    <div
      class="absolute top-0 right-0 bottom-0 left-0 bg-[radial-gradient(circle_800px_at_100%_200px,rgba(120,119,198,0.1),transparent)]"
    ></div>
  </div>
  {@render children?.()}
  <Footer />
</div>
