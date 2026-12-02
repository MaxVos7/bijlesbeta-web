<script setup lang="ts">
import { overBijlesBetaPage as page } from '~/data/site'

/**
 * "Bijles Bèta" under Over ons in the menu: why families choose us — the
 * two blocks that also stand on `/over-ons`, then the comparison below them.
 */
useSeo({
  title: page.seoTitle,
  description: page.seoDescription,
})
</script>

<template>
  <div>
    <OverOnsHero />

    <!-- The blocks open the white band here, so they bring their own lead-in;
         on `/over-ons` the comparison above them does. -->
    <div class="h-20 bg-white" />

    <OverOnsBlocks photo-first />

    <ComparisonTable />

    <TrialCta />

    <FaqSection />
  </div>
</template>
