<script setup lang="ts">
import type { RoomImage } from '~/types/room'

const props = defineProps<{ images: RoomImage[]; roomName: string }>()

const lightboxIndex = ref<number | null>(null)

function open(i: number) {
  lightboxIndex.value = i
}
function close() {
  lightboxIndex.value = null
}
function next() {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % props.images.length
}
function prev() {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value - 1 + props.images.length) % props.images.length
}

function onKeydown(e: KeyboardEvent) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') next()
  if (e.key === 'ArrowLeft') prev()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="grid grid-cols-1 gap-2 sm:h-[560px] sm:grid-cols-4 sm:grid-rows-2">
    <button
      v-if="images[0]"
      class="relative col-span-1 row-span-2 aspect-[4/3] overflow-hidden rounded-md bg-ink/5 sm:col-span-2 sm:aspect-auto sm:h-full"
      @click="open(0)"
    >
      <NuxtImg :src="images[0].url" :alt="images[0].alt" class="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" width="1200" height="900" provider="none" preload />
    </button>

    <button
      v-for="(img, i) in images.slice(1, 3)"
      :key="img.url"
      class="relative col-span-1 aspect-[4/3] overflow-hidden rounded-md bg-ink/5 sm:col-span-2 sm:aspect-auto sm:h-full"
      @click="open(i + 1)"
    >
      <NuxtImg :src="img.url" :alt="img.alt" class="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" width="800" height="600" provider="none" loading="lazy" />
    </button>
  </div>

  <Teleport to="body">
    <div
      v-if="lightboxIndex !== null"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 px-4"
      role="dialog"
      :aria-label="`${roomName} gallery`"
      @click.self="close"
    >
      <button aria-label="Close gallery" class="absolute right-6 top-6 text-ivory/70 hover:text-ivory" @click="close">
        <Icon name="lucide:x" class="size-7" />
      </button>
      <button aria-label="Previous image" class="absolute left-4 text-ivory/70 hover:text-ivory lg:left-8" @click="prev">
        <Icon name="lucide:chevron-left" class="size-8" />
      </button>
      <NuxtImg
        v-if="lightboxIndex !== null"
        :src="images[lightboxIndex].url"
        :alt="images[lightboxIndex].alt"
        class="max-h-[85vh] max-w-[85vw] object-contain"
        width="1600"
        height="1200"
        provider="none"
      />
      <button aria-label="Next image" class="absolute right-4 text-ivory/70 hover:text-ivory lg:right-8" @click="next">
        <Icon name="lucide:chevron-right" class="size-8" />
      </button>
    </div>
  </Teleport>
</template>
