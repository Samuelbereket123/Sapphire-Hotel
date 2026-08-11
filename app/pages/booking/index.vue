<script setup lang="ts">
import { getRoomBySlug } from '~/data/rooms'

const route = useRoute()

useSeoMeta({
  title: 'Review Your Stay — Sapphire Addis Hotel',
  description: 'Review your dates, room, and total before completing your booking at Sapphire Addis Hotel.'
})

const roomSlug = computed(() => route.query.room as string | undefined)
const room = computed(() => (roomSlug.value ? getRoomBySlug(roomSlug.value) : undefined))

const checkIn = computed(() => (route.query.checkIn as string) || '')
const checkOut = computed(() => (route.query.checkOut as string) || '')
const guests = computed(() => Number(route.query.guests) || 1)
const roomsCount = computed(() => Number(route.query.rooms) || 1)

const nights = computed(() => {
  if (!checkIn.value || !checkOut.value) return 0
  const ms = new Date(checkOut.value).getTime() - new Date(checkIn.value).getTime()
  return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)))
})

const extras = reactive({
  breakfast: false,
  transfer: false,
  lateCheckout: false
})

const extraOptions = [
  { key: 'breakfast' as const, label: 'Daily Breakfast', price: 18 },
  { key: 'transfer' as const, label: 'Airport Transfer', price: 35 },
  { key: 'lateCheckout' as const, label: 'Late Checkout (2pm)', price: 25 }
]

const roomSubtotal = computed(() => (room.value ? room.value.pricePerNight * nights.value * roomsCount.value : 0))
const extrasTotal = computed(() =>
  extraOptions.reduce((sum, opt) => (extras[opt.key] ? sum + opt.price : sum), 0)
)
const taxesAndFees = computed(() => Math.round((roomSubtotal.value + extrasTotal.value) * 0.15))
const total = computed(() => roomSubtotal.value + extrasTotal.value + taxesAndFees.value)

const guestForm = reactive({ name: '', email: '', phone: '', requests: '' })
</script>

<template>
  <div class="bg-ivory pb-28 pt-28 lg:pt-32">
    <div class="mx-auto max-w-6xl px-6 lg:px-10">
      <p class="eyebrow text-brass">Review Your Stay</p>
      <h1 class="mt-3 font-display text-4xl leading-tight text-ink lg:text-5xl">Almost there</h1>

      <div v-if="!room || !checkIn || !checkOut" class="mt-16 flex flex-col items-center gap-4 py-20 text-center">
        <Icon name="lucide:calendar-x" class="size-8 text-ink/30" />
        <p class="font-display text-xl text-ink">No room selected yet</p>
        <p class="max-w-sm text-sm text-charcoal/60">
          Choose your dates and a room first, and we'll bring the details here for review.
        </p>
        <NuxtLink to="/rooms" class="eyebrow mt-2 rounded-md border border-ink/20 px-6 py-3 text-ink hover:bg-ink hover:text-ivory">
          Browse Rooms
        </NuxtLink>
      </div>

      <div v-else class="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1.5fr_1fr]">
        <div class="space-y-14">
          <section>
            <p class="eyebrow text-brass">Guest Information</p>
            <div class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label class="flex flex-col gap-2 text-sm">
                <span class="text-charcoal/60">Full Name</span>
                <input v-model="guestForm.name" type="text" class="rounded-md border border-ink/15 bg-ivory px-4 py-3 outline-none focus:border-brass" required>
              </label>
              <label class="flex flex-col gap-2 text-sm">
                <span class="text-charcoal/60">Email</span>
                <input v-model="guestForm.email" type="email" class="rounded-md border border-ink/15 bg-ivory px-4 py-3 outline-none focus:border-brass" required>
              </label>
              <label class="flex flex-col gap-2 text-sm">
                <span class="text-charcoal/60">Phone</span>
                <input v-model="guestForm.phone" type="tel" class="rounded-md border border-ink/15 bg-ivory px-4 py-3 outline-none focus:border-brass">
              </label>
            </div>
            <label class="mt-5 flex flex-col gap-2 text-sm">
              <span class="text-charcoal/60">Special Requests (optional)</span>
              <textarea v-model="guestForm.requests" rows="3" class="rounded-md border border-ink/15 bg-ivory px-4 py-3 outline-none focus:border-brass" />
            </label>
            <p class="mt-3 text-xs text-charcoal/40">No account needed — you can book as a guest.</p>
          </section>

          <section>
            <p class="eyebrow text-brass">Optional Extras</p>
            <div class="mt-5 space-y-3">
              <label
                v-for="opt in extraOptions"
                :key="opt.key"
                class="flex cursor-pointer items-center justify-between rounded-md border border-ink/10 px-5 py-4 text-sm"
              >
                <span class="flex items-center gap-3">
                  <input v-model="extras[opt.key]" type="checkbox" class="accent-brass">
                  {{ opt.label }}
                </span>
                <span class="text-charcoal/60">+${{ opt.price }}</span>
              </label>
            </div>
          </section>
        </div>

        <aside class="h-fit rounded-md border border-ink/10 p-8">
          <p class="eyebrow text-charcoal/50">{{ room!.name }}</p>
          <p class="mt-1 font-display text-2xl text-ink">{{ checkIn }} &rarr; {{ checkOut }}</p>
          <p class="mt-1 text-sm text-charcoal/60">{{ nights }} Night{{ nights !== 1 ? 's' : '' }} &middot; {{ guests }} Guest{{ guests > 1 ? 's' : '' }} &middot; {{ roomsCount }} Room{{ roomsCount > 1 ? 's' : '' }}</p>

          <div class="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm">
            <div class="flex justify-between text-charcoal/70">
              <span>${{ room!.pricePerNight }} &times; {{ nights }} night{{ nights !== 1 ? 's' : '' }} &times; {{ roomsCount }} room{{ roomsCount > 1 ? 's' : '' }}</span>
              <span>${{ roomSubtotal }}</span>
            </div>
            <div v-if="extrasTotal" class="flex justify-between text-charcoal/70">
              <span>Extras</span>
              <span>${{ extrasTotal }}</span>
            </div>
            <div class="flex justify-between text-charcoal/70">
              <span>Taxes &amp; Fees (15%)</span>
              <span>${{ taxesAndFees }}</span>
            </div>
          </div>

          <div class="mt-6 flex items-baseline justify-between border-t border-ink/10 pt-6">
            <span class="eyebrow text-charcoal/50">Total</span>
            <span class="font-display text-3xl text-ink">${{ total }}</span>
          </div>

          <button
            type="button"
            disabled
            class="eyebrow mt-8 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-md bg-ink/40 px-6 py-4 text-ivory"
          >
            Continue to Payment
          </button>
          <p class="mt-3 text-center text-xs text-charcoal/40">
            Payment isn't connected yet — this is a preview of the booking flow.
          </p>
        </aside>
      </div>
    </div>
  </div>
</template>
