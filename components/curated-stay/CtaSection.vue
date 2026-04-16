<template>
  <section class="relative min-h-[70vh] md:min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-24">
    <!-- Background image + overlay -->
    <div class="absolute inset-0 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1466442929976-97f336a657be?w=1920&auto=format&fit=crop&q=90"
        alt="Sacred Japan — torii gates at dusk"
        class="w-full h-full object-cover"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-wab-navy-dark/50 via-wab-navy-dark/70 to-wab-navy-dark/80" />
    </div>

    <!-- Content -->
    <div class="relative z-10 flex flex-col items-center gap-8 max-w-3xl mx-auto">
      <!-- Decorative element -->
      <div class="flex items-center gap-4">
        <div class="w-10 h-px bg-wab-gold/60" />
        <p class="eyebrow-light tracking-ultra">Begin Your Journey</p>
        <div class="w-10 h-px bg-wab-gold/60" />
      </div>

      <!-- Headline -->
      <h2 class="hero-title text-white text-4xl md:text-6xl lg:text-7xl max-w-2xl">
        The Japan You Are Looking For Exists
      </h2>

      <!-- Sub-copy -->
      <p class="font-sans text-base md:text-lg text-white/70 font-light leading-relaxed max-w-xl">
        Tell us when you want to travel, what moves you, and how long you have. A Wabunka specialist will design something no one else has experienced — and arrange every detail so you can simply arrive and be present.
      </p>

      <!-- Gold divider -->
      <div class="gold-rule" />

      <!-- CTAs -->
      <div class="flex flex-col sm:flex-row items-center gap-4">
        <a
          href="https://wabunka-lux.jp/contact/"
          class="btn-primary"
          target="_blank"
          rel="noopener"
        >
          Begin Your Journey
        </a>
        <a
          href="https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/"
          class="btn-outline-white"
          target="_blank"
          rel="noopener"
        >
          Browse All Stays
        </a>
      </div>

      <!-- Trust note -->
      <p class="font-sans text-xs text-white/40 tracking-wider">
        Response within 24 hours · Fully bespoke arrangements · No booking fee
      </p>
    </div>

    <!-- Footer bar -->
    <div class="absolute bottom-0 left-0 right-0 border-t border-white/10 px-6 md:px-16 py-6">
      <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a
          href="https://wabunka-lux.jp"
          class="font-serif text-lg text-white/80 tracking-[0.25em] uppercase hover:text-white transition-colors"
          target="_blank"
          rel="noopener"
        >
          Wabunka
        </a>
        <div class="flex items-center gap-6">
          <a
            href="https://wabunka-lux.jp/japan/"
            class="font-sans text-xs text-white/50 tracking-widest uppercase hover:text-white/80 transition-colors"
            target="_blank"
            rel="noopener"
          >
            Experiences
          </a>
          <a
            href="https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/"
            class="font-sans text-xs text-white/50 tracking-widest uppercase hover:text-white/80 transition-colors"
            target="_blank"
            rel="noopener"
          >
            Curated Stays
          </a>
          <a
            href="https://wabunka-lux.jp/contact/"
            class="font-sans text-xs text-white/50 tracking-widest uppercase hover:text-white/80 transition-colors"
            target="_blank"
            rel="noopener"
          >
            Contact
          </a>
        </div>
        <p class="font-sans text-xs text-white/30">
          © {{ new Date().getFullYear() }} Wabunka. All rights reserved.
        </p>
      </div>
    </div>
  </section>
</template>
