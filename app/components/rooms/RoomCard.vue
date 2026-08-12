<script setup lang="ts">
import type { RoomType } from '~/types/room'

const props = defineProps<{ room: RoomType }>()

const cover = computed(() => props.room.images[0])
</script>

<template>
  <NuxtLink :to="`/rooms/${room.slug}`" class="group block">
    <div class="relative aspect-[4/5] overflow-hidden rounded-md bg-ink/5">
      <NuxtImg
        v-if="cover"
        :src="cover.url"
        :alt="cover.alt"
        class="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        width="800"
        height="1000"
        provider="none"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-ink/0 opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

      <div class="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 group-hover:translate-y-0">
        <p class="eyebrow text-brass-bright">{{ room.tagline }}</p>
        <div class="mt-2 flex items-end justify-between gap-3">
          <h3 class="font-display text-2xl text-ivory">{{ room.name }}</h3>
          <p class="whitespace-nowrap text-sm text-ivory/80">
            from <span class="font-display text-lg text-ivory">${{ room.pricePerNight }}</span>/night
          </p>
        </div>

        <p
          class="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-ivory/70 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100"
        >
          {{ room.description }}
        </p>

        <span class="eyebrow mt-4 inline-flex items-center gap-2 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          View Room <Icon name="lucide:arrow-right" class="size-3.5" />
        </span>
      </div>
    </div>

    <div class="mt-4 flex items-center justify-between text-sm text-charcoal/70">
      <span>{{ room.capacity }} Guests &middot; {{ room.bed }}</span>
      <span>{{ room.sizeSqm }} m&sup2;</span>
    </div>
  </NuxtLink>
</template>
