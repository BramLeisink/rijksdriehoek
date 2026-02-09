<script lang="ts">
  import katex from "katex";
  import "katex/contrib/mhchem";

  let { math, displayMode = false }: { math: string; displayMode?: boolean } =
    $props();

  const macros = {
    ",": (context: any) => {
      if (context.future()?.text === " ") {
        return "{\\char`,\\ }";
      }
      return "\\char`,";
    },
  };

  const options = {
    displayMode,
    throwOnError: false,
    macros,
  };

  let katexString = $derived(katex.renderToString(math, options));
</script>

<svelte:head>
  <link
    rel="stylesheet"
    href="https://cdn.jsdelivr.net/npm/katex@0.12.0/dist/katex.min.css"
    integrity="sha384-AfEj0r4/OFrOo5t7NnNe46zW/tFgW6x/bCJG8FqQCEo3+Aro6EYUG4+cU+KJWu/X"
    crossorigin="anonymous"
  />
</svelte:head>

{@html katexString}

<style>
  :global {
    .katex .frac-line {
      border-color: black !important;
      background-color: black !important;
    }
  }
</style>
