<script setup lang="ts">
/**
 * The short proefles form: name, phone, email, consent.
 *
 * Used twice on a landing page — once in the hero, once in TrialCta — so the
 * field ids are namespaced with `useId()` rather than hard-coded.
 *
 * **It does not end in a thank-you.** On the live site this is Gravity Forms
 * form 1, whose confirmation is a redirect to `/aanmelden/` — the block
 * collects the three fields that are most likely to be abandoned halfway
 * through the wizard, and then hands the visitor to the wizard with them
 * already filled in. The answers travel in shared state, not in the query
 * string; see `useLeadHandoff`. Turning
 * that back into a success message would strand every visitor one step short
 * of an actual registration.
 *
 * `/api/lead` mails the office in parallel, for the ones who still don't
 * finish. See "The proefles block" in CLAUDE.md before changing either half.
 */
const props = withDefaults(
  defineProps<{
    /** Where the block sits, mailed to the office as form 1's page field is. */
    source?: string
    /**
     * The same "where", as a stable slug for analytics.
     *
     * Separate from `source` on purpose: that one is prose for a human reading
     * the office mail (`/bijles-wiskunde-groningen/ (hero)`), and slugging it
     * would start a new series in PostHog every time a page is added. This is
     * the closed set the funnel breaks down on.
     */
    positie?: Positie
    /**
     * A campaign key passed on to the wizard as `?actie=…`, so `/aanmelden`
     * can greet the visitor in the campaign's words — see `signupActieCopy`.
     */
    actie?: string
    /** The button's words, for a campaign that offers something else than a proefles. */
    submitLabel?: string
    /** `row` sets the fields and the button side by side from `desk` up. */
    layout?: 'stack' | 'row'
    /** Leaves out the optional privacy checkbox, on a page that links the policy elsewhere. */
    hideConsent?: boolean
  }>(),
  { source: '', positie: 'trial_cta', actie: undefined, submitLabel: 'Proefles claimen', layout: 'stack' },
)

const uid = useId()
const route = useRoute()
const analytics = useAnalytics()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  consent: false,
  // Honeypot — bots fill this, humans never see it.
  website: '',
})

/** Caps on the controls themselves, from the same rules the checks read. */
const LEAD_MAX = maxLengths(LEAD_RULES)

const status = ref<'idle' | 'pending' | 'error'>('idle')
const message = ref('')

/** The body that would be posted, and what `LEAD_RULES` is checked against. */
const payload = () => ({
  name: form.name,
  phone: form.phone,
  email: form.email,
  page: props.source || route.path,
  website: form.website,
})

/*
  Live form 1 requires the name and the phone number and leaves the e-mail
  optional — the reverse of what this form used to ask for. The number is what
  the office rings when somebody drops out of the wizard, so it is the field
  that must not be missing, and the address is the one that can be.
*/
function submit() {
  if (status.value === 'pending') return

  // The privacy box is optional: it is shown, not required. Name and phone
  // are the only answers a submit can't go without.
  if (!form.name.trim() || !form.phone.trim()) {
    status.value = 'error'
    message.value = 'Vul je naam en telefoonnummer in.'
    return
  }

  /*
    Checked against the same `LEAD_RULES` the route parses with — the number so
    that what lands in the query string is one `/aanmelden` will accept (see
    `shared/utils/phone.ts`), and the address because this form checked it
    nowhere at all. A typo there used to 422 the POST, and nobody ever found
    out: the visitor is redirected regardless and the result is ignored, so the
    lead mail the office follows up on simply never arrived.
  */
  const problem = Object.values(checkForm(LEAD_RULES, payload()))[0]

  if (problem) {
    status.value = 'error'
    message.value = problem.kind === 'phone'
      ? 'Vul een geldig telefoonnummer in, bijvoorbeeld 0612345678.'
      : describeProblem(problem)
    return
  }

  status.value = 'pending'
  message.value = ''

  handOff()
}

async function handOff() {
  /*
    Deliberately not awaited before the redirect, and deliberately not allowed
    to stop it. The visitor's next step is the wizard; a mail that didn't leave
    is our problem, and their details reach the wizard either way. `catch`
    swallows rather than reports for the same reason — there is nothing the
    visitor could do about it, and they are already on the next page.
  */
  useSignupDraft().saveLead(payload())

  /*
    Fired here rather than after the POST, for the same reason the POST isn't
    awaited: the visitor is leaving for the wizard and nothing analytics does
    may stand in front of that. So this counts intent — a lead that reached the
    hand-off — not a delivered office mail. `/api/lead` logs its own outcome
    server-side so the gap between the two is measurable; see the note on
    `proeflesAangevraagd` in `useAnalytics.ts`.

    It is before `navigateTo` and not after because `navigateTo` never returns
    to this function.
  */
  analytics.proeflesAangevraagd({
    bron: props.positie,
    emailIngevuld: form.email.trim() !== '',
    honeypot: form.website,
    actie: props.actie,
    contact: { email: form.email, phone: form.phone },
  })

  /*
    The answers go through shared state, never the query string: a URL with a
    name, phone number and e-mail in it is PII in every analytics and ad tag on
    the next page. Only `actie`, a campaign key, rides in the URL. The trailing
    slash is the canonical form — see the SEO section in CLAUDE.md.
  */
  useLeadHandoff().value = {
    name: form.name.trim(),
    phone: normalisePhone(form.phone) ?? form.phone.trim(),
    email: form.email.trim(),
  }

  await navigateTo({
    path: props.actie ? '/aanmelden/actie/' : '/aanmelden/',
    query: props.actie ? { actie: props.actie } : {},
  })
}
</script>

<template>
  <div>
    <!--
      `ph-no-capture` keeps this block out of session replay entirely: rrweb
      records a placeholder of the same size instead of the fields. Blocking
      rather than masking is deliberate — `maskAllInputs` already hides what is
      typed, but a name and a phone number are the whole content of this form,
      and a recording of somebody filling it in has no use that justifies
      holding them. See the note in `app/plugins/posthog.client.ts`.
    -->
    <form class="ph-no-capture flex flex-col gap-3.5" :class="layout === 'row' && 'desk:grid desk:grid-cols-[1fr_1fr_1fr_auto]'" novalidate @submit.prevent="submit">
      <label class="sr-only" :for="`${uid}-name`">Naam</label>
      <input :id="`${uid}-name`" v-model="form.name" :maxlength="LEAD_MAX.name" class="field-input mt-0" type="text" placeholder="Naam" autocomplete="name">

      <label class="sr-only" :for="`${uid}-phone`">Telefoonnummer</label>
      <input :id="`${uid}-phone`" v-model="form.phone" :maxlength="LEAD_MAX.phone" class="field-input mt-0" type="tel" placeholder="Telefoonnummer" autocomplete="tel">

      <label class="sr-only" :for="`${uid}-email`">E-mailadres</label>
      <input :id="`${uid}-email`" v-model="form.email" :maxlength="LEAD_MAX.email" class="field-input mt-0" type="email" placeholder="E-mailadres" autocomplete="email">

      <label v-if="!hideConsent" class="group flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-normal text-ink-700" :class="layout === 'row' && 'desk:order-last desk:col-span-full'">
        <input v-model="form.consent" class="sr-only" type="checkbox">
        <span
          class="mt-px flex h-[18px] w-[18px] flex-none items-center justify-center rounded border-[1.5px] border-field-line bg-white transition group-has-[:checked]:border-accent-500 group-has-[:checked]:bg-accent-400 group-has-[:focus-visible]:outline-2 group-has-[:focus-visible]:outline-offset-2 group-has-[:focus-visible]:outline-accent-500"
        >
          <svg
            class="h-[11px] w-[11px] opacity-0 group-has-[:checked]:opacity-100"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="3.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M4 12l6 6L20 6" />
          </svg>
        </span>
        <span>
          Ik ga akkoord met het
          <NuxtLink to="/privacy" class="underline" @click.stop>privacybeleid</NuxtLink>.
        </span>
      </label>

      <div aria-hidden="true" class="absolute left-[-9999px]">
        <label :for="`${uid}-website`">Laat dit veld leeg</label>
        <input :id="`${uid}-website`" v-model="form.website" type="text" tabindex="-1" autocomplete="off">
      </div>

      <p v-if="status === 'error'" class="text-[12.5px] text-danger" :class="layout === 'row' && 'desk:order-last desk:col-span-full'" role="alert">{{ message }}</p>

      <button
        type="submit"
        class="btn-primary w-full py-[17px] leading-[15px]"
        :disabled="status === 'pending'"
      >
        {{ status === 'pending' ? 'Even geduld…' : submitLabel }}
      </button>
    </form>
  </div>
</template>
