<template>
  <section class="bg-wab-navy-dark py-24 md:py-32">
    <!-- Section header -->
    <div class="text-center px-6 mb-20">
      <p class="eyebrow-light mb-5">Signature Experiences</p>
      <h2 class="section-title text-white text-3xl md:text-5xl max-w-2xl mx-auto">
        Two Journeys That Stay With You
      </h2>
      <div class="gold-rule mx-auto mt-8" />
      <p class="font-sans text-sm md:text-base text-white/50 font-light mt-6 max-w-xl mx-auto leading-relaxed">
        These are not itineraries. They are introductions — to a place, to its people, to the Japan that rewards the curious.
      </p>
    </div>

    <!-- Story blocks -->
    <div class="flex flex-col gap-0">
      <article
        v-for="(story, index) in featuredStories"
        :key="story.id"
        class="relative"
      >
        <!-- Main layout: image + text side by side (alternating) -->
        <div
          class="grid grid-cols-1 lg:grid-cols-2"
          :class="{ 'lg:flex-row-reverse': index % 2 !== 0 }"
        >
          <!-- Image block -->
          <div
            class="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[560px]"
            :class="index % 2 !== 0 ? 'lg:order-2' : 'lg:order-1'"
          >
            <img
              :src="story.image"
              :alt="story.title"
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <!-- Dark overlay -->
            <div class="absolute inset-0 bg-wab-navy-dark/30" />
            <!-- Label badge -->
            <div class="absolute bottom-6 left-6">
              <span class="eyebrow-light bg-wab-navy-dark/80 backdrop-blur-sm px-4 py-2 border-l-2 border-wab-gold">
                {{ story.label }}
              </span>
            </div>
          </div>

          <!-- Text block -->
          <div
            class="flex flex-col justify-center px-8 py-14 md:px-14 md:py-16 lg:px-16"
            :class="[
              index % 2 !== 0 ? 'lg:order-1 bg-wab-navy' : 'lg:order-2 bg-wab-charcoal/80',
            ]"
          >
            <!-- Inn info -->
            <div class="mb-8">
              <p class="eyebrow-light mb-3">{{ story.inn.founded }}</p>
              <h3 class="font-serif text-3xl md:text-4xl text-white font-light leading-tight mb-2">
                {{ story.inn.name }}
              </h3>
              <div class="gold-rule mb-5" />
              <p class="font-sans text-sm text-white/60 font-light leading-relaxed">
                {{ story.inn.description }}
              </p>
            </div>

            <!-- Experience points -->
            <div class="mb-10">
              <p class="eyebrow-light mb-4 text-wab-gold-pale">What You Will Experience</p>
              <ul class="flex flex-col gap-3">
                <li
                  v-for="(point, i) in story.experiencePoints"
                  :key="i"
                  class="flex items-start gap-3"
                >
                  <span class="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-wab-gold" />
                  <span class="font-sans text-sm text-white/70 font-light leading-relaxed">{{ point }}</span>
                </li>
              </ul>
            </div>

            <!-- CTA -->
            <div>
              <a
                :href="story.link"
                class="btn-outline-white"
                target="_blank"
                rel="noopener"
              >
                Enquire About This Stay
              </a>
            </div>
          </div>
        </div>

        <!-- Host panel: full width below each story -->
        <div class="bg-wab-navy border-t border-white/5 px-8 py-10 md:px-16 md:py-12">
          <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
            <!-- Host photo -->
            <div class="flex-shrink-0">
              <div class="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-wab-gold/40">
                <img
                  :src="story.host.image"
                  :alt="story.host.name"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <!-- Host quote -->
            <div class="flex-1">
              <p class="eyebrow-light mb-3">Meet the Host</p>
              <blockquote class="font-serif text-lg md:text-xl text-white font-light italic leading-relaxed mb-4">
                {{ story.host.quote }}
              </blockquote>
              <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span class="font-sans text-sm text-white font-medium">{{ story.host.name }}</span>
                <span class="hidden sm:block text-wab-gold/40">·</span>
                <span class="font-sans text-xs text-wab-stone">{{ story.host.title }}</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const { featuredStories } = useCuratedStaysData()
</script>
