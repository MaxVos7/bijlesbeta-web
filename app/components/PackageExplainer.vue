<script setup lang="ts">
import { packageExplainer } from '~/data/site'

/**
 * The pointer to /pakketten under a pricing block: one line on how a package
 * runs and a link to the full rules. Sets no width of its own.
 */
</script>

<template>
  <div
    class="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-card bg-sand px-4 py-4 outline-2 outline-offset-4 outline-brand-500 outline-dashed md:px-6"
  >
    <p class="min-w-0 flex-1 text-[15px] leading-6 text-ink-800 max-md:basis-full">
      <b class="font-display">{{ packageExplainer.title }}</b> {{ packageExplainer.body }}
    </p>
    <NuxtLink
      :to="packageExplainer.link.to"
      class="border-b-[1.5px] border-ink-900/25 py-2 font-display text-[15px] font-bold whitespace-nowrap text-ink-800"
    >
      {{ packageExplainer.link.label }} →
    </NuxtLink>
  </div>
</template>
