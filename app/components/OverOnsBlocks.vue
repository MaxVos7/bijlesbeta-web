<script setup lang="ts">
import { overOnsBlocks } from '~/data/site'

/**
 * "Persoonlijk contact" and "Vlot en efficiënt" — the two photo-and-copy
 * blocks, shared by `/over-ons` and `/over-ons/bijles-beta`.
 *
 * The photographs alternate sides. `photoFirst` decides which side the first
 * one takes: on `/over-ons/bijles-beta` the blocks follow the hero directly,
 * whose picture is on the right, so the first photo there goes left — two
 * pictures never stack on the same side.
 */
const props = withDefaults(defineProps<{ photoFirst?: boolean }>(), { photoFirst: false })

/** Whether block `index` shows its photograph before its copy. */
const photoLeads = (index: number) => (index % 2 === 1) !== props.photoFirst
</script>

<template>
  <div>
    <section
      v-for="(block, index) in overOnsBlocks"
      :key="block.title"
      class="bg-white px-[clamp(16px,4vw,40px)] pb-[clamp(40px,5vw,70px)]"
    >
      <div
        class="mx-auto grid max-w-[1400px] items-center gap-[clamp(30px,4.5vw,56px)] [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]"
      >
        <img
          v-if="photoLeads(index)"
          :src="block.image"
          :alt="block.alt"
          class="block aspect-[16/10] w-full min-w-0 rounded-tile object-cover"
          loading="lazy"
        >

        <div class="min-w-0">
          <h2 class="mb-[18px] text-[clamp(22px,2.5vw,28px)] tracking-[-0.025em]">{{ block.title }}</h2>
          <p class="mb-[26px] text-sm leading-[1.75] text-ink-700">{{ block.body }}</p>
          <NuxtLink :to="block.cta.to" class="btn-primary gap-3 px-5 py-[13px]">
            {{ block.cta.label }} <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <img
          v-if="!photoLeads(index)"
          :src="block.image"
          :alt="block.alt"
          class="block aspect-[16/10] w-full min-w-0 rounded-tile object-cover"
          loading="lazy"
        >
      </div>
    </section>
  </div>
</template>
