<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ComponentPublicInstance } from 'vue'

interface ExperienceItem {
  key: string
  index: string
  title: string
  heading: string
  description: string
  image: string
  alt: string
}

const items: ExperienceItem[] = [
  {
    key: 'stay',
    index: '01',
    title: 'Stay',
    heading: 'Rest, uninterrupted.',
    description: 'Rooms designed around quiet — natural materials, soft light, and a stillness that lingers.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2400',
    alt: 'Warmly lit hotel room'
  },
  {
    key: 'dine',
    index: '02',
    title: 'Dine',
    heading: 'Flavor, considered.',
    description: 'Seasonal menus rooted in Ethiopian tradition, served in a room built for lingering conversation.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2400',
    alt: 'Elegant restaurant interior'
  },
  {
    key: 'relax',
    index: '03',
    title: 'Relax',
    heading: 'Slow, on purpose.',
    description: 'A spa and wellness floor built for guests who treat rest as part of the itinerary, not an afterthought.',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2400',
    alt: 'Spa treatment room'
  },
  {
    key: 'explore',
    index: '04',
    title: 'Explore',
    heading: 'The city, close by.',
    description: 'Minutes from Addis Ababa’s galleries, markets, and gardens — with a concierge who knows the good ones.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2400',
    alt: 'Addis Ababa cityscape at night'
  }
]

const sectionEl = ref<HTMLElement | null>(null)
const imageRefs = ref<HTMLElement[]>([])
const textRefs = ref<HTMLElement[]>([])

function setImageRef(el: Element | ComponentPublicInstance | null, i: number) {
  if (el instanceof HTMLElement) imageRefs.value[i] = el
}
function setTextRef(el: Element | ComponentPublicInstance | null, i: number) {
  if (el instanceof HTMLElement) textRefs.value[i] = el
}

onMounted(() => {
  if (!sectionEl.value) return

  gsap.registerPlugin(ScrollTrigger)

  const mm = gsap.matchMedia()

  mm.add('(min-width: 1024px)', () => {
    // Static baseline: only the first panel visible, correctly centered.
    // Applied regardless of reduced-motion so the section never renders
    // all four panels stacked on top of each other.
    gsap.set(textRefs.value, { yPercent: -50 })
    gsap.set(imageRefs.value.slice(1), { opacity: 0 })
    gsap.set(textRefs.value.slice(1), { opacity: 0 })

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    gsap.set(textRefs.value.slice(1), { y: 16 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl.value,
        start: 'top top',
        end: () => `+=${(items.length - 1) * window.innerHeight}`,
        pin: true,
        scrub: 1
      }
    })

    for (let i = 1; i < items.length; i++) {
      tl.to(imageRefs.value[i - 1], { opacity: 0, duration: 1 }, i - 1)
        .to(imageRefs.value[i], { opacity: 1, duration: 1 }, i - 1)
        .to(textRefs.value[i - 1], { opacity: 0, y: -16, duration: 0.4 }, i - 1)
        .to(textRefs.value[i], { opacity: 1, y: 0, duration: 0.5 }, i - 1 + 0.5)
    }

    return () => tl.scrollTrigger?.kill()
  })
})
</script>

<template>
  <section id="experience" ref="sectionEl" class="relative hidden h-[100dvh] overflow-hidden bg-ink lg:block">
    <div class="grid h-full grid-cols-2">
      <div class="relative h-full">
        <div
          v-for="(item, i) in items"
          :key="item.key"
          :ref="(el) => setImageRef(el, i)"
          class="absolute inset-0"
        >
          <NuxtImg :src="item.image" :alt="item.alt" class="h-full w-full object-cover" width="1200" height="1350" provider="none" loading="lazy" />
        </div>
        <div class="absolute inset-0 bg-ink/25" />
      </div>

      <div class="relative h-full px-16">
        <div
          v-for="(item, i) in items"
          :key="item.key"
          :ref="(el) => setTextRef(el, i)"
          class="absolute left-16 right-16 top-1/2 max-w-md"
        >
          <p class="eyebrow text-brass-bright">{{ item.index }} &mdash; {{ item.title }}</p>
          <h3 class="mt-5 font-display text-5xl text-ivory">{{ item.heading }}</h3>
          <p class="mt-5 leading-relaxed text-ivory/70">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Simplified mobile version: plain vertical stack, no pinning -->
  <section class="bg-ink lg:hidden">
    <div v-for="item in items" :key="item.key" class="relative flex min-h-[80dvh] flex-col justify-end overflow-hidden">
      <NuxtImg :src="item.image" :alt="item.alt" class="absolute inset-0 h-full w-full object-cover" width="1200" height="1600" provider="none" loading="lazy" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
      <div class="relative px-6 pb-16">
        <p class="eyebrow text-brass-bright">{{ item.index }} &mdash; {{ item.title }}</p>
        <h3 class="mt-4 font-display text-3xl text-ivory">{{ item.heading }}</h3>
        <p class="mt-3 max-w-sm leading-relaxed text-ivory/70">{{ item.description }}</p>
      </div>
    </div>
  </section>
</template>
