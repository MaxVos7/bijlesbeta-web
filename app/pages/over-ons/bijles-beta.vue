<script setup lang="ts">
import { overBijlesBetaPage as page } from '~/data/site'

/**
 * "Bijles Bèta" under Over ons in the menu: why families choose us — the
 * comparison and the two blocks that also stand on `/over-ons`.
 */
useSeo({
  title: page.seoTitle,
  description: page.seoDescription,
})
</script>

<template>
  <div>
    <OverOnsHero />

    <ComparisonTable />

    <OverOnsBlocks />

    <TrialCta />

    <FaqSection />
  </div>
</template>
