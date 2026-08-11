<script setup lang="ts">
import { gsap } from 'gsap'

const bgEl = ref<HTMLElement | null>(null)
const eyebrowEl = ref<HTMLElement | null>(null)
const headingWrapEl = ref<HTMLElement | null>(null)
const headingEl = ref<HTMLElement | null>(null)
const descEl = ref<HTMLElement | null>(null)
const ctaEl = ref<HTMLElement | null>(null)
const widgetEl = ref<HTMLElement | null>(null)

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const targets = [eyebrowEl.value, headingEl.value, descEl.value, ctaEl.value, widgetEl.value]

  if (prefersReduced) {
    gsap.set(bgEl.value, { scale: 1 })
    gsap.set(targets, { opacity: 1, y: 0 })
    if (headingEl.value) gsap.set(headingEl.value, { y: 0 })
    return
  }

  gsap.set(bgEl.value, { scale: 1.08, opacity: 0 })
  gsap.set(eyebrowEl.value, { opacity: 0, y: 12 })
  gsap.set(headingEl.value, { yPercent: 110 })
  gsap.set([descEl.value, ctaEl.value], { opacity: 0, y: 22 })
  gsap.set(widgetEl.value, { opacity: 0, y: 36 })

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.to(bgEl.value, { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' })
    .to(eyebrowEl.value, { opacity: 1, y: 0, duration: 0.9 }, 0.5)
    .to(headingEl.value, { yPercent: 0, duration: 1.1, ease: 'expo.out' }, 0.7)
    .to(descEl.value, { opacity: 1, y: 0, duration: 0.9 }, 1.15)
    .to(ctaEl.value, { opacity: 1, y: 0, duration: 0.9 }, 1.35)
    .to(widgetEl.value, { opacity: 1, y: 0, duration: 1 }, 1.55)
})

function scrollToWidget() {
  widgetEl.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
</script>

<template>
  <section class="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-ink">
    <div ref="bgEl" class="absolute inset-0">
      <NuxtImg
        src="/hotellobby.jpg"
        alt="Sapphire Addis Hotel lobby lounge and dining area"
        class="h-full w-full object-cover"
        width="1920"
        height="1280"
        format="webp"
        quality="80"
        preload
      />
      <div class="absolute inset-0 bg-ink/35" />
      <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25" />
    </div>

    <div class="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-6 pb-16 pt-40 lg:px-10 lg:pb-24">
      <p ref="eyebrowEl" class="eyebrow mb-6 text-brass-bright">Addis Ababa &middot; Est. 2010</p>

      <div ref="headingWrapEl" class="overflow-hidden">
        <h1 ref="headingEl" class="font-display text-5xl leading-[1.05] text-ivory sm:text-6xl lg:text-[5.5rem]">
          Where every stay<br>becomes a story.
        </h1>
      </div>

      <p ref="descEl" class="mt-7 max-w-lg text-base leading-relaxed text-ivory/75 lg:text-lg">
        A quiet address in the heart of Addis Ababa, built for travelers who notice
        the details others miss.
      </p>

      <div ref="ctaEl" class="mt-10 flex flex-wrap items-center gap-5">
        <button
          class="eyebrow rounded-md bg-brass px-8 py-4 text-ink transition-colors hover:bg-brass-bright"
          @click="scrollToWidget"
        >
          Book Your Stay
        </button>
        <NuxtLink to="/rooms" class="eyebrow rounded-md border border-ivory/40 px-8 py-4 text-ivory transition-colors hover:bg-ivory hover:text-ink">
          Explore Rooms
        </NuxtLink>
      </div>

      <div ref="widgetEl" class="mt-14 w-full">
        <BookingWidget />
      </div>
    </div>
  </section>
</template>
