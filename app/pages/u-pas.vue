<script setup lang="ts">
import { uPas } from '~/data/site'

/**
 * For visitors with a U-pas (gemeente Utrecht): their tegoed can pay for
 * bijles at Utrecht Science Park. Kept short on purpose — a hero, three
 * steps and the proefles block. Not measured against anything; it borrows
 * the hero of `/zo-werkt-het` and the step cards of the same page.
 */
useSeo({
  title: uPas.seoTitle,
  description: uPas.seoDescription,
})
</script>

<template>
  <div>
    <section class="px-[clamp(16px,4vw,40px)] pt-9 pb-[43px]">
      <div class="mx-auto grid max-w-[1100px] items-center gap-x-[63px] gap-y-8 md:grid-cols-2">
        <div class="min-w-0 py-9 max-md:py-2">
          <p class="kicker mb-3">{{ uPas.hero.kicker }}</p>
          <h1 class="mb-4 text-[26px] leading-[44px] md:text-[32px]">{{ uPas.hero.title }}</h1>
          <p class="mb-6 text-base leading-[28px] text-ink-700">{{ uPas.hero.intro }}</p>

          <CheckList :items="uPas.hero.promises" class="mb-9" />

          <NuxtLink to="/aanmelden" class="btn-primary btn-lg mb-3">
            {{ uPas.hero.cta }} <BtnArrow />
          </NuxtLink>
          <CtaNote />
        </div>

        <div class="min-w-0">
          <img
            src="/img/uitleg-b.webp"
            :alt="uPas.hero.imageAlt"
            class="block h-[350px] w-full rounded-panel object-cover object-center md:h-[450px]"
            fetchpriority="high"
          >
        </div>
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,40px)] pt-20 pb-8">
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-3 text-center">{{ uPas.steps.kicker }}</p>
        <h2 class="mb-8 text-center text-[28px] leading-[44px] tracking-[-0.025em]">
          {{ uPas.steps.title }}
        </h2>

        <ol class="grid list-none gap-3 p-0 md:grid-cols-3">
          <li
            v-for="(step, index) in uPas.steps.items"
            :key="step.title"
            class="rounded-tile border border-line-ink p-6 max-md:p-4"
          >
            <p class="kicker mb-2.5">{{ index + 1 }}</p>
            <h3 class="mb-2.5 text-[19px] leading-[26px]">{{ step.title }}</h3>
            <p class="text-[15px] leading-[28px]">{{ step.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <TrialCta />
  </div>
</template>
