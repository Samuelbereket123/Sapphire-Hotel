<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink text-ivory/80">
    <div class="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div class="facet-divider mb-16 pt-1" />

      <div class="grid gap-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr_1fr]">
        <div>
          <img
            src="/sapphire Addis Hotel.png"
            alt="Sapphire Addis Hotel"
            width="165"
            height="165"
            class="h-20 w-20"
          >
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
            Where every stay becomes a story. A quiet address for travelers who notice detail.
          </p>
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-ivory/50">
            Set in the heart of Addis Ababa, the hotel is finished to international standards
            throughout — furniture, fixtures, and IT systems with complimentary Wi-Fi, plus a
            fully modernized laundry facility with automatic flat-iron equipment.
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
          <p class="eyebrow text-brass-bright">Contact</p>
          <ul class="mt-5 space-y-3 text-sm text-ivory/70">
            <li><a href="tel:+251967423636" class="hover:text-ivory">+251 967 423 636</a></li>
            <li><a href="tel:+251966029383" class="hover:text-ivory">+251 966 029 383</a></li>
            <li><a href="mailto:info@sapphireaddishotel.com" class="hover:text-ivory">info@sapphireaddishotel.com</a></li>
            <li><a href="mailto:marketing@sapphireaddishotel.com" class="hover:text-ivory">marketing@sapphireaddishotel.com</a></li>
          </ul>
        </div>

        <div>
          <p class="eyebrow text-brass-bright">Location</p>
          <ul class="mt-5 space-y-3 text-sm text-ivory/70">
            <li>Namibia Avenue, Bole Sub City</li>
            <li>Wereda 03, Bole Medanialem</li>
            <li>Toward Urael Road, next to Sheger Building</li>
          </ul>
        </div>
      </div>

      <div class="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ivory/10 pt-8 text-xs text-ivory/40 lg:flex-row lg:items-center">
        <p>&copy; {{ year }} Sapphire Addis Hotel. All rights reserved.</p>
        <NuxtLink to="/rooms" class="eyebrow rounded-md border border-ivory/20 px-5 py-2.5 text-ivory/80 hover:border-brass-bright hover:text-brass-bright">
          Book Your Stay
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
