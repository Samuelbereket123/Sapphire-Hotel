export function usePrefersReducedMotion() {
  const prefersReduced = ref(false)

  if (import.meta.client) {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReduced.value = query.matches
    query.addEventListener('change', (event) => {
      prefersReduced.value = event.matches
    })
  }

  return prefersReduced
}
