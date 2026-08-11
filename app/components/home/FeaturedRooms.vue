<script setup lang="ts">
import { rooms } from '~/data/rooms'

const featured = rooms.filter((r) => r.featured).slice(0, 3)

const sectionEl = ref<HTMLElement | null>(null)
const headingEl = ref<HTMLElement | null>(null)
const cardsEl = ref<HTMLElement | null>(null)
const { reveal } = useScrollReveal()

onMounted(() => {
  reveal(headingEl.value, { y: 20 })
  if (cardsEl.value) {
    reveal(Array.from(cardsEl.value.children), { y: 32, stagger: 0.12, delay: 0.1 })
  }
})
</script>

<template>
  <section ref="sectionEl" class="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
    <div ref="headingEl" class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
      <div>
        <p class="eyebrow text-brass">Rooms &amp; Suites</p>
        <h2 class="mt-4 max-w-xl font-display text-4xl leading-tight text-ink lg:text-5xl">
          Spaces designed for stillness
        </h2>
      </div>
      <NuxtLink to="/rooms" class="eyebrow flex items-center gap-2 border-b border-ink/30 pb-1 text-ink/70 hover:text-ink">
        View All Rooms <Icon name="lucide:arrow-right" class="size-3.5" />
      </NuxtLink>
    </div>

    <div ref="cardsEl" class="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      <RoomCard v-for="room in featured" :key="room.id" :room="room" />
    </div>
  </section>
</template>
