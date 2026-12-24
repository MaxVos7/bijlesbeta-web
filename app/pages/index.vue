<script setup lang="ts">
import { landingPath } from '~/data/landings'
import {
  heroPromises,
  story,
  subjectCards,
  teamIntro,
  utrechtPointer,
} from '~/data/site'

// The hero photograph runs up behind the floating header bar.
definePageMeta({ headerOverlay: true })

useSeo({
  // Absolute: the live homepage is the one page that leads with the brand.
  absoluteTitle: true,
  title: 'Bijles Bèta | Bijles wiskunde, natuurkunde en scheikunde in Groningen',
  description:
    'Bijles wiskunde, natuurkunde en scheikunde in Groningen en Drenthe. Ervaren RUG-studenten geven persoonlijke begeleiding bij jou thuis. Plan nu een proefles!',
})
</script>

<template>
  <div>
    <!-- The hero sits on a photograph of a lesson, mirrored so the tutor and
         pupil sit on the right and the copy has the left half to itself. A
         left-to-right ink wash under the copy keeps white text legible over
         the bright wall and book stack there; on a phone, where the copy spans
         the full width, the wash covers the whole picture. The image is an
         <img> rather than a CSS background so it can be the page's LCP
         element with a fetch priority. The header is fixed over it (see
         `headerOverlay`), so the top padding is the header strip's own
         height — 92px, 131px and 152px at the three header breakpoints —
         plus the band's own lead-in. The bottom padding carries 56px more
         than the band's own, which is what `FeatureStrip` below overlaps the
         picture by; without it the card would sit on the reassurance line. -->
    <section
      id="top"
      class="relative isolate overflow-hidden bg-ink-900 px-[clamp(16px,4vw,24px)] pt-[140px] md:pt-[195px] desk:pt-[240px] pb-[calc(clamp(56px,8vw,112px)+56px)]"
    >
      <img
        src="/img/home-hero.jpg"
        alt=""
        width="2400"
        height="1350"
        fetchpriority="high"
        class="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      >
      <div
        class="absolute inset-0 -z-10 bg-ink-900/70 md:bg-transparent md:bg-linear-to-r md:from-ink-900/85 md:via-ink-900/55 md:to-ink-900/0"
        aria-hidden="true"
      />

      <div class="mx-auto max-w-[1100px]">
        <div class="min-w-0 max-w-[560px]">
          <RatingLine tone="inverse" class="mb-[18px]" />

          <!-- 32px over a 25ch measure so the headline breaks over two lines,
               as it does on bijlesbeta.nl — which also drops to 26px below
               768px and holds the 44px leading at both sizes. -->
          <h1
            class="mb-[18px] max-w-[25ch] text-[26px] leading-[44px] tracking-[-0.025em] text-pretty text-white md:text-[32px]"
          >
            Bijles in wiskunde, natuurkunde en scheikunde
          </h1>
          <p class="mb-7 max-w-[46ch] text-base leading-[1.7] text-white/85">
            Krijg weer grip op bètavakken met persoonlijke begeleiding van onze topdocenten:
            universitaire bèta-studenten.
          </p>

          <CheckList :items="heroPromises" tone="inverse" class="mb-8" />

          <NuxtLink
            to="/aanmelden"
            class="btn-primary px-6 py-5"
          >
            Gratis proefles <span class="text-lg" aria-hidden="true">→</span>
          </NuxtLink>
          <CtaNote tone="inverse" class="mt-3.5" />
        </div>
      </div>
    </section>

    <!-- The four reasons, as one card hanging 56px over the hero's bottom
         edge. It is moved with a transform and a matching negative bottom
         margin rather than a negative top margin, which would collapse
         through this section and drag its white ground up over the
         photograph. `flow-root` is there for the same reason at the other
         end: without it the negative bottom margin collapses through too,
         the section keeps its full height, and its white ground sits over
         the first 56px of the vakken band — which on a phone, where that
         band opens on 48px, cut the top off its kicker. `relative z-10` puts
         the card above the hero, which is its own stacking context. The
         vakken band supplies the space below. -->
    <section id="over" class="relative z-10 flow-root bg-white px-[clamp(16px,4vw,24px)]">
      <FeatureStrip class="-mb-14 -translate-y-14" />
    </section>

    <section
      id="vakken"
      class="bg-white px-[clamp(16px,4vw,24px)] pt-[clamp(48px,6vw,76px)] pb-[clamp(56px,7vw,90px)]"
    >
      <!-- The outline the three photographs are cut to: the inner shape of the
           logo mark (`public/img/logo-mark.svg`), rescaled to a 0–1 box so it
           stretches with whatever it clips. -->
      <svg width="0" height="0" class="absolute" aria-hidden="true">
        <defs>
          <clipPath id="vak-bracket" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(0.03584 0.02174) translate(-3.49 -3)"
              d="M23.25,3a7.31,7.31,0,0,1,8.1,7.37,24.87,24.87,0,0,1-3.63,12.85l-1,1.7,1,1.52a21.69,21.69,0,0,1,3.63,12.21,24,24,0,0,1-1.45,8.24L6,49A30,30,0,0,0,7.1,40.81a27.88,27.88,0,0,0-1-7.43A25.92,25.92,0,0,0,3.49,27a30.92,30.92,0,0,0,2.62-6.82,29.94,29.94,0,0,0,1-7.64A28.44,28.44,0,0,0,6,4.55Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div class="mx-auto max-w-[1000px]">
        <div class="mb-[clamp(28px,3.5vw,42px)] text-center">
          <p class="kicker mb-2.5">Specialisten in Bèta</p>
          <h2 class="text-[28px] leading-[44px] tracking-[-0.025em]">Onze vakken op een rijtje</h2>
        </div>

        <!-- Three across or one — an auto-fit track would land on a two-up
             state between the two, which the three subjects never sit well in. -->
        <div class="grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-8">
          <article
            v-for="subject in subjectCards"
            :key="subject.slug"
            class="flex flex-col items-center text-center"
          >
            <!-- The sand copy of the shape sits 18px right and 12px down of the
                 photo; the figure's right margin gives that overhang back so
                 the pair, not the photo alone, is what centres over the text. -->
            <div
              class="relative mr-[18px] mb-[26px] aspect-[27.9/46] w-[170px] before:absolute before:inset-0 before:translate-x-[18px] before:translate-y-3 before:bg-sand before:[clip-path:url(#vak-bracket)] md:w-[210px]"
            >
              <img
                :src="subject.image"
                :alt="subject.alt"
                class="relative block h-full w-full object-cover [clip-path:url(#vak-bracket)]"
                loading="lazy"
              >
            </div>
            <h3 class="mb-1 text-[22px] leading-[32px] tracking-[-0.02em]">{{ subject.name }}</h3>
            <p class="mb-4 text-[15px] leading-[26px] text-ink-700">{{ subject.body }}</p>
            <NuxtLink
              :to="landingPath(subject.slug)"
              class="inline-flex items-center gap-2 border-b-[1.5px] border-ink-900 pb-0.5 font-display text-[15px] leading-[22px] font-bold text-ink-900"
            >
              Bijles {{ subject.name.toLowerCase() }}
              <svg class="h-3 w-[13px] flex-none" viewBox="0 0 15 14" aria-hidden="true">
                <path d="M1 7h12M8 1.5 13.5 7 8 12.5" fill="none" stroke="currentColor" stroke-width="2" />
              </svg>
            </NuxtLink>
          </article>
        </div>

        <p class="mt-[clamp(20px,2.5vw,28px)] text-center text-[15px] leading-[28px]">
          {{ utrechtPointer.text }}
          <NuxtLink :to="utrechtPointer.link.to" class="border-b-[1.5px] border-ink-900 font-semibold">
            {{ utrechtPointer.link.label }}&nbsp;→
          </NuxtLink>
        </p>
      </div>
    </section>

    <!-- The photograph at the full 1100px, with the copy in a card hung 150px
         over its bottom edge — the same move as the strip under the hero, and
         the reason the card takes `shadow-float`. On a phone the crop goes to
         4:3 and the card overlaps by 48px, inset 12px from the photo's edges. -->
    <section id="verhaal" class="bg-white px-[clamp(16px,4vw,24px)] pb-[clamp(56px,7vw,90px)]">
      <div class="mx-auto max-w-[1100px]">
        <img
          src="/img/studenten.webp"
          alt="Leerlingen aan tafel tijdens de bijles"
          width="1200"
          height="675"
          class="block aspect-[4/3] w-full rounded-card object-cover object-[center_30%] md:aspect-[1100/440]"
          loading="lazy"
        >
        <div
          class="relative mx-3 -mt-12 rounded-card bg-white px-6 pt-[26px] pb-[30px] shadow-float md:mr-12 md:ml-auto md:-mt-[150px] md:w-[540px] md:px-11 md:pt-10 md:pb-11"
        >
          <p class="kicker mb-2.5">{{ story.kicker }}</p>
          <h2 class="text-[clamp(23px,2.5vw,28px)] leading-[44px] tracking-[-0.025em]">{{ story.title }}</h2>
          <p class="mt-3 mb-6 text-base leading-[28px] text-ink-700">{{ story.body }}</p>
          <NuxtLink
            to="/over-ons"
            class="inline-flex items-center gap-2 border-b-[1.5px] border-ink-900 pb-0.5 font-display text-[15px] leading-[22px] font-bold text-ink-900"
          >
            Lees ons verhaal
            <svg class="h-3 w-[13px] flex-none" viewBox="0 0 15 14" aria-hidden="true">
              <path d="M1 7h12M8 1.5 13.5 7 8 12.5" fill="none" stroke="currentColor" stroke-width="2" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <StatsBand />

    <section
      id="werken"
      class="bg-white px-[clamp(16px,4vw,24px)] pt-[clamp(24px,3vw,40px)] pb-[clamp(64px,8vw,100px)]"
    >
      <div
        class="mx-auto grid max-w-[1180px] items-center gap-[clamp(32px,5vw,60px)] [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]"
      >
        <div class="min-w-0">
          <p class="kicker mb-2.5">{{ teamIntro.kicker }}</p>
          <h2 class="mb-5 text-[clamp(23px,2.5vw,28px)] tracking-[-0.025em]">{{ teamIntro.title }}</h2>
          <p class="mb-7 max-w-[46ch] text-base leading-[1.75] text-ink-700">{{ teamIntro.body }}</p>
          <NuxtLink to="/over-ons#team" class="btn-secondary gap-3 hover:border-brand-500 hover:bg-linen">
            Ons team →
          </NuxtLink>
        </div>
        <div class="min-w-0">
          <img
            src="/img/team-collage.webp"
            alt="Het team van Bijles Bèta"
            class="mx-auto block h-auto w-full max-w-[520px]"
            loading="lazy"
          >
        </div>
      </div>
    </section>

    <section id="reviews" class="bg-sand px-[clamp(16px,4vw,24px)] py-[clamp(56px,7vw,88px)]">
      <div class="mx-auto max-w-[1000px]">
        <div class="mb-[clamp(26px,3.5vw,38px)] text-center">
          <RatingLine centered class="mb-3" />
          <h2 class="text-[clamp(23px,2.6vw,28px)] tracking-[-0.025em]">Wat vinden onze leerlingen?</h2>
        </div>

        <ReviewCarousel />

        <p class="mt-[clamp(24px,3vw,34px)] text-center">
          <a
            href="https://www.google.com/search?q=bijles+b%C3%A8ta+groningen+reviews"
            rel="noopener"
            target="_blank"
            class="border-b-[1.5px] border-ink-900 pb-[3px] text-[15px] font-semibold"
          >
            Meer google reviews →
          </a>
        </p>
      </div>
    </section>

    <TrialCta class="pt-[clamp(56px,7vw,88px)]" />

    <FaqSection />
  </div>
</template>
