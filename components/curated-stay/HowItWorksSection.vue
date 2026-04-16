<template>
  <section class="bg-wab-offwhite py-24 md:py-32 px-6">
    <div class="max-w-5xl mx-auto">
      <!-- Section header -->
      <div class="text-center mb-20">
        <p class="eyebrow mb-5">The Process</p>
        <h2 class="section-title text-wab-navy text-3xl md:text-5xl max-w-xl mx-auto">
          How a Wabunka Journey Begins
        </h2>
        <div class="gold-rule mx-auto mt-8" />
      </div>

      <!-- Steps -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
        <!-- Connecting line (desktop only) -->
        <div
          class="hidden md:block absolute top-8 left-[calc(33.3%+2rem)] right-[calc(33.3%+2rem)] h-px bg-wab-sand"
          aria-hidden="true"
        />

        <div
          v-for="(step, index) in steps"
          :key="step.number"
          class="flex flex-col items-center md:items-start text-center md:text-left gap-5"
        >
          <!-- Number circle -->
          <div class="relative z-10 w-16 h-16 flex items-center justify-center border border-wab-gold bg-wab-offwhite">
            <span class="font-serif text-2xl text-wab-gold font-light">{{ step.number }}</span>
          </div>

          <!-- Step label -->
          <p class="eyebrow">{{ step.label }}</p>

          <!-- Step title -->
          <h3 class="font-serif text-2xl md:text-3xl text-wab-navy font-light leading-snug">
            {{ step.title }}
          </h3>

          <!-- Divider -->
          <div class="gold-rule" :class="{ 'mx-auto md:mx-0': true }" />

          <!-- Description -->
          <p class="font-sans text-sm text-wab-stone font-light leading-relaxed">
            {{ step.description }}
          </p>
        </div>
      </div>

      <!-- Bottom note -->
      <div class="mt-20 border border-wab-sand px-8 py-8 md:px-12 md:py-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
        <div class="flex-shrink-0">
          <svg class="w-8 h-8 text-wab-gold" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </div>
        <div>
          <p class="font-serif text-xl md:text-2xl text-wab-navy font-light italic mb-2">
            "Wabunka arrangements are entirely bespoke."
          </p>
          <p class="font-sans text-sm text-wab-stone font-light leading-relaxed">
            No two journeys are identical. We work within your dates, interests, and pace to craft an experience that fits no one else. Enquire and a specialist will be in touch within 24 hours.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: '01',
    label: 'Step One',
    title: 'Browse & Choose',
    description:
      'Explore our curated selection of stays and experiences. Each one is chosen for its rarity, the quality of the host relationship, and its ability to reveal something genuinely unexpected about Japan.',
  },
  {
    number: '02',
    label: 'Step Two',
    title: 'Curated Guidance',
    description:
      'A Wabunka specialist — fluent in Japanese, versed in culture — works with you directly. We handle all arrangements: reservations, transportation, introductions, and private access.',
  },
  {
    number: '03',
    label: 'Step Three',
    title: 'Arrive & Immerse',
    description:
      'Show up with an open mind. The innkeeper is waiting at the door. The artisan has prepared the studio. The toji has unlocked the fermentation room. Everything else unfolds from there.',
  },
]
</script>
