<script setup lang="ts">
// Hide page from the very first server-rendered paint so the homepage never
// flashes before the loader. AppLoader flips this flag when it leaves.
const siteLoading = useSiteLoading()

useHead({
  htmlAttrs: { class: computed(() => (siteLoading.value ? 'site-loading' : '')) },
  // No-JS fallback: the loader never runs, so reveal the page.
  noscript: [{ children: '<style>.site-shell{opacity:1 !important}</style>' }],
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <ClientOnly>
      <AppLoader />
    </ClientOnly>
    <div class="site-shell">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </div>
  </div>
</template>
