<script setup lang="ts">
import { bijlesInGroningenFor, campaignKey } from '~/data/bijles-in-groningen'
import { contact, cookieConsent, tagline } from '~/data/site'

/**
 * The Groningen campaign: the first week free, and the first lesson paid back
 * when it disappoints. A page of its own rather than the `UtrechtCampaign`
 * template, because it sells without a proefles — see the data file.
 *
 * For ad traffic, so on the `bare` layout with its own header and footer and
 * no navigation, and out of the index and the sitemap so it doesn't compete
 * with `/bijles-aan-huis-groningen/`.
 */
definePageMeta({ layout: 'bare' })

/** An ad's `?vak=` narrows the copy to its subject. */
const vak = useVak()
const page = computed(() => bijlesInGroningenFor(vak.value))

useSeo({
  title: () => page.value.seoTitle,
  description: () => page.value.seoDescription,
})
useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })

// Six faces from the live roster, leaving out the docenten who say they are in Utrecht.
const { data: tutors } = await useFetch('/api/docenten', {
  key: 'docenten-groningen',
  transform: (list) =>
    list
      .filter((tutor) => tutor.study && ![tutor.study, ...tutor.bio].join(' ').includes('Utrecht'))
      .slice(0, 6)
      .map(({ slug, name, study, photo }) => ({ slug, name: tutorFirstName(name), study, photo })),
  default: () => [],
})

const route = useRoute()
const analytics = useAnalytics()
const { reopen, level, open: consentOpen } = useCookieConsent()
const squircle = useId()

/* The phone's bar at the foot: only once a cookie choice is made, and never
   while one of the two forms it points at is on screen. */
const topForm = ref<HTMLElement>()
const closingForm = ref<HTMLElement>()
const pastTop = ref(false)
const closingInView = ref(false)
const showBar = computed(() => level.value !== null && !consentOpen.value && pastTop.value && !closingInView.value)

let observer: IntersectionObserver | undefined
onMounted(() => {
  if (!topForm.value || !closingForm.value) return
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === topForm.value) pastTop.value = !entry.isIntersecting && entry.boundingClientRect.top < 0
      else closingInView.value = entry.isIntersecting
    }
  })
  observer.observe(topForm.value)
  observer.observe(closingForm.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div>
    <svg class="absolute h-0 w-0" aria-hidden="true">
      <clipPath :id="squircle" clipPathUnits="objectBoundingBox">
        <path d="M.5 0C.9 0 1 .1 1 .5S.9 1 .5 1 0 .9 0 .5.1 0 .5 0Z" />
      </clipPath>
    </svg>

    <p class="bg-ink-900 px-4 py-2.5 text-center font-display text-[14px] leading-[20px] font-bold text-balance text-white">{{ page.urgency }}</p>

    <div class="px-[clamp(12px,3vw,40px)] pt-[clamp(12px,2vw,24px)]">
      <header class="mx-auto flex max-w-[1400px] items-center justify-between gap-3 rounded-block bg-white px-[clamp(14px,2vw,24px)] py-3.5 shadow-panel">
        <NuxtLink to="/" class="block" aria-label="Bijles Bèta — naar de homepage">
          <img src="/logo.svg" alt="Bijles Bèta" width="142" height="56" class="block h-[clamp(32px,4vw,48px)] w-auto">
        </NuxtLink>
        <div class="flex items-center gap-6">
          <a
            :href="contact.phoneHref"
            class="hidden font-display text-[15px] font-bold text-ink-900 md:inline"
            @click="analytics.telefoonGeklikt({ positie: 'header', actie: campaignKey })"
          >{{ contact.phone }}</a>
          <a href="#aanmelden" class="btn-primary max-md:px-3.5 max-md:text-[13px]">{{ page.cta }}</a>
        </div>
      </header>
    </div>

    <!-- Hero: the offer is the headline. -->
    <section class="px-[clamp(16px,4vw,40px)] pt-[clamp(32px,5vw,64px)]">
      <div class="mx-auto grid max-w-[1100px] items-center gap-[clamp(32px,5vw,72px)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div class="min-w-0">
          <RatingLine class="mb-5" />
          <h1 class="mb-5 text-[clamp(30px,3.6vw,42px)] leading-[1.25] tracking-[-0.03em]">
            {{ page.hero.title.before }}<mark class="rounded-btn bg-brand-500 box-decoration-clone px-2 text-ink-900">{{ page.hero.title.highlight }}</mark>
          </h1>
          <p class="mb-6 max-w-[48ch] text-base leading-[28px]">{{ page.hero.body }}</p>
          <CheckList :items="page.hero.points" class="mb-7" />
          <a href="#aanmelden" class="btn-primary btn-lg md:hidden">{{ page.cta }} <BtnArrow /></a>
        </div>

        <div class="relative mx-auto w-full max-w-[300px] min-w-0 md:max-w-[440px]">
          <img
            :src="page.hero.image"
            :alt="page.hero.imageAlt"
            fetchpriority="high"
            class="block h-auto w-full"
          >
          <div class="absolute -bottom-3 left-0 rounded-block bg-white px-5 py-4 shadow-float md:bottom-6 md:-left-10">
            <p class="text-[13px] leading-[19.5px] text-ink-700">{{ page.hero.ticket.label }}</p>
            <p class="font-display text-[22px] leading-[30px] font-bold">{{ page.hero.ticket.value }}</p>
            <p class="text-[13px] leading-[19.5px] font-semibold">{{ page.hero.ticket.note }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- The form, half over the white band below it. -->
    <div class="relative z-10 mt-[clamp(40px,5vw,56px)] bg-linear-to-b from-parchment from-50% to-white to-50% px-[clamp(12px,4vw,40px)]">
      <div id="aanmelden" ref="topForm" class="mx-auto max-w-[1100px] scroll-mt-6 rounded-block bg-white p-[clamp(20px,3vw,32px)] shadow-panel">
        <h2 class="mb-1 text-[22px] leading-[30px]">{{ page.form.title }}</h2>
        <p class="mb-5 text-[15px] leading-[22.5px] text-ink-700">{{ page.form.body }}</p>
        <LeadForm :source="`${route.path} (hero)`" positie="hero" :actie="campaignKey" :submit-label="page.cta" layout="row" hide-consent />
      </div>
    </div>

    <!-- The pain, then the turn: the crosses and the check are the comparison table's pair. -->
    <section class="bg-white px-[clamp(16px,4vw,40px)] pt-[clamp(56px,7vw,88px)] pb-[clamp(64px,8vw,104px)]">
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-3">{{ page.pain.kicker }}</p>
        <h2 class="mb-[clamp(28px,4vw,44px)] max-w-[26ch] text-[clamp(26px,3vw,32px)] leading-[1.3] tracking-[-0.025em]">{{ page.pain.title }}</h2>

        <ul class="mb-3 grid gap-3 md:grid-cols-3">
          <li v-for="item in page.pain.items" :key="item.title" class="rounded-block border border-line-ink p-[clamp(20px,2.4vw,28px)]">
            <span class="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-danger/10 text-danger" aria-hidden="true">
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </span>
            <h3 class="mb-2 text-[19px] leading-[26px]">{{ item.title }}</h3>
            <p class="text-[15px] leading-[26px]">{{ item.body }}</p>
          </li>
        </ul>

        <div class="flex flex-col gap-6 rounded-block bg-brand-500 p-[clamp(20px,3vw,36px)] md:flex-row md:items-center md:justify-between">
          <div class="flex min-w-0 items-start gap-4">
            <span class="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-white text-success-500" aria-hidden="true">
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l6 6L20 6" /></svg>
            </span>
            <div class="min-w-0">
              <h3 class="mb-1.5 text-[22px] leading-[30px] text-ink-900">{{ page.pain.turnTitle }}</h3>
              <p class="max-w-[62ch] text-[15px] leading-[26px] text-ink-900">{{ page.pain.turnBody }}</p>
            </div>
          </div>
          <a href="#aanmelden" class="btn btn-lg flex-none self-start bg-ink-900 text-white hover:bg-white hover:text-ink-900 md:self-center">{{ page.cta }} <BtnArrow /></a>
        </div>
      </div>
    </section>

    <!-- Parents in their own words. -->
    <section class="px-[clamp(16px,4vw,40px)] py-[clamp(64px,8vw,104px)]">
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-3">{{ page.parents.kicker }}</p>
        <h2 class="mb-[clamp(28px,4vw,44px)] max-w-[24ch] text-[clamp(24px,2.6vw,28px)] leading-[1.3] tracking-[-0.025em]">{{ page.parents.title }}</h2>

        <div class="grid gap-3 md:grid-cols-2">
          <figure class="flex flex-col overflow-hidden rounded-block bg-brand-500 md:row-span-2">
            <img :src="page.parents.image" :alt="page.parents.imageAlt" loading="lazy" class="block h-[clamp(180px,22vw,260px)] w-full object-cover">
            <div class="flex flex-1 flex-col justify-between gap-6 p-[clamp(20px,3vw,36px)]">
              <blockquote class="font-display text-[clamp(19px,2vw,22px)] leading-[1.5] font-bold text-ink-900">“{{ page.parents.lead.quote }}”</blockquote>
              <figcaption class="text-[13px] leading-[19.5px]"><strong class="block text-[15px]">{{ page.parents.lead.author }}</strong>{{ page.parents.lead.affiliation }}</figcaption>
            </div>
          </figure>
          <figure v-for="item in page.parents.others" :key="item.author" class="flex flex-col justify-between gap-6 rounded-block bg-white p-[clamp(20px,3vw,36px)]">
            <blockquote class="font-display text-[17px] leading-[1.6] font-bold">“{{ item.quote }}”</blockquote>
            <figcaption class="text-[13px] leading-[19.5px] text-ink-700"><strong class="block text-[15px] text-ink-800">{{ item.author }}</strong>{{ item.affiliation }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,24px)] py-[clamp(64px,8vw,104px)]">
      <PriceLadder :copy="page.priceLadder" href="#aanmelden" :actie="campaignKey" class="mx-auto max-w-[1008px]" />
    </section>

    <!-- The guarantee, with the logo's bracket drawn large behind it. -->
    <section class="relative isolate overflow-hidden bg-ink-900 px-[clamp(16px,4vw,40px)] py-[clamp(64px,8vw,104px)] text-white">
      <svg class="absolute -top-[12%] left-[calc(50%+570px)] -z-10 h-[130%] text-white/[0.08]" viewBox="9 4 35 43" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M34.68,5.39 11,7.46a18.66,18.66,0,0,1,1.81,8.14,20,20,0,0,1-.66,5.13,21.23,21.23,0,0,1-2.4,5.73,17.42,17.42,0,0,1,2.4,5.31,18.65,18.65,0,0,1,.67,5A20.79,20.79,0,0,1,11,45.27l30.26-2.65a20.63,20.63,0,0,0,1.84-8.49,18.33,18.33,0,0,0-3.07-10.32A21,21,0,0,0,43.12,13v-.09a7.55,7.55,0,0,0-8.44-7.47Z" />
      </svg>
      <div class="mx-auto grid max-w-[1100px] items-center gap-[clamp(36px,6vw,80px)] md:grid-cols-2">
        <div class="min-w-0">
          <p class="kicker mb-4">{{ page.guarantee.kicker }}</p>
          <h2 class="mb-5 text-[clamp(26px,3vw,32px)] leading-[1.3] tracking-[-0.025em] text-white">
            {{ page.guarantee.title.before }}<span class="text-brand-500">{{ page.guarantee.title.highlight }}</span>
          </h2>
          <p class="max-w-[46ch] text-[15px] leading-[28px] text-white/85">{{ page.guarantee.body }}</p>
        </div>
        <ol class="min-w-0">
          <li v-for="(step, i) in page.guarantee.steps" :key="step.title" class="relative flex gap-5 pb-8 last:pb-0">
            <span v-if="i < page.guarantee.steps.length - 1" class="absolute top-10 bottom-0 left-5 w-px bg-white/20" aria-hidden="true" />
            <span class="relative flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-500 font-display text-[17px] font-bold text-ink-900" aria-hidden="true">{{ i + 1 }}</span>
            <div class="min-w-0 pt-1.5">
              <h3 class="mb-1 text-[19px] leading-[26px] text-white">{{ step.title }}</h3>
              <p class="text-[15px] leading-[24px] text-white/85">{{ step.body }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="bg-white px-[clamp(16px,4vw,40px)] pt-[clamp(64px,8vw,104px)] pb-[clamp(56px,7vw,88px)]">
      <div class="mx-auto max-w-[1100px]">
        <p class="kicker mb-3">{{ page.steps.kicker }}</p>
        <h2 class="mb-[clamp(28px,4vw,44px)] text-[clamp(24px,2.6vw,28px)] leading-[1.3] tracking-[-0.025em]">{{ page.steps.title }}</h2>
        <ol class="grid gap-x-8 gap-y-9 sm:grid-cols-2 desk:grid-cols-4">
          <li v-for="(step, i) in page.steps.items" :key="step.title" class="border-t-2 border-brand-500 pt-5">
            <div class="mb-4 flex items-center justify-between">
              <span class="font-display text-[28px] leading-none font-bold" aria-hidden="true">{{ i + 1 }}</span>
              <img :src="step.icon" alt="" loading="lazy" class="h-[46px] w-[46px] object-contain">
            </div>
            <h3 class="mb-2 text-[19px] leading-[26px]">{{ step.title }}</h3>
            <p class="text-[15px] leading-[24px]">{{ step.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Faces in the boards' squircle. No links: this page keeps visitors on it. -->
    <section class="bg-white px-[clamp(16px,4vw,40px)] pb-[clamp(64px,8vw,104px)]">
      <div class="mx-auto max-w-[1100px] rounded-block bg-linen p-[clamp(20px,4vw,48px)]">
        <div class="mb-9 grid gap-x-12 gap-y-3 md:grid-cols-2 md:items-end">
          <div>
            <p class="kicker mb-3">{{ page.team.kicker }}</p>
            <h2 class="text-[clamp(24px,2.6vw,28px)] leading-[1.3] tracking-[-0.025em] text-balance">{{ page.team.title }}</h2>
          </div>
          <p class="text-[15px] leading-[28px]">{{ page.team.body }}</p>
        </div>
        <ul v-if="tutors.length" class="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 desk:grid-cols-6">
          <li v-for="tutor in tutors" :key="tutor.slug" class="min-w-0 text-center">
            <span class="mx-auto mb-3 block aspect-square w-full max-w-[132px] [filter:drop-shadow(0_4px_14px_rgb(0_0_0/0.2))]">
              <span class="block h-full w-full bg-white p-1" :style="{ clipPath: `url(#${squircle})` }">
                <img :src="tutor.photo" :alt="tutor.name" loading="lazy" class="block h-full w-full object-cover" :style="{ clipPath: `url(#${squircle})` }">
              </span>
            </span>
            <p class="font-display text-[15px] leading-[22.5px] font-bold">{{ tutor.name }}</p>
            <p class="text-[13px] leading-[18px] text-ink-700 [overflow-wrap:anywhere] hyphens-auto">{{ tutor.study }}</p>
          </li>
        </ul>
      </div>
    </section>

    <FaqSection :items="page.faqs" contact-link="whatsapp" :actie="campaignKey" class="!pt-[clamp(56px,7vw,88px)]" />

    <!-- The second form, on the amber the offer has worn all the way down. -->
    <section ref="closingForm" class="bg-brand-500 px-[clamp(16px,4vw,40px)] py-[clamp(56px,7vw,88px)]">
      <div class="mx-auto max-w-[1100px]">
        <h2 class="mb-2 text-center text-[clamp(26px,3vw,32px)] leading-[1.3] tracking-[-0.025em] text-ink-900">{{ page.closing.title }}</h2>
        <p class="mb-8 text-center text-base leading-[28px] text-ink-900">{{ page.closing.body }}</p>
        <LeadForm :source="`${route.path} (onderaan)`" :actie="campaignKey" :submit-label="page.cta" layout="row" hide-consent class="rounded-block bg-white p-[clamp(20px,3vw,32px)]" />
        <div class="mt-8 flex items-center justify-center gap-4">
          <ContactPortrait size="sm" />
          <p class="min-w-0 text-[15px] leading-[24px] text-ink-900">
            {{ page.closing.contact }}
            <a
              :href="contact.whatsappHref"
              rel="noopener"
              class="font-bold whitespace-nowrap underline hover:text-ink-900"
              @click="analytics.whatsappGeklikt({ positie: 'trial_cta', actie: campaignKey })"
            >{{ page.closing.whatsapp }}</a>
          </p>
        </div>
      </div>
    </section>

    <!-- Contact only, and the way back to the cookie banner. -->
    <footer class="bg-white px-[clamp(16px,4vw,40px)] py-12 text-[15px] leading-[24px]">
      <div class="mx-auto flex max-w-[1100px] flex-wrap items-start justify-between gap-8">
        <div>
          <img src="/logo.svg" alt="Bijles Bèta" width="142" height="56" class="mb-3 block h-12 w-auto">
          <p class="font-display font-bold">{{ tagline }}</p>
        </div>
        <address class="not-italic">
          <a :href="contact.phoneHref" class="font-semibold" @click="analytics.telefoonGeklikt({ positie: 'footer', actie: campaignKey })">{{ contact.phone }}</a><br>
          <a :href="contact.emailHref" class="font-semibold">{{ contact.email }}</a><br>
          {{ contact.address.street }}, {{ contact.address.postalCode }} {{ contact.address.city }}
        </address>
        <div>
          <p v-for="row in contact.openingHoursRows" :key="row.days">{{ row.days }} {{ row.hours }}</p>
          <p class="mt-2 flex gap-5 text-[13px] text-ink-700">
            <NuxtLink to="/privacy" class="underline">Privacy</NuxtLink>
            <button type="button" class="cursor-pointer underline" @click="reopen">{{ cookieConsent.manageLabel }}</button>
          </p>
        </div>
      </div>
    </footer>

    <!-- Room for the bar below, so it never covers the end of the footer. -->
    <div class="h-[76px] bg-white md:hidden" aria-hidden="true" />

    <Transition
      enter-from-class="translate-y-full"
      enter-active-class="transition-transform duration-300 ease-out"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="showBar"
        class="fixed inset-x-0 bottom-0 z-[900] flex items-center justify-between gap-3 border-t border-line-ink bg-white px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-float md:hidden"
      >
        <p class="min-w-0 font-display text-[14px] leading-[18px] font-bold">{{ page.stickyBar }}</p>
        <a href="#aanmelden" class="btn-primary shrink-0">{{ page.cta }}</a>
      </div>
    </Transition>
  </div>
</template>
