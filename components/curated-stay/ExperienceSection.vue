<template>
  <section id="experiences" class="bg-wab-offwhite py-24 md:py-32">
    <!-- Section header -->
    <div class="text-center px-6 mb-14">
      <p class="eyebrow mb-5">Experience Types</p>
      <h2 class="section-title text-wab-navy text-3xl md:text-5xl max-w-2xl mx-auto">
        Find Your Japan
      </h2>
      <div class="gold-rule mx-auto mt-8" />
      <p class="font-sans text-sm md:text-base text-wab-stone font-light mt-6 max-w-xl mx-auto leading-relaxed">
        Fifteen exceptional experiences across five categories — each one arranged exclusively through Wabunka.
      </p>
    </div>

    <!-- Category tabs -->
    <div class="px-6 mb-12">
      <!-- Scrollable tab bar -->
      <div class="max-w-6xl mx-auto">
        <div class="flex gap-0 overflow-x-auto scrollbar-hide border-b border-wab-sand">
          <button
            v-for="cat in categories"
            :key="cat.id"
            class="flex-shrink-0 flex flex-col items-start gap-1 px-5 py-4 font-sans text-xs font-medium tracking-[0.12em] uppercase border-b-2 transition-all duration-200 whitespace-nowrap"
            :class="
              activeCategory === cat.id
                ? 'border-wab-gold text-wab-navy'
                : 'border-transparent text-wab-stone hover:text-wab-charcoal hover:border-wab-sand'
            "
            @click="activeCategory = cat.id"
          >
            {{ cat.label }}
            <span
              class="font-sans text-[10px] font-normal tracking-wider normal-case"
              :class="activeCategory === cat.id ? 'text-wab-gold' : 'text-wab-stone/60'"
            >
              {{ cat.labelJa }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Experience cards grid -->
    <div class="px-6">
      <div class="max-w-6xl mx-auto">
        <transition-group
          tag="div"
          name="card-fade"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <article
            v-for="exp in filteredExperiences"
            :key="exp.id"
            class="group bg-white card-shadow card-shadow-hover flex flex-col overflow-hidden"
          >
            <!-- Image -->
            <div class="relative overflow-hidden aspect-[4/3]">
              <img
                :src="exp.image"
                :alt="exp.name"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <!-- Region badge -->
              <div class="absolute top-4 left-4">
                <span class="bg-wab-navy/80 backdrop-blur-sm text-white font-sans text-[10px] tracking-[0.15em] uppercase px-3 py-1.5">
                  {{ exp.region }}
                </span>
              </div>
            </div>

            <!-- Content -->
            <div class="flex flex-col flex-1 p-6 md:p-7">
              <!-- Location -->
              <p class="font-sans text-xs text-wab-stone tracking-widest uppercase mb-2">
                {{ exp.location }}
              </p>

              <!-- Name -->
              <h3 class="font-serif text-xl md:text-2xl text-wab-navy font-light leading-snug mb-3">
                {{ exp.name }}
              </h3>

              <!-- Highlight -->
              <p class="font-sans text-sm text-wab-charcoal font-medium italic mb-4 leading-snug">
                "{{ exp.highlight }}"
              </p>

              <!-- Description -->
              <p class="font-sans text-sm text-wab-stone font-light leading-relaxed mb-6 flex-1">
                {{ exp.description }}
              </p>

              <!-- Footer: price + link -->
              <div class="flex items-center justify-between pt-5 border-t border-wab-sand">
                <span class="font-sans text-xs text-wab-charcoal font-medium tracking-wide">
                  {{ exp.price }}
                </span>
                <a
                  :href="exp.link"
                  class="font-sans text-xs text-wab-gold font-medium tracking-[0.15em] uppercase hover:text-wab-gold-light transition-colors duration-200 flex items-center gap-1.5"
                  target="_blank"
                  rel="noopener"
                >
                  View Details
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        </transition-group>
      </div>
    </div>

    <!-- View all CTA -->
    <div class="text-center mt-14 px-6">
      <a
        href="https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/"
        class="btn-outline-gold"
        target="_blank"
        rel="noopener"
      >
        View All Curated Stays
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
const { categories, experiences } = useCuratedStaysData()

const activeCategory = ref<string>(categories[0].id)

const filteredExperiences = computed(() =>
  experiences.filter((e) => e.category === activeCategory.value)
)
</script>

<style scoped>
/* Smooth card transition when switching tabs */
.card-fade-enter-active,
.card-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.card-fade-enter-from,
.card-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

/* Hide scrollbar on tab bar */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
