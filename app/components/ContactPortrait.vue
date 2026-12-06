<script setup lang="ts">
import { contact } from '~/data/site'

/**
 * The contact person's portrait, in the design boards' squircle: a white
 * border around the photograph and `shadow-float` under it. The shape is a
 * clip-path, so the shadow has to be a `drop-shadow` filter on the wrapper —
 * a box-shadow would be clipped away with the corners.
 */
withDefaults(defineProps<{ size?: 'sm' | 'lg' }>(), { size: 'lg' })

// One <clipPath> per instance; two portraits on a page must not share an id.
const clipId = useId()
</script>

<template>
  <span
    class="relative block flex-none [filter:drop-shadow(0_4px_14px_rgb(0_0_0/0.2))]"
    :class="size === 'lg' ? 'h-[104px] w-[104px]' : 'h-16 w-16'"
  >
    <svg class="absolute h-0 w-0" aria-hidden="true">
      <clipPath :id="clipId" clipPathUnits="objectBoundingBox">
        <path d="M.5 0C.9 0 1 .1 1 .5S.9 1 .5 1 0 .9 0 .5.1 0 .5 0Z" />
      </clipPath>
    </svg>

    <span
      class="block h-full w-full bg-white"
      :class="size === 'lg' ? 'p-1' : 'p-[3px]'"
      :style="{ clipPath: `url(#${clipId})` }"
    >
      <img
        :src="contact.person.photo"
        :alt="contact.person.alt"
        width="480"
        height="480"
        class="block h-full w-full object-cover"
        :style="{ clipPath: `url(#${clipId})` }"
      >
    </span>
  </span>
</template>
