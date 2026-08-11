<script setup lang="ts">
import { getRoomBySlug, rooms } from '~/data/rooms'
import { amenityLabel } from '~/data/amenities'

const route = useRoute()
const slug = route.params.slug as string
const room = getRoomBySlug(slug)

if (!room) {
  throw createError({ statusCode: 404, statusMessage: 'Room not found' })
}

useSeoMeta({
  title: `${room.name} — Sapphire Addis Hotel`,
  description: room.description,
  ogTitle: `${room.name} — Sapphire Addis Hotel`,
  ogDescription: room.description,
  ogType: 'website'
})

const bookQuery = computed(() => ({
  room: room.slug,
  checkIn: (route.query.checkIn as string) || '',
  checkOut: (route.query.checkOut as string) || '',
  guests: (route.query.guests as string) || String(room.capacity),
  rooms: (route.query.rooms as string) || '1'
}))

const otherRooms = rooms.filter((r) => r.slug !== room.slug).slice(0, 3)
</script>

<template>
  <div class="bg-ivory pb-28 pt-28 lg:pt-32">
    <div class="mx-auto max-w-6xl px-6 lg:px-10">
      <nav class="mb-6 text-sm text-charcoal/50">
        <NuxtLink to="/rooms" class="hover:text-ink">Rooms &amp; Suites</NuxtLink>
        <span class="mx-2">/</span>
        <span class="text-charcoal/80">{{ room.name }}</span>
      </nav>

      <RoomGallery :images="room.images" :room-name="room.name" />

      <div class="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p class="eyebrow text-brass">{{ room.tagline }}</p>
          <h1 class="mt-3 font-display text-4xl leading-tight text-ink lg:text-5xl">{{ room.name }}</h1>

          <div class="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-charcoal/70">
            <span class="flex items-center gap-2"><Icon name="lucide:users" class="size-4 text-brass" /> {{ room.capacity }} Guests</span>
            <span class="flex items-center gap-2"><Icon name="lucide:bed-double" class="size-4 text-brass" /> {{ room.bed }}</span>
            <span class="flex items-center gap-2"><Icon name="lucide:maximize" class="size-4 text-brass" /> {{ room.sizeSqm }} m&sup2;</span>
          </div>

          <p class="mt-8 max-w-xl leading-relaxed text-charcoal/80">{{ room.longDescription }}</p>

          <div class="mt-12">
            <p class="eyebrow text-brass">Amenities</p>
            <div class="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              <div v-for="id in room.amenities" :key="id" class="flex items-center gap-2.5 text-sm text-charcoal/80">
                <Icon v-if="amenityLabel(id)" :name="amenityLabel(id)!.icon" class="size-4 text-brass" />
                <span>{{ amenityLabel(id)?.label }}</span>
              </div>
            </div>
          </div>
        </div>

        <aside class="h-fit rounded-md border border-ink/10 p-8">
          <p class="eyebrow text-charcoal/50">From</p>
          <p class="mt-2 font-display text-4xl text-ink">
            ${{ room.pricePerNight }} <span class="text-base font-normal text-charcoal/50">/ night</span>
          </p>
          <p class="mt-1 text-xs text-charcoal/50">Excludes taxes &amp; fees</p>

          <NuxtLink
            :to="{ path: '/booking', query: bookQuery }"
            class="eyebrow mt-8 flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-4 text-ivory transition-colors hover:bg-sapphire"
          >
            Book Now <Icon name="lucide:arrow-right" class="size-3.5" />
          </NuxtLink>

          <NuxtLink to="/rooms" class="eyebrow mt-3 flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-4 text-ink hover:bg-ivory-dim">
            Compare Rooms
          </NuxtLink>
        </aside>
      </div>

      <div class="mt-24 border-t border-ink/10 pt-16">
        <p class="eyebrow text-brass">Explore Other Rooms</p>
        <div class="mt-8 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-3">
          <RoomCard v-for="r in otherRooms" :key="r.id" :room="r" />
        </div>
      </div>
    </div>
  </div>
</template>
