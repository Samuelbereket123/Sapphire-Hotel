<script setup lang="ts">
defineProps<{
  open: boolean
  links: { label: string; to: string }[]
}>()

defineEmits<{ 'update:open': [value: boolean] }>()
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 -translate-y-2"
    enter-to-class="opacity-100 translate-y-0"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0"
    leave-to-class="opacity-0 -translate-y-2"
  >
    <div v-if="open" class="border-t border-ink/10 bg-ivory px-6 py-8 lg:hidden">
      <nav class="flex flex-col gap-6">
        <NuxtLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="eyebrow text-ink/80"
          @click="$emit('update:open', false)"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink
          to="/rooms"
          class="eyebrow mt-2 rounded-md border border-ink/20 px-6 py-3 text-center text-ink"
          @click="$emit('update:open', false)"
        >
          Book Your Stay
        </NuxtLink>
      </nav>
    </div>
  </Transition>
</template>
