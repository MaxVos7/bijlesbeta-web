<script setup lang="ts">
import { contact, werkenBij } from '~/data/site'

useSeo({
  title: 'Docent worden',
  description:
    'Ben jij RUG student en wil je Bijles geven in Groningen? Bij Bijles Bèta geven we bijles in Wiskunde, Natuurkunde en Scheikunde.',
})
</script>

<template>
  <div>
    <!--
      Hero. It used to open on the deep ink band, measured off post-45.css; it
      now sits on the page's own parchment like every other page, so the copy
      takes the ink tones and the CTA is the ordinary amber one. The geometry
      is unchanged: a 1100px band split 50/50 on a 100px gutter.
    -->
    <section id="top" class="px-[clamp(16px,4vw,40px)]">
      <div
        class="mx-auto grid max-w-[1100px] gap-5 pb-20 md:grid-cols-2 md:gap-[100px] md:pb-0"
      >
        <div class="flex min-w-0 flex-col justify-center pt-[52px] md:pb-[92px]">
          <RatingLine />

          <h1 class="mt-4 mb-1 text-[26px] leading-[1.2] md:text-[32px] md:leading-[44px]">
            {{ werkenBij.hero.title }}
          </h1>
          <p class="max-w-[46ch] text-[16px] leading-[28px] text-pretty">
            {{ werkenBij.hero.intro }}
          </p>

          <CheckList :items="werkenBij.hero.promises" class="mt-3 mb-6" />

          <a href="#aanmelden" class="btn-primary btn-lg self-start">
            {{ werkenBij.hero.cta }} <BtnArrow />
          </a>
        </div>

        <div class="flex min-w-0 flex-col justify-center">
          <img
            :src="werkenBij.hero.image"
            :alt="werkenBij.hero.imageAlt"
            class="mx-auto block h-auto w-full max-w-[474px] rounded-panel md:max-h-[510px]"
            width="474"
            height="510"
          >
        </div>
      </div>
    </section>

    <!-- Perks. One white band carries this and the requirements below it. -->
    <section class="bg-white px-5 pt-20 md:px-10">
      <div class="mx-auto max-w-[1400px] md:px-9">
        <div class="mb-8 flex flex-col gap-2 text-center">
          <p class="kicker text-[19px]">{{ werkenBij.perksIntro.kicker }}</p>
          <h2 class="text-[28px] leading-[44px] tracking-[-0.025em]">
            {{ werkenBij.perksIntro.title }}
          </h2>
        </div>

        <div class="grid grid-cols-2 gap-3 desk:grid-cols-4">
          <div
            v-for="perk in werkenBij.perks"
            :key="perk.title"
            class="flex flex-col gap-5 rounded-tile border border-ink-900/10 p-3 md:p-6"
          >
            <img
              :src="`/img/feature-${perk.icon}.svg`"
              alt=""
              aria-hidden="true"
              class="block h-[50px] w-[50px] self-start object-contain object-left"
            >
            <div>
              <h3 class="mb-2.5 text-[16px] leading-[26px] tracking-[-0.01em] md:text-[19px]">
                {{ perk.title }}
              </h3>
              <p class="text-[13px] leading-[1.5] text-ink-600">{{ perk.body }}</p>
            </div>
          </div>
        </div>

        <p class="mt-4 text-center desk:mt-8">
          <NuxtLink
            :to="werkenBij.perksLink.to"
            class="border-b-[1.5px] border-ink-900 pb-[3px] font-display text-[15px] font-bold"
          >
            {{ werkenBij.perksLink.label }}&nbsp;&nbsp;→
          </NuxtLink>
        </p>
      </div>
    </section>

    <!--
      Requirements. All three cards carry a photo on the live site, so they line
      up on their own — the card is a 12px surface with a 12px inset frame
      around a 176px-tall crop.
    -->
    <section class="bg-white px-5 py-20 md:px-10">
      <div class="mx-auto max-w-[1400px]">
        <div class="mb-5 text-center">
          <p class="kicker">{{ werkenBij.requirementsIntro.kicker }}</p>
          <h2 class="text-[28px] leading-[44px] tracking-[-0.025em]">
            {{ werkenBij.requirementsIntro.title }}
          </h2>
        </div>

        <div class="grid gap-3 md:grid-cols-3">
          <article
            v-for="(requirement, index) in werkenBij.requirements"
            :key="requirement.title"
            class="flex flex-col gap-4 rounded-block border border-line-ink bg-white p-3"
          >
            <img
              :src="requirement.image"
              :alt="requirement.alt ?? ''"
              class="block h-[176px] w-full rounded-field object-cover object-center"
              loading="lazy"
            >
            <div class="flex flex-1 flex-col items-start gap-2 px-3 pb-3">
              <span
                class="mb-[5px] inline-block rounded-btn bg-accent-500 px-2.5 py-1 font-display text-[15px] font-bold text-ink-900"
              >
                {{ index + 1 }}.
              </span>
              <h3 class="text-[19px] leading-[20px] tracking-[-0.01em]">{{ requirement.title }}</h3>
              <p class="text-[15px] leading-[28px] text-ink-800 text-pretty">
                {{ requirement.body }}
              </p>
            </div>
          </article>
        </div>
        <p class="mt-7 text-center font-display text-[17px] leading-[26px] font-bold">
          {{ werkenBij.requirementsIntro.note }}
        </p>
      </div>
    </section>

    <!--
      Apply. The live band runs on parchment and splits 34/66 with a 63px
      gutter — the copy column is the narrow one.
    -->
    <section
      id="aanmelden"
      class="scroll-mt-24 bg-parchment px-5 py-20 md:px-10"
    >
      <div
        class="mx-auto grid max-w-[1100px] items-start gap-10 md:grid-cols-[34fr_66fr] md:gap-[63px]"
      >
        <div class="flex min-w-0 flex-col py-9">
          <p class="kicker mb-2 text-[19px]">{{ werkenBij.apply.kicker }}</p>
          <h2 class="mb-2 text-[26px] leading-[1.2] tracking-[-0.03em] md:text-[32px] md:leading-[44px]">
            {{ werkenBij.apply.title }}
          </h2>
          <p class="max-w-[44ch] text-[14px] leading-[1.75] text-ink-600 text-pretty">
            {{ werkenBij.apply.body }}
          </p>

          <h3 class="mt-6 mb-2.5 text-[19px] leading-[26px] tracking-[-0.01em]">
            {{ werkenBij.apply.reasonsTitle }}
          </h3>
          <CheckList :items="werkenBij.apply.reasons" />

          <p class="mt-4 text-[15px] leading-[28px]">
            {{ werkenBij.utrecht.text }}
            <NuxtLink :to="werkenBij.utrecht.to" class="border-b-[1.5px] border-ink-900 font-semibold">{{ werkenBij.utrecht.label }}</NuxtLink>.
          </p>

          <a
            :href="contact.emailHref"
            class="mt-6 inline-flex items-center gap-3 self-start text-[17px] font-semibold text-ink-900 hover:text-accent-500"
          >
            <span
              class="inline-flex h-8 w-8 flex-none items-center justify-center rounded-field bg-accent-500/15 p-2"
            >
              <svg
                class="h-4 w-4 text-accent-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            {{ contact.email }}
          </a>
        </div>

        <ApplicationForm />
      </div>
    </section>
  </div>
</template>
