<script setup lang="ts">
useSeo({
  title: 'Over ons',
  description:
    'Opgericht door een groep ambitieuze studenten met een duidelijke visie: onze passie voor Bèta vakken delen met Groningen.',
})

// The roster comes from the portal, refreshed daily (`server/utils/tutors.ts`).
// Only what the cards render goes into the payload — the bios stay behind.
const { data: tutors } = await useFetch('/api/docenten', {
  transform: (list) =>
    list.map(({ slug, name, study, photo, bio }) => ({ slug, name, study, photo, intro: bio[0] ?? '' })),
  default: () => [],
})

// The grid is broken up by a story card and a full-width photo, so the roster
// is split into three runs rather than rendered as one list.
const firstRun = computed(() => tutors.value.slice(0, 6))
const secondRun = computed(() => tutors.value.slice(6, 10))
const rest = computed(() => tutors.value.slice(10))

const storyTutor = computed(
  () => tutors.value.find((tutor) => tutor.slug === 'jelmer-spoor') ?? tutors.value[0],
)

const storyQuote = computed(() => {
  const intro = storyTutor.value?.intro ?? ''
  return intro.length > 160 ? `${intro.slice(0, 160).trimEnd()}…` : intro
})
</script>

<template>
  <div>
    <OverOnsHero />

    <section
      id="team"
      class="bg-white px-[clamp(16px,4vw,40px)] pt-[clamp(48px,6vw,80px)] pb-[clamp(30px,4vw,50px)]"
    >
      <div
        class="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 md:grid-cols-2 desk:grid-cols-4"
      >
        <TutorCard v-for="tutor in firstRun" :key="tutor.slug" :tutor="tutor" />

        <figure
          v-if="storyTutor"
          class="flex flex-col items-center rounded-tile bg-sand p-[clamp(24px,3vw,34px)] text-center md:col-span-2"
        >
          <figcaption class="mb-4 text-sm font-semibold">
            Het verhaal van {{ storyTutor.name }}
          </figcaption>
          <blockquote
            class="mb-3.5 max-w-[44ch] text-[clamp(16px,1.6vw,19px)] leading-[1.5] font-bold tracking-[-0.02em]"
          >
            “{{ storyQuote }}
          </blockquote>
          <NuxtLink
            :to="`/docenten/${storyTutor.slug}`"
            class="mb-auto border-b-[1.5px] border-ink-900 text-sm"
          >
            Lees meer
          </NuxtLink>
          <div class="mt-[26px] flex items-center gap-3 self-start text-left">
            <img
              :src="storyTutor.photo"
              :alt="storyTutor.name"
              class="block h-11 w-11 flex-none rounded-field bg-linen object-cover"
              loading="lazy"
            >
            <div>
              <p class="text-[13.5px] font-bold">{{ storyTutor.name }}</p>
              <p class="text-xs text-ink-400">{{ storyTutor.study }}</p>
            </div>
          </div>
        </figure>

        <TutorCard v-for="tutor in secondRun" :key="tutor.slug" :tutor="tutor" />
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,40px)] pb-[clamp(24px,3vw,40px)]">
      <div class="relative mx-auto max-w-[1400px] overflow-hidden rounded-tile">
        <!-- The 16/5 band cuts a strip out of a 4:3 photograph, so the crop is
             pulled up to where the team stands rather than centred on the
             shuffleboard table. -->
        <img
          src="/img/teamuitje-2025.webp"
          alt="Het team van Bijles Bèta tijdens het teamuitje"
          class="block aspect-[16/5] w-full object-cover object-[center_38%]"
          loading="lazy"
        >
        <span
          class="pointer-events-none absolute right-[18px] bottom-3.5 text-[13px] font-bold text-white [text-shadow:0_1px_6px_rgb(0_0_0_/_0.5)]"
        >
          Teamuitje 2025
        </span>
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,40px)] pt-[clamp(24px,3vw,40px)] pb-[clamp(56px,7vw,90px)]">
      <div
        class="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 md:grid-cols-2 desk:grid-cols-4"
      >
        <TutorCard v-for="tutor in rest" :key="tutor.slug" :tutor="tutor" />
      </div>
    </section>

    <ComparisonTable />

    <OverOnsBlocks />

    <TrialCta />

    <FaqSection />
  </div>
</template>
