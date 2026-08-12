<script setup lang="ts">
const props = defineProps<{
  checkIn: string
  checkOut: string
  min?: string
}>()

const emit = defineEmits<{
  'update:checkIn': [value: string]
  'update:checkOut': [value: string]
}>()

const isOpen = ref(false)
const rootEl = ref<HTMLElement | null>(null)
const hoverIso = ref<string | null>(null)

function parseIso(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function toIso(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function stripTime(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
}

const checkInDate = computed(() => parseIso(props.checkIn))
const checkOutDate = computed(() => (props.checkOut ? parseIso(props.checkOut) : null))

const viewMonth = ref(checkInDate.value.getMonth())
const viewYear = ref(checkInDate.value.getFullYear())

watch(isOpen, (open) => {
  if (open) {
    viewMonth.value = checkInDate.value.getMonth()
    viewYear.value = checkInDate.value.getFullYear()
    hoverIso.value = null
  }
})

interface Cell {
  date: Date
  inMonth: boolean
}

function buildCells(month: number, year: number): Cell[] {
  const firstOfMonth = new Date(year, month, 1)
  const startOffset = firstOfMonth.getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  const cells: Cell[] = []
  for (let i = startOffset - 1; i >= 0; i--) {
    cells.push({ date: new Date(year, month - 1, daysInPrevMonth - i), inMonth: false })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), inMonth: true })
  }
  let nextDay = 1
  while (cells.length < 42) {
    cells.push({ date: new Date(year, month + 1, nextDay), inMonth: false })
    nextDay++
  }
  return cells
}

const monthsData = computed(() =>
  [0, 1].map((offset) => {
    let month = viewMonth.value + offset
    let year = viewYear.value
    if (month > 11) {
      month -= 12
      year += 1
    }
    return {
      key: `${year}-${month}`,
      label: new Date(year, month, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      cells: buildCells(month, year)
    }
  })
)

const minDate = computed(() => (props.min ? parseIso(props.min) : null))

function isDisabled(date: Date) {
  if (!minDate.value) return false
  return stripTime(date) < stripTime(minDate.value)
}

function isStart(date: Date) {
  return stripTime(date) === stripTime(checkInDate.value)
}

function isEnd(date: Date) {
  return checkOutDate.value ? stripTime(date) === stripTime(checkOutDate.value) : false
}

function isInRange(date: Date) {
  const t = stripTime(date)
  const startT = stripTime(checkInDate.value)
  if (checkOutDate.value) {
    return t > startT && t < stripTime(checkOutDate.value)
  }
  if (hoverIso.value) {
    const hoverT = stripTime(parseIso(hoverIso.value))
    if (hoverT > startT) return t > startT && t < hoverT
  }
  return false
}

function isTodayDate(date: Date) {
  return stripTime(date) === stripTime(new Date())
}

function bandClass(date: Date) {
  if (isDisabled(date)) return ''
  if (isStart(date) || isEnd(date) || isInRange(date)) return 'bg-brass/15'
  return ''
}

function circleClass(date: Date, inMonth: boolean) {
  if (isStart(date) || isEnd(date)) return 'bg-ink text-ivory'
  if (isTodayDate(date) && inMonth) return 'ring-1 ring-inset ring-brass text-ink'
  if (!inMonth) return 'text-ink/25'
  if (isDisabled(date)) return 'text-ink/25'
  return 'text-ink group-hover:bg-ivory-dim'
}

function selectDate(date: Date) {
  if (isDisabled(date)) return
  const t = stripTime(date)
  const startT = stripTime(checkInDate.value)

  if (Boolean(props.checkOut) || t <= startT) {
    emit('update:checkIn', toIso(date))
    emit('update:checkOut', '')
    hoverIso.value = null
  } else {
    emit('update:checkOut', toIso(date))
    isOpen.value = false
  }
}

function onDayHover(date: Date) {
  if (!props.checkOut) hoverIso.value = toIso(date)
}

function prevMonth() {
  if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value--
  } else {
    viewMonth.value--
  }
}

function nextMonth() {
  if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value++
  } else {
    viewMonth.value++
  }
}

function jumpToToday() {
  const today = new Date()
  viewMonth.value = today.getMonth()
  viewYear.value = today.getFullYear()
}

function clearRange() {
  const fallback = minDate.value ?? new Date()
  emit('update:checkIn', toIso(fallback))
  emit('update:checkOut', '')
  hoverIso.value = null
}

const nights = computed(() => {
  if (!checkOutDate.value) return 0
  return Math.round((checkOutDate.value.getTime() - checkInDate.value.getTime()) / 86400000)
})

const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function formatShort(iso: string) {
  return parseIso(iso).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function onClickOutside(e: MouseEvent) {
  if (isOpen.value && rootEl.value && !rootEl.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') isOpen.value = false
}

onMounted(() => {
  document.addEventListener('click', onClickOutside)
  document.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  document.removeEventListener('click', onClickOutside)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div ref="rootEl" class="contents">
    <div class="relative">
      <button
        type="button"
        class="flex w-full flex-col gap-1.5 rounded-md bg-ivory px-5 py-4 text-left"
        @click="isOpen = !isOpen"
      >
        <span class="eyebrow text-ink/50">Check In</span>
        <span class="flex items-center gap-2 font-body text-sm text-ink">
          <Icon name="lucide:calendar" class="size-3.5 text-ink/40" />
          {{ formatShort(checkIn) }}
        </span>
      </button>

      <Transition
        enter-active-class="transition duration-150 ease-out"
        enter-from-class="opacity-0 -translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-1"
      >
        <div
          v-if="isOpen"
          class="absolute left-0 top-full z-50 mt-2 w-[calc(100vw-3rem)] max-w-sm rounded-md border border-ink/10 bg-white shadow-[0_28px_70px_-16px_rgba(8,18,32,0.55)] lg:w-[600px] lg:max-w-none"
        >
          <div class="facet-divider flex items-center justify-between px-5 pb-4 pt-5">
            <button type="button" aria-label="Previous month" class="rounded-md p-1.5 text-ink/50 transition-colors hover:bg-ivory-dim hover:text-ink" @click="prevMonth">
              <Icon name="lucide:chevron-left" class="size-4" />
            </button>
            <button type="button" class="eyebrow text-ink/50 transition-colors hover:text-brass" @click="jumpToToday">
              Today
            </button>
            <button type="button" aria-label="Next month" class="rounded-md p-1.5 text-ink/50 transition-colors hover:bg-ivory-dim hover:text-ink" @click="nextMonth">
              <Icon name="lucide:chevron-right" class="size-4" />
            </button>
          </div>

          <div class="grid grid-cols-1 gap-x-6 gap-y-6 px-5 pb-3 pt-2 lg:grid-cols-2">
            <div v-for="(m, mi) in monthsData" :key="m.key" :class="mi === 1 ? 'hidden lg:block' : ''">
              <p class="eyebrow text-center text-brass">{{ m.label }}</p>

              <div class="mt-4 grid grid-cols-7">
                <span v-for="wd in weekdays" :key="wd" class="eyebrow py-1 text-center text-[0.65rem] text-ink/35">{{ wd }}</span>
              </div>

              <div class="grid grid-cols-7">
                <button
                  v-for="cell in m.cells"
                  :key="cell.date.toISOString()"
                  type="button"
                  :disabled="isDisabled(cell.date)"
                  class="group relative aspect-square text-sm disabled:cursor-not-allowed"
                  :class="bandClass(cell.date)"
                  @click="selectDate(cell.date)"
                  @mouseenter="onDayHover(cell.date)"
                >
                  <span
                    class="flex h-full w-full items-center justify-center rounded-full transition-colors"
                    :class="circleClass(cell.date, cell.inMonth)"
                  >
                    {{ cell.date.getDate() }}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div class="facet-divider flex items-center justify-between px-5 py-4 text-sm">
            <span v-if="nights" class="text-ink">{{ nights }} Night{{ nights > 1 ? 's' : '' }}</span>
            <span v-else class="text-ink/40">Select a checkout date</span>
            <button type="button" class="eyebrow text-ink/50 transition-colors hover:text-ink" @click="clearRange">
              Clear
            </button>
          </div>
        </div>
      </Transition>
    </div>

    <button
      type="button"
      class="flex w-full flex-col gap-1.5 rounded-md bg-ivory px-5 py-4 text-left"
      @click="isOpen = !isOpen"
    >
      <span class="eyebrow text-ink/50">Check Out</span>
      <span class="flex items-center gap-2 font-body text-sm text-ink">
        <Icon name="lucide:calendar" class="size-3.5 text-ink/40" />
        {{ checkOut ? formatShort(checkOut) : 'Add date' }}
      </span>
    </button>
  </div>
</template>
