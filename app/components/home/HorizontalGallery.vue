<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1519449556851-5720b33024e7?q=80&w=2400', alt: 'Rooftop pool at Sapphire Addis Hotel' },
  { url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2400', alt: 'Restaurant dining room' },
  { url: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2400', alt: 'Hotel lobby' },
  { url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2400', alt: 'Spa relaxation room' },
  { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2400', alt: 'Suite living area' },
  { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2400', alt: 'Suite bedroom' },
  { url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2400', alt: 'Private terrace' },
  { url: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?q=80&w=2400', alt: 'Suite bathroom' }
]

const sectionEl = ref<HTMLElement | null>(null)
const trackEl = ref<HTMLElement | null>(null)

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !sectionEl.value || !trackEl.value) return

  gsap.registerPlugin(ScrollTrigger)
  const mm = gsap.matchMedia()

  mm.add('(min-width: 1024px)', () => {
    const distance = trackEl.value!.scrollWidth - window.innerWidth

    const tween = gsap.to(trackEl.value, {
      x: () => -distance,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionEl.value,
        start: 'top top',
        end: () => `+=${distance}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    })

    return () => tween.scrollTrigger?.kill()
  })
})
</script>

<template>
  <section id="gallery" ref="sectionEl" class="relative hidden h-[100dvh] items-center overflow-hidden bg-ivory-dim lg:flex">
    <div ref="trackEl" class="flex items-center gap-6 pl-10 will-change-transform">
      <div v-for="(img, i) in galleryImages" :key="img.url" class="relative h-[62vh] flex-shrink-0 bg-ink/10" :class="i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'">
        <NuxtImg :src="img.url" :alt="img.alt" class="h-full w-full object-cover" width="1100" height="900" provider="none" loading="lazy" />
      </div>
      <div class="w-10 flex-shrink-0" />
    </div>
  </section>

  <!-- Simplified mobile version: native horizontal swipe, no pinning -->
  <section class="bg-ivory-dim py-16 lg:hidden">
    <div class="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
      <div v-for="img in galleryImages" :key="img.url" class="relative aspect-[4/3] w-[85vw] flex-shrink-0 snap-center bg-ink/10">
        <NuxtImg :src="img.url" :alt="img.alt" class="h-full w-full object-cover" width="1100" height="825" provider="none" loading="lazy" />
      </div>
    </div>
  </section>
</template>
