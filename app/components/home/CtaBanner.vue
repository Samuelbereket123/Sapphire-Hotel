<script setup lang="ts">
const el = ref<HTMLElement | null>(null)
const { reveal } = useScrollReveal()

onMounted(() => reveal(el.value, { y: 24 }))
</script>

<template>
  <section class="relative overflow-hidden bg-ivory-dim py-28 lg:py-32">
    <div ref="el" class="mx-auto max-w-3xl px-6 text-center">
      <p class="eyebrow text-brass">Ready when you are</p>
      <h2 class="mt-4 font-display text-4xl leading-tight text-ink lg:text-5xl">
        Your story starts with a single night.
      </h2>
      <NuxtLink
        to="/rooms"
        class="eyebrow mt-10 inline-flex items-center gap-2 rounded-md bg-ink px-9 py-4 text-ivory transition-colors hover:bg-sapphire"
      >
        Book Your Stay <Icon name="lucide:arrow-right" class="size-3.5" />
      </NuxtLink>
    </div>
  </section>
</template>
