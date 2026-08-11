<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink text-ivory/80">
    <div class="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div class="facet-divider mb-16 pt-1" />

      <div class="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p class="font-display text-2xl text-ivory">
            Saphire <span class="text-brass-bright">Hotel</span>
          </p>
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
            Where every stay becomes a story. A quiet address for travelers who notice detail.
          </p>
          <div class="mt-6 flex gap-4">
            <a href="#" aria-label="Instagram" class="text-ivory/60 transition-colors hover:text-brass-bright">
              <Icon name="lucide:instagram" class="size-5" />
            </a>
            <a href="#" aria-label="Facebook" class="text-ivory/60 transition-colors hover:text-brass-bright">
              <Icon name="lucide:facebook" class="size-5" />
            </a>
            <a href="#" aria-label="Email" class="text-ivory/60 transition-colors hover:text-brass-bright">
              <Icon name="lucide:mail" class="size-5" />
            </a>
          </div>
        </div>

        <div>
          <p class="eyebrow text-brass-bright">Explore</p>
          <ul class="mt-5 space-y-3 text-sm text-ivory/70">
            <li><NuxtLink to="/rooms" class="hover:text-ivory">Rooms & Suites</NuxtLink></li>
            <li><NuxtLink to="/#experience" class="hover:text-ivory">Experience</NuxtLink></li>
            <li><NuxtLink to="/#amenities" class="hover:text-ivory">Amenities</NuxtLink></li>
            <li><NuxtLink to="/#gallery" class="hover:text-ivory">Gallery</NuxtLink></li>
          </ul>
        </div>

        <div>
          <p class="eyebrow text-brass-bright">Booking</p>
          <ul class="mt-5 space-y-3 text-sm text-ivory/70">
            <li><NuxtLink to="/rooms" class="hover:text-ivory">Check Availability</NuxtLink></li>
            <li><NuxtLink to="/#contact" class="hover:text-ivory">Contact Reservations</NuxtLink></li>
            <li><a href="#" class="hover:text-ivory">Privacy Policy</a></li>
            <li><a href="#" class="hover:text-ivory">Terms & Conditions</a></li>
          </ul>
        </div>

        <div id="contact">
          <p class="eyebrow text-brass-bright">Visit</p>
          <ul class="mt-5 space-y-3 text-sm text-ivory/70">
            <li>Bole Road, Addis Ababa, Ethiopia</li>
            <li>+251 11 234 5678</li>
            <li>reservations@saphirehotel.com</li>
          </ul>
        </div>
      </div>

      <div class="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/40 lg:flex-row lg:items-center">
        <p>&copy; {{ year }} Saphire Hotel. All rights reserved.</p>
        <NuxtLink to="/rooms" class="eyebrow border border-ivory/20 px-5 py-2.5 text-ivory/80 hover:border-brass-bright hover:text-brass-bright">
          Book Your Stay
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
