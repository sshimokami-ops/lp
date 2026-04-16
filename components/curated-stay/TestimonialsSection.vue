<template>
  <section class="bg-wab-sand py-24 md:py-32 px-6">
    <div class="max-w-6xl mx-auto">
      <!-- Section header -->
      <div class="text-center mb-16">
        <p class="eyebrow mb-5">Guest Voices</p>
        <h2 class="section-title text-wab-navy text-3xl md:text-5xl max-w-2xl mx-auto">
          What Travellers Carry Home
        </h2>
        <div class="gold-rule mx-auto mt-8" />
      </div>

      <!-- Testimonials grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <blockquote
          v-for="t in testimonials"
          :key="t.id"
          class="bg-white p-8 md:p-10 flex flex-col gap-6 card-shadow relative"
        >
          <!-- Large quote mark -->
          <span
            class="absolute top-6 right-8 font-serif text-7xl text-wab-gold/15 leading-none select-none pointer-events-none"
            aria-hidden="true"
          >
            "
          </span>

          <!-- Tag / category badge -->
          <p class="eyebrow text-wab-gold text-[10px] tracking-ultra">{{ t.tag }}</p>

          <!-- Quote text -->
          <p class="font-serif text-lg md:text-xl text-wab-navy font-light italic leading-relaxed relative z-10">
            "{{ t.quote }}"
          </p>

          <!-- Divider -->
          <div class="gold-rule" />

          <!-- Author -->
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-wab-sand">
              <img
                :src="t.image"
                :alt="t.name"
                class="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <p class="font-sans text-sm text-wab-navy font-medium">{{ t.name }}</p>
              <p class="font-sans text-xs text-wab-stone">{{ t.location }}</p>
            </div>
          </div>
        </blockquote>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { testimonials } = useCuratedStaysData()
</script>
