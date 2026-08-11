<script setup lang="ts">
import { hotelAmenities } from '~/data/amenities'

const headingEl = ref<HTMLElement | null>(null)
const listEl = ref<HTMLElement | null>(null)
const { reveal } = useScrollReveal()

onMounted(() => {
  reveal(headingEl.value, { y: 20 })
  if (listEl.value) {
    reveal(Array.from(listEl.value.children), { y: 18, stagger: 0.06, delay: 0.1 })
  }
})
</script>

<template>
  <section id="amenities" class="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
    <div ref="headingEl" class="mx-auto max-w-xl text-center">
      <p class="eyebrow text-brass">Amenities</p>
      <h2 class="mt-4 font-display text-4xl leading-tight text-ink lg:text-5xl">
        Everything considered, nothing loud
      </h2>
    </div>

    <div ref="listEl" class="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
      <div v-for="amenity in hotelAmenities" :key="amenity.id" class="flex flex-col items-center gap-3 text-center">
        <Icon :name="amenity.icon" class="size-6 text-brass" />
        <p class="text-sm text-charcoal/80">{{ amenity.label }}</p>
      </div>
    </div>
  </section>
</template>
