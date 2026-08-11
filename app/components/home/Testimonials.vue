<script setup lang="ts">
import { testimonials } from '~/data/testimonials'

const active = ref(0)
const sectionEl = ref<HTMLElement | null>(null)
const { reveal } = useScrollReveal()

onMounted(() => {
  reveal(sectionEl.value, { y: 24 })
})

function next() {
  active.value = (active.value + 1) % testimonials.length
}
function prev() {
  active.value = (active.value - 1 + testimonials.length) % testimonials.length
}
</script>

<template>
  <section ref="sectionEl" class="bg-ink py-28 text-ivory lg:py-36">
    <div class="mx-auto max-w-3xl px-6 text-center lg:px-10">
      <p class="eyebrow text-brass-bright">Guest Words</p>

      <Transition name="fade" mode="out-in">
        <blockquote :key="active">
          <p class="mt-8 font-display text-2xl leading-relaxed text-ivory lg:text-3xl">
            &ldquo;{{ testimonials[active].quote }}&rdquo;
          </p>
          <div class="mt-8 flex items-center justify-center gap-1 text-brass-bright">
            <Icon v-for="n in testimonials[active].rating" :key="n" name="lucide:star" class="size-4 fill-current" />
          </div>
          <p class="mt-4 text-sm text-ivory/60">
            {{ testimonials[active].name }} &middot; {{ testimonials[active].context }}
          </p>
        </blockquote>
      </Transition>

      <div class="mt-10 flex items-center justify-center gap-6">
        <button aria-label="Previous testimonial" class="text-ivory/50 transition-colors hover:text-ivory" @click="prev">
          <Icon name="lucide:arrow-left" class="size-5" />
        </button>
        <div class="flex gap-2">
          <button
            v-for="(t, i) in testimonials"
            :key="t.id"
            aria-label="Go to testimonial"
            class="size-1.5 rounded-full transition-colors"
            :class="i === active ? 'bg-brass-bright' : 'bg-ivory/25'"
            @click="active = i"
          />
        </div>
        <button aria-label="Next testimonial" class="text-ivory/50 transition-colors hover:text-ivory" @click="next">
          <Icon name="lucide:arrow-right" class="size-5" />
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s var(--ease-lux);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
