/**
 * Shared "the intro loader is still up" flag.
 *
 * The flag has to live in state (not a raw classList toggle) because app.vue
 * renders it through useHead. unhead re-applies htmlAttrs on every route
 * change, so a class removed straight from the DOM comes back on the next
 * navigation and hides the whole page.
 */
export const useSiteLoading = () => useState<boolean>('site-loading', () => true)
