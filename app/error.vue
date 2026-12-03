<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const is404 = computed(() => props.error?.statusCode === 404)
const code = computed(() => String(props.error?.statusCode ?? 500))

useSeoMeta({
  title: computed(() => (is404.value ? "Page not found — Shawny's Fitness" : "Something broke — Shawny's Fitness")),
  robots: 'noindex',
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="err">
    <AppHeader />
    <main class="err__main">
      <div class="container err__inner">
        <span class="eyebrow">Error {{ code }}</span>
        <p class="err__code" aria-hidden="true">{{ code }}</p>
        <h1 class="err__title">
          <template v-if="is404">This rep <span class="swipe">doesn't exist</span></template>
          <template v-else>Something <span class="swipe">broke</span></template>
        </h1>
        <p class="err__copy">
          <template v-if="is404">
            The page you're after moved, changed names, or never made it off the rack.
          </template>
          <template v-else>
            Our end dropped the weight. Try again in a moment.
          </template>
        </p>
        <div class="err__actions">
          <button class="btn" type="button" @click="goHome">
            <UIcon name="i-lucide-arrow-left" />
            Back to home
          </button>
          <NuxtLink class="btn btn--ghost" to="/membership">See memberships</NuxtLink>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.err { display: flex; flex-direction: column; min-height: 100vh; }
.err__main { flex: 1; display: flex; align-items: center; padding-block: var(--space-section); }

.err__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.err__code {
  font-family: var(--font-heading);
  font-size: var(--fs-mega);
  line-height: 0.8;
  color: transparent;
  -webkit-text-stroke: 2px var(--color-line-strong);
  text-stroke: 2px var(--color-line-strong);
  margin-block: -0.1em 0.2em;
  user-select: none;
}

.err__title { line-height: 0.95; }
.err__copy { color: var(--color-muted); font-size: var(--fs-lead); }

.err__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}
</style>
