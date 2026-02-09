<script lang="ts">
  import SunIcon from "@lucide/svelte/icons/sun";
  import MoonIcon from "@lucide/svelte/icons/moon";
  import { toggleMode } from "mode-watcher";
  import { Button, buttonVariants } from "$lib/components/ui/button/index.js";
  import Logo from "./logo.svelte";

  import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
  import { Menu } from "lucide-svelte";
</script>

<header class="w-full p-4 sticky top-0 left-0 z-10">
  <div
    class="container lg:max-w-5xl mx-auto flex items-center gap-4 rounded-full border bg-background px-4 py-2 shadow-sm"
  >
    <a
      href="/"
      aria-label="Naar Home"
      class="flex flex-1 items-center justify-center"
      ><h1
        class="mr-auto scroll-m-20 flex items-center justify-center gap-3 text-xl font-medium font-display"
      >
        <Logo class="h-8" />
        <span class="md:hidden">Rijksdriehoek.nl</span>
      </h1>
    </a>

    <ul class="hidden items-center justify-center gap-1 md:flex flex-1">
      <li>
        <Button variant="ghost" size="sm" href="/">Omrekenen</Button>
      </li>
      <li>
        <Button variant="ghost" size="sm" href="/achtergrond">Over RD</Button>
      </li>
      <li>
        <Button disabled variant="ghost" size="sm" href="/google-maps"
          >In Google Maps</Button
        >
      </li>
    </ul>

    <div class="flex-1 flex justify-center">
      <Button
        onclick={toggleMode}
        variant="ghost"
        size="icon"
        class="ml-auto h-9 w-9 hidden md:flex"
      >
        <SunIcon
          class="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
        />
        <MoonIcon
          class="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
        />
        <span class="sr-only">Thema wisselen</span>
      </Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <Button
              variant="ghost"
              size="icon"
              class="ml-auto h-9 w-9 md:hidden"
              {...props}
            >
              <Menu class="h-5 w-5" />
              <span class="sr-only">Menu openen</span>
            </Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end">
          <DropdownMenu.Item>
            {#snippet child({ props })}
              <a href="/" {...props}>Omrekenen</a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            {#snippet child({ props })}
              <a href="/achtergrond" {...props}>Over RD</a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Item disabled>
            {#snippet child({ props })}
              <a href="/google-maps" {...props}>In Google Maps</a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item closeOnSelect={false} onclick={toggleMode}>
            <SunIcon
              class="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
            />
            <MoonIcon
              class="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
            />
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </div>
  </div>
</header>
