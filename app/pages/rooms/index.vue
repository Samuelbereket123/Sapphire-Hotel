<script setup lang="ts">
import { rooms } from '~/data/rooms'

const route = useRoute()
const router = useRouter()

useSeoMeta({
  title: 'Rooms & Suites — Sapphire Addis Hotel',
  description: 'Browse Deluxe Rooms, Executive Suites, and the Presidential Suite at Sapphire Addis Hotel, Addis Ababa.'
})

const checkIn = computed(() => (route.query.checkIn as string) || '')
const checkOut = computed(() => (route.query.checkOut as string) || '')
const guests = computed(() => Number(route.query.guests) || 0)

const hasSearch = computed(() => Boolean(checkIn.value && checkOut.value))

const filteredRooms = computed(() => {
  if (!guests.value) return rooms
  return rooms.filter((room) => room.capacity >= guests.value)
})

function clearSearch() {
  router.push({ path: '/rooms' })
}
</script>

<template>
  <div class="bg-ivory pt-32 pb-24 lg:pt-40 lg:pb-32">
    <div class="mx-auto max-w-7xl px-6 lg:px-10">
      <p class="eyebrow text-brass">Rooms &amp; Suites</p>
      <h1 class="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink lg:text-5xl">
        Six rooms, one standard of care
      </h1>

      <div v-if="hasSearch" class="mt-8 flex flex-wrap items-center gap-3 rounded-md bg-ivory-dim px-5 py-4 text-sm text-charcoal/80">
        <Icon name="lucide:calendar" class="size-4 text-brass" />
        <span>{{ checkIn }} &rarr; {{ checkOut }}</span>
        <span class="text-charcoal/30">&middot;</span>
        <span>{{ guests }} Guest{{ guests > 1 ? 's' : '' }}</span>
        <button class="eyebrow ml-auto text-charcoal/50 hover:text-ink" @click="clearSearch">
          Clear
        </button>
      </div>

      <div v-if="filteredRooms.length" class="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        <RoomCard v-for="room in filteredRooms" :key="room.id" :room="room" />
      </div>

      <div v-else class="mt-20 flex flex-col items-center gap-4 py-20 text-center">
        <Icon name="lucide:bed-double" class="size-8 text-ink/30" />
        <p class="font-display text-xl text-ink">No rooms match that party size</p>
        <p class="max-w-sm text-sm text-charcoal/60">
          Try a smaller number of guests, or contact reservations directly and we'll find the right fit.
        </p>
        <button class="eyebrow mt-2 rounded-md border border-ink/20 px-6 py-3 text-ink hover:bg-ink hover:text-ivory" @click="clearSearch">
          Reset Search
        </button>
      </div>
    </div>
  </div>
</template>
