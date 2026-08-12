<script setup lang="ts">
const router = useRouter()

function todayIso(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().slice(0, 10)
}

const checkIn = ref(todayIso(1))
const checkOut = ref(todayIso(3))
const guests = ref(2)
const roomsCount = ref(1)

function search() {
  let finalCheckOut = checkOut.value
  if (!finalCheckOut) {
    const d = new Date(checkIn.value)
    d.setDate(d.getDate() + 2)
    finalCheckOut = d.toISOString().slice(0, 10)
  }

  router.push({
    path: '/rooms',
    query: {
      checkIn: checkIn.value,
      checkOut: finalCheckOut,
      guests: guests.value,
      rooms: roomsCount.value
    }
  })
}
</script>

<template>
  <div class="w-full max-w-4xl rounded-md bg-ivory-dim/95 p-2 shadow-[0_20px_60px_-20px_rgba(8,18,32,0.6)] backdrop-blur-sm">
    <form class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5" @submit.prevent="search">
      <DateRangeField v-model:check-in="checkIn" v-model:check-out="checkOut" :min="todayIso()" />

      <label class="flex flex-col gap-1.5 rounded-md bg-ivory px-5 py-4">
        <span class="eyebrow text-ink/50">Guests</span>
        <select v-model.number="guests" class="bg-transparent font-body text-sm text-ink outline-none">
          <option v-for="n in 6" :key="n" :value="n">{{ n }} Guest{{ n > 1 ? 's' : '' }}</option>
        </select>
      </label>

      <label class="flex flex-col gap-1.5 rounded-md bg-ivory px-5 py-4">
        <span class="eyebrow text-ink/50">Rooms</span>
        <select v-model.number="roomsCount" class="bg-transparent font-body text-sm text-ink outline-none">
          <option v-for="n in 4" :key="n" :value="n">{{ n }} Room{{ n > 1 ? 's' : '' }}</option>
        </select>
      </label>

      <button
        type="submit"
        class="eyebrow flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-4 text-ivory transition-colors hover:bg-sapphire"
      >
        <Icon name="lucide:search" class="size-4" />
        Search
      </button>
    </form>
  </div>
</template>
