<script setup lang="ts">
import { laatstePlekkenUtrecht as page } from '~/data/laatste-plekken-utrecht'

/**
 * The Utrecht campaign for the weeks before the high season: `/actie-groningen`'s
 * copy and section order, moved to Utrecht, plus the urgency — a handful of
 * places left, and a docent guaranteed for whoever signs up now. The page
 * itself is `UtrechtCampaign`, shared with `/openingsactie-utrecht`.
 *
 * Out of the index and out of the sitemap, like that one: it is a temporary
 * offer, and its Utrecht copy shouldn't compete with
 * `/bijles-aan-huis-utrecht/` in search.
 */
definePageMeta({ layout: 'bare' })

useSeo({
  title: page.seoTitle,
  description: page.seoDescription,
})
useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
</script>

<template>
  <UtrechtCampaign :page="page" reviews-below-steps />
</template>
