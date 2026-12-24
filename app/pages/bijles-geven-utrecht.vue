<script setup lang="ts">
import { bijlesGevenUtrecht as page } from '~/data/bijles-geven-utrecht'

/*
  For bèta students who want to give bijles in Utrecht. A page file beside
  `bijles-[slug].vue`, whose pattern it also matches: the static route wins,
  so a landing with the slug `geven-utrecht` would never render.

  The form is `/docent-worden`'s own, confirmation page included.
*/
useSeo({
  title: page.seoTitle,
  description: page.seoDescription,
})
</script>

<template>
  <div>
    <section class="px-[clamp(16px,4vw,40px)]">
      <div class="mx-auto grid max-w-[1100px] items-center gap-8 pt-10 pb-16 md:grid-cols-2 md:gap-16 md:pt-[52px] md:pb-20">
        <div class="min-w-0">
          <RatingLine />
          <h1 class="mt-4 mb-1 text-[26px] leading-[1.2] md:text-[32px] md:leading-[44px]">{{ page.hero.title }}</h1>
          <p class="max-w-[46ch] text-[16px] leading-[28px] text-pretty">{{ page.hero.intro }}</p>
          <CheckList :items="page.hero.promises" class="mt-3 mb-6" />
          <a href="#aanmelden" class="btn-primary btn-lg">{{ page.hero.cta }} <BtnArrow /></a>
        </div>
        <img
          :src="page.hero.image"
          :alt="page.hero.imageAlt"
          class="block h-[clamp(240px,34vw,420px)] w-full min-w-0 rounded-panel object-cover"
        >
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,40px)] py-20">
      <div class="mx-auto max-w-[728px]">
        <p class="kicker mb-2">{{ page.about.kicker }}</p>
        <h2 class="mb-3 text-[28px] leading-[1.3] tracking-[-0.025em] md:leading-[44px]">{{ page.about.title }}</h2>
        <p
          v-for="(paragraph, index) in page.about.paragraphs"
          :key="index"
          class="mb-4 text-[15px] leading-[28px] last:mb-0"
        >
          <template v-for="(segment, segIndex) in paragraph" :key="segIndex">
            <NuxtLink v-if="segment.to" :to="segment.to" class="border-b-[1.5px] border-ink-900 font-semibold">{{ segment.text }}</NuxtLink>
            <template v-else>{{ segment.text }}</template>
          </template>
        </p>
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,40px)] pb-20">
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-2">{{ page.lesson.kicker }}</p>
        <h2 class="mb-5 text-[28px] leading-[1.3] tracking-[-0.025em] md:leading-[44px]">{{ page.lesson.title }}</h2>
        <dl class="grid gap-3 md:grid-cols-2">
          <div v-for="item in page.lesson.items" :key="item.title" class="rounded-card border border-line-ink p-6">
            <dt class="mb-2 font-display text-[19px] leading-[26px] font-bold">{{ item.title }}</dt>
            <dd class="text-[15px] leading-[28px]">{{ item.body }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="bg-sand px-[clamp(16px,4vw,40px)] py-20">
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-2">{{ page.steps.kicker }}</p>
        <h2 class="mb-6 text-[28px] leading-[1.3] tracking-[-0.025em] md:leading-[44px]">{{ page.steps.title }}</h2>
        <ol class="grid list-none gap-8 p-0 md:grid-cols-3">
          <li v-for="(item, index) in page.steps.items" :key="item.title">
            <span class="mb-3 inline-block rounded-btn bg-accent-500 px-2.5 py-1 font-display text-[15px] font-bold text-ink-900">{{ index + 1 }}.</span>
            <h3 class="mb-2 text-[19px] leading-[26px] tracking-[-0.01em]">{{ item.title }}</h3>
            <p class="text-[15px] leading-[28px]">{{ item.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="aanmelden" class="scroll-mt-24 px-[clamp(16px,4vw,40px)] pt-20 pb-8">
      <div class="mx-auto grid max-w-[1100px] items-start gap-10 md:grid-cols-[34fr_66fr] md:gap-[63px]">
        <div class="min-w-0 md:py-9">
          <p class="kicker mb-2">{{ page.apply.kicker }}</p>
          <h2 class="mb-3 text-[26px] leading-[1.25] tracking-[-0.025em] md:text-[28px]">{{ page.apply.title }}</h2>
          <p class="text-[15px] leading-[28px]">{{ page.apply.body }}</p>
          <p class="mt-4 text-[15px] leading-[28px]">
            {{ page.apply.general.text }}
            <NuxtLink :to="page.apply.general.to" class="border-b-[1.5px] border-ink-900 font-semibold">{{ page.apply.general.label }}</NuxtLink>.
          </p>
        </div>
        <ApplicationForm />
      </div>
    </section>

    <FaqSection :items="page.faqs" />
  </div>
</template>
