<script setup lang="ts">
import { heroPromises } from '~/data/site'

/**
 * The hero of `/over-ons`, shared with `/over-ons/bijles-beta` so the two
 * open the same way.
 */
</script>

<template>
    <!-- No ground of its own — the page's parchment runs up behind the
         header strip, as on the live page. -->
    <section
      class="px-[clamp(16px,4vw,40px)] pt-[clamp(28px,4vw,48px)] pb-[clamp(48px,7vw,84px)]"
    >
      <div
        class="mx-auto grid max-w-[1100px] items-center gap-[clamp(32px,5vw,60px)] [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]"
      >
        <div class="min-w-0">
          <p class="kicker mb-2.5">Over ons</p>
          <h1 class="mb-[18px] text-[clamp(28px,3.6vw,32px)] leading-[1.14] tracking-[-0.03em]">
            Samen een passie voor Bèta
          </h1>
          <p class="mb-[26px] max-w-[46ch] text-[clamp(15px,1.2vw,16px)] leading-[1.65] text-ink-600">
            Opgericht door een groep ambitieuze studenten met een duidelijke visie: onze passie voor
            Bèta vakken delen met zoveel mogelijk leerlingen.
          </p>

          <CheckList :items="heroPromises" class="mb-[30px]" />

          <NuxtLink
            to="/aanmelden"
            class="btn-primary gap-3.5 px-6 py-[15px] text-[15px]"
          >
            Direct aanmelden <span class="text-lg" aria-hidden="true">→</span>
          </NuxtLink>
          <CtaNote class="mt-3.5" />
        </div>

        <div class="min-w-0">
          <img
            src="/img/team-collage.webp"
            alt="Ons team"
            class="mx-auto block h-auto w-full max-w-[480px]"
          >
        </div>
      </div>
    </section>
</template>
