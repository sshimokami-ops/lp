<template>
  <section class="bg-wab-navy py-24 md:py-32 px-6">
    <div class="max-w-6xl mx-auto">
      <!-- Section header -->
      <div class="text-center mb-20">
        <p class="eyebrow-light mb-5">Our Philosophy</p>
        <h2 class="section-title text-white text-3xl md:text-5xl max-w-2xl mx-auto">
          Three Promises We Make to Every Traveller
        </h2>
        <div class="gold-rule mx-auto mt-8" />
      </div>

      <!-- Pillar cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-px bg-white/10">
        <div
          v-for="(pillar, index) in pillars"
          :key="pillar.id"
          class="bg-wab-navy group px-8 md:px-10 py-12 md:py-14 flex flex-col gap-6 hover:bg-wab-navy-dark transition-colors duration-300"
          :class="{ 'border-t border-white/10 md:border-t-0': index > 0 }"
        >
          <!-- Icon -->
          <div class="w-14 h-14 flex items-center justify-center border border-wab-gold/40 group-hover:border-wab-gold transition-colors duration-300">
            <component :is="pillar.icon" class="w-6 h-6 text-wab-gold" />
          </div>

          <!-- Number + label -->
          <div class="flex items-baseline gap-3">
            <span class="font-serif text-5xl text-wab-gold/20 font-light leading-none select-none">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <p class="eyebrow-light tracking-[0.2em]">{{ pillar.label }}</p>
          </div>

          <!-- Title -->
          <h3 class="font-serif text-2xl md:text-3xl text-white font-light leading-snug">
            {{ pillar.title }}
          </h3>

          <!-- Divider -->
          <div class="gold-rule" />

          <!-- Body -->
          <p class="font-sans text-sm md:text-base text-white/60 font-light leading-relaxed">
            {{ pillar.body }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'

// Inline SVG icon components
const IconKey = defineComponent({
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z',
        }),
      ]
    )
  },
})

const IconUsers = defineComponent({
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z',
        }),
      ]
    )
  },
})

const IconCompass = defineComponent({
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          d: 'M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z',
        }),
      ]
    )
  },
})

const pillars = [
  {
    id: 'rare-places',
    label: 'Rare Places',
    title: 'Stays that cannot be found by searching',
    body: 'The most extraordinary ryokans, ancient villas, and private retreats in Japan are not on any booking platform. Wabunka holds direct relationships with properties that open their doors only to guests we introduce.',
    icon: IconKey,
  },
  {
    id: 'living-culture',
    label: 'Living Culture',
    title: 'The people who carry Japan\'s oldest traditions',
    body: 'We arrange private time with craftsmen, tea masters, toji, monks, and fishing families — not as a performance for tourists, but as genuine encounters where knowledge is exchanged and trust is built.',
    icon: IconUsers,
  },
  {
    id: 'deep-japan',
    label: 'Deep Japan',
    title: 'Stories, places, and flavours no guidebook holds',
    body: 'Every Wabunka journey goes beyond the celebrated to the quietly extraordinary — a festival villagers have held for 400 years, a dish whose recipe has never been written down, a path through a forest that leads to something ancient.',
    icon: IconCompass,
  },
]
</script>
