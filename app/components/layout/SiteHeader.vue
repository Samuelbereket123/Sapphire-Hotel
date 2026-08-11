<script setup lang="ts">
const scrolled = ref(false)
const mobileOpen = ref(false)
const route = useRoute()

const isHome = computed(() => route.path === '/')

function onScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(
  () => route.path,
  () => {
    mobileOpen.value = false
  }
)

const navLinks = [
  { label: 'Rooms', to: '/rooms' },
  { label: 'Dining', to: '/#experience' },
  { label: 'Amenities', to: '/#amenities' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Contact', to: '/#contact' }
]

const isDark = computed(() => isHome.value && !scrolled.value)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-500"
    :class="scrolled || !isHome ? 'bg-ivory/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(36,31,26,0.08)]' : 'bg-gradient-to-b from-ink/60 via-ink/25 to-transparent'"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
      <NuxtLink to="/" class="flex items-center" aria-label="Sapphire Addis Hotel — Home">
        <img
          src="/sapphire Addis Hotel.png"
          alt="Sapphire Addis Hotel"
          width="165"
          height="165"
          class="h-12 w-12 lg:h-14 lg:w-14"
        >
      </NuxtLink>

      <nav class="hidden items-center gap-9 lg:flex">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="eyebrow transition-colors"
          :class="isDark ? 'text-ivory/80 hover:text-ivory' : 'text-charcoal/70 hover:text-ink'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="hidden lg:block">
        <NuxtLink
          to="/rooms"
          class="eyebrow rounded-md border px-6 py-3 transition-colors"
          :class="isDark ? 'border-ivory/40 text-ivory hover:bg-ivory hover:text-ink' : 'border-ink/20 text-ink hover:bg-ink hover:text-ivory'"
        >
          Book Your Stay
        </NuxtLink>
      </div>

      <button
        class="flex flex-col gap-1.5 p-2 lg:hidden"
        aria-label="Toggle menu"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <span class="h-px w-6 transition-colors" :class="isDark ? 'bg-ivory' : 'bg-ink'" />
        <span class="h-px w-6 transition-colors" :class="isDark ? 'bg-ivory' : 'bg-ink'" />
      </button>
    </div>

    <MobileNav v-model:open="mobileOpen" :links="navLinks" />
  </header>
</template>
