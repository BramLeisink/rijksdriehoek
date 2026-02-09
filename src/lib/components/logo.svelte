<script lang="ts">
  import { cn } from "$lib/utils";
  import logo from "$lib/assets/logo.svg";

  let { class: className }: { class?: string } = $props();
</script>

<svg
  class={cn("h-7 w-7", className)}
  xmlns="http://www.w3.org/2000/svg"
  width="110.599"
  height="110.599"
  viewBox="0 0 29.263 29.263"
>
  <path
    d="M138.77 198.605a15 15 0 0 0-15 15 15 15 0 0 0 7.501 12.989l7.5-12.99 7.5 12.99a15 15 0 0 0 7.5-12.99 15 15 0 0 0-15-15zM119.535 272.902h-15l7.5-12.99a15 15 0 0 0-7.5-2.01 15 15 0 0 0-15 15 15 15 0 0 0 15 15 15 15 0 0 0 15-15zM165.508 259.912l7.499 12.99h-15a15 15 0 0 0 15 15 15 15 0 0 0 15-15 15 15 0 0 0-15-15 15 15 0 0 0-7.5 2.01z"
    style="paint-order:markers fill stroke"
    transform="matrix(.27282 0 0 .27282 -23.229 -51.734)"
    class="fill-primary"
  />
</svg>
