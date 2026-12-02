<script setup lang="ts">
import { onzeDocentenPage as page } from '~/data/site'

/**
 * "Onze docenten" under Over ons in the menu: every docent with a face, by
 * first name only. The profile pages behind the cards keep the full name.
 */
useSeo({
  title: page.seoTitle,
  description: page.seoDescription,
})

// The same live roster `/over-ons` reads — see `server/utils/tutors.ts`.
const { data: tutors } = await useFetch('/api/docenten', {
  transform: (list) => list.map(({ slug, name, study, photo }) => ({ slug, name, study, photo })),
  default: () => [],
})
</script>

<template>
  <div>
    <section
      class="px-[clamp(16px,4vw,40px)] pt-[clamp(28px,4vw,48px)] pb-[clamp(40px,5vw,64px)]"
    >
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-2.5">{{ page.kicker }}</p>
        <h1 class="mb-[18px] text-[26px] leading-[44px] tracking-[-0.03em] md:text-[32px]">
          {{ page.title }}
        </h1>
        <p class="max-w-[60ch] text-base leading-[1.65] text-ink-600">{{ page.intro }}</p>
      </div>
    </section>

    <!-- The same fixed four / two / one column grid as the roster on
         `/over-ons`, without the story tile and the photo band. -->
    <section
      class="bg-white px-[clamp(16px,4vw,40px)] pt-[clamp(48px,6vw,80px)] pb-[clamp(56px,7vw,90px)]"
    >
      <div class="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 md:grid-cols-2 desk:grid-cols-4">
        <TutorCard v-for="tutor in tutors" :key="tutor.slug" :tutor="tutor" first-name-only />
      </div>
    </section>

    <TrialCta />

    <FaqSection />
  </div>
</template>
