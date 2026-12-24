<script setup lang="ts">
import { actieGroningen } from '~/data/actie-groningen'
import {
  heroPromises,
  looseLesson,
  packageExplainer,
  pricingAnswer,
  pricingNotes,
  pricingPlans,
} from '~/data/site'

const rates = pricingPlans.map((plan) => plan.price)
const answer = pricingAnswer.body(Math.min(...rates), Math.max(...rates), looseLesson.price)

useSeo({
  title: 'Tarieven',
  description:
    'Bijles van iemand die wiskunde, natuurkunde of scheikunde studeert. En dat voor een eerlijke prijs!',
})
</script>

<template>
  <div>
    <!--
      The hero sits on the page's own parchment, not on a ground of its own.
      Its photograph used to run 700px tall and hang past the bottom of the
      band; it now takes the same in-flow crop as `/zo-werkt-het`.
    -->
    <section class="px-[clamp(16px,4vw,40px)]">
      <div
        class="mx-auto grid max-w-[1100px] gap-x-[100px] gap-y-8 max-desk:grid-cols-1 desk:grid-cols-2"
      >
        <div class="min-w-0 pt-[52px] pb-[92px]">
          <RatingLine class="mb-[18px]" />

          <h1 class="mb-[18px] text-[32px] leading-[44px] tracking-[-0.03em]">Tarieven</h1>
          <!-- Two paragraphs, as on the live page — not one with a <br>. -->
          <p class="text-base leading-6 text-ink-700">
            Wij zijn een lokaal initiatief, georganiseerd door studenten. Hierdoor kunnen we onze
            tarieven laag houden.
          </p>
          <p class="mb-7 text-base leading-6 text-ink-700">
            Onze pakketten zijn gericht op consistente begeleiding, zodat je het vak écht onder de
            knie krijgt.
          </p>

          <CheckList :items="heroPromises" class="mb-8" />

          <a href="#pakketten" class="btn-primary btn-lg">
            Tarieven bekijken <BtnArrow />
          </a>
          <CtaNote class="mt-3.5" />
        </div>

        <!-- The same flat 550px crop from the top as on `/zo-werkt-het`, so
             the two heroes carry their photograph in one place and size. -->
        <div class="min-w-0">
          <img
            src="/img/fiets.webp"
            alt="Docent op de fiets in Groningen"
            class="block h-[550px] w-full rounded-panel object-cover object-top"
          >
        </div>
      </div>
    </section>

    <!-- The live rhythm between bands: an 80px strip on the page ground, then
         an 80px strip already in the next band's white. -->
    <div class="h-20" />
    <div class="h-20 bg-white" />

    <section id="pakketten" class="bg-white px-[clamp(16px,4vw,40px)]">
      <!-- The price ladder the campaign pages run, without a campaign's
           offer, and with the pointer to /pakketten that those pages leave out. -->
      <div class="mx-auto max-w-[1008px]">
        <PriceLadder :copy="actieGroningen.priceLadder" />
        <PackageExplainer class="mt-10" />

        <!-- The prices once more as a sentence: the ladder shows them, but a
             search engine or an assistant quoting this page needs them said. -->
        <div class="mt-10 max-w-[728px]">
          <h2 class="mb-2 text-[22px] leading-[44px] tracking-[-0.025em]">{{ pricingAnswer.title }}</h2>
          <p class="text-[15px] leading-[28px]">{{ answer }}</p>
          <NuxtLink
            :to="pricingAnswer.link.to"
            class="mt-3 inline-block border-b-[1.5px] border-ink-900 pb-[3px] text-[15px] font-semibold"
          >
            {{ pricingAnswer.link.label }}&nbsp;&nbsp;→
          </NuxtLink>
        </div>
      </div>
    </section>

    <div class="h-20 bg-white" />

    <section id="zo-werkt-het" class="bg-white px-[clamp(16px,4vw,40px)]">
      <div
        class="mx-auto grid max-w-[1400px] items-stretch gap-[72px] max-desk:grid-cols-1 desk:grid-cols-2"
      >
        <div
          class="min-h-[333px] w-full min-w-0 rounded-block bg-cover bg-center max-desk:aspect-[665/377]"
          style="background-image: url('/img/bord.webp')"
          role="img"
          aria-label="Docent schrijft natuurkundeformules op een schoolbord"
        />
        <div class="min-w-0">
          <h2 class="mb-[22px] text-[32px] leading-[44px] tracking-[-0.025em]">Zo werkt het</h2>
          <CheckList :items="pricingNotes" class="mb-[30px]" />
          <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
            <NuxtLink :to="packageExplainer.link.to" class="btn-primary btn-lg">
              {{ packageExplainer.cta }} <BtnArrow />
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="border-b-[1.5px] border-ink-900/25 py-2 font-display text-[15px] font-bold text-ink-800"
            >
              Neem contact op
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- No spacer here or before the trial block: `StatsBand` carries the
         live 80px on both of its own edges. -->
    <StatsBand />

    <TrialCta />

    <FaqSection />
  </div>
</template>
