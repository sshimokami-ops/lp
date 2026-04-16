<template>
  <section class="relative flex flex-col min-h-screen">
    <!-- Background image + overlays -->
    <div class="absolute inset-0 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1920&auto=format&fit=crop&q=90"
        alt="Japanese ryokan veranda overlooking a garden"
        class="w-full h-full object-cover object-center"
        loading="eager"
      />
      <!-- Gradient overlay: dark top for nav legibility, lighter mid, dark bottom for text -->
      <div class="absolute inset-0 bg-gradient-to-b from-wab-navy-dark/70 via-wab-navy-dark/30 to-wab-navy-dark/75" />
    </div>

    <!-- Navigation -->
    <nav class="relative z-10 flex items-center justify-between px-6 md:px-16 py-7">
      <a
        href="https://wabunka-lux.jp"
        class="font-serif text-xl md:text-2xl text-white tracking-[0.25em] uppercase"
        aria-label="Wabunka homepage"
      >
        Wabunka
      </a>

      <!-- Desktop nav -->
      <div class="hidden md:flex items-center gap-10">
        <a
          href="https://wabunka-lux.jp/japan/"
          class="font-sans text-xs text-white/70 tracking-[0.15em] uppercase hover:text-white transition-colors duration-200"
        >
          Experiences
        </a>
        <a
          href="https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/"
          class="font-sans text-xs text-white/70 tracking-[0.15em] uppercase hover:text-white transition-colors duration-200"
        >
          Stays
        </a>
        <a
          href="https://wabunka-lux.jp/contact/"
          class="font-sans text-xs text-white tracking-[0.15em] uppercase border border-white/40 px-5 py-2.5 hover:bg-white hover:text-wab-navy transition-all duration-300"
        >
          Enquire
        </a>
      </div>

      <!-- Mobile menu button -->
      <button
        class="md:hidden text-white p-2"
        aria-label="Open menu"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
          <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="mobileMenuOpen"
        class="relative z-10 flex flex-col gap-1 px-6 pb-6 md:hidden"
      >
        <a
          href="https://wabunka-lux.jp/japan/"
          class="block py-3 font-sans text-sm text-white/80 tracking-widest uppercase border-b border-white/10"
        >
          Experiences
        </a>
        <a
          href="https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/"
          class="block py-3 font-sans text-sm text-white/80 tracking-widest uppercase border-b border-white/10"
        >
          Stays
        </a>
        <a
          href="https://wabunka-lux.jp/contact/"
          class="block py-3 font-sans text-sm text-white/80 tracking-widest uppercase"
        >
          Enquire
        </a>
      </div>
    </transition>

    <!-- Hero content -->
    <div class="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
      <p class="eyebrow-light mb-6 tracking-ultra">Wabunka · Curated Stays</p>

      <h1 class="hero-title text-white text-5xl md:text-7xl lg:text-8xl xl:text-[6rem] mb-8 max-w-5xl mx-auto">
        Japan Beyond<br />the Surface
      </h1>

      <div class="gold-rule mx-auto mb-8" />

      <p class="font-sans text-base md:text-lg text-white/80 font-light leading-relaxed max-w-xl md:max-w-2xl mb-12">
        Wabunka selects extraordinary ryokans and private villas where reservations are rarely possible, then pairs each stay with encounters — craftsmen, monks, toji, farmers — who reveal the Japan that never appears in guidebooks.
      </p>

      <a href="#experiences" class="btn-primary">
        Explore Curated Stays
      </a>
    </div>

    <!-- Scroll indicator -->
    <div class="relative z-10 flex flex-col items-center gap-3 pb-10">
      <span class="font-sans text-[10px] text-white/40 tracking-ultra uppercase">Scroll</span>
      <div class="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
    </div>
  </section>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)
</script>
