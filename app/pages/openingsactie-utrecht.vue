<script setup lang="ts">
import { openingsactieUtrecht as page } from '~/data/openingsactie-utrecht'

/**
 * The opening campaign for Utrecht ("Openingsactie Utrecht"), from the Claude
 * Design handoff `Actie Utrecht.dc.html`. The page itself is `UtrechtCampaign`.
 *
 * Out of the index and out of the sitemap: it is a temporary offer, and its
 * Utrecht copy shouldn't compete with `/bijles-aan-huis-utrecht/` in search.
 */
definePageMeta({ layout: 'bare' })

useSeo({
  title: page.seoTitle,
  description: page.seoDescription,
})
useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
</script>

<template>
  <UtrechtCampaign :page="page" />
</template>
