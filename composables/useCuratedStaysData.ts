export interface Experience {
  id: string
  category: 'ryokan' | 'artisan' | 'sacred' | 'culinary' | 'rural'
  name: string
  location: string
  region: string
  highlight: string
  description: string
  price: string
  image: string
  link: string
}

export interface Category {
  id: Experience['category']
  label: string
  labelJa: string
}

export interface FeaturedStory {
  id: string
  title: string
  subtitle: string
  label: string
  inn: {
    name: string
    founded: string
    description: string
  }
  host: {
    name: string
    title: string
    quote: string
    image: string
  }
  experiencePoints: string[]
  image: string
  link: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  location: string
  tag: string
  image: string
}

export const useCuratedStaysData = () => {
  const categories: Category[] = [
    { id: 'ryokan', label: 'Historic Ryokan & Villas', labelJa: '旅館・ヴィラ' },
    { id: 'artisan', label: 'Artisan Encounters', labelJa: '職人・工芸' },
    { id: 'sacred', label: 'Sacred & Spiritual', labelJa: '神社・禅' },
    { id: 'culinary', label: 'Culinary Journeys', labelJa: '食・発酵' },
    { id: 'rural', label: 'Rural & Nature', labelJa: '農村・自然' },
  ]

  const experiences: Experience[] = [
    // ── Historic Ryokan & Villas ──────────────────────────────────
    {
      id: 'hiiragiya',
      category: 'ryokan',
      name: 'Hiiragiya Ryokan',
      location: 'Kyoto',
      region: 'Kansai',
      highlight: 'Two centuries of welcoming Japan\'s finest guests',
      description:
        'Founded in 1818, this family-run inn has sheltered samurai, novelists, and royalty. Cypress baths, kaiseki cuisine, and a private garden unchanged for 200 years.',
      price: 'From ¥85,000 / night',
      image:
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'beniya-mukayu',
      category: 'ryokan',
      name: 'Beniya Mukayu',
      location: 'Kaga Onsen, Ishikawa',
      region: 'Hokuriku',
      highlight: 'Minimalist mountain spa — no two rooms alike',
      description:
        'Deep in a cedar forest above Kaga Onsen, this inn elevates wabi-sabi to an art form. Private rotenburo, seasonal kaiseki, and absolute quiet.',
      price: 'From ¥120,000 / night',
      image:
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'hoshinoya-kyoto',
      category: 'ryokan',
      name: 'Hoshinoya Kyoto',
      location: 'Arashiyama, Kyoto',
      region: 'Kansai',
      highlight: 'Accessible only by boat up the Oi River',
      description:
        'Surrounded by mountains and maple forest, this inn is reached by private water taxi. No roads. No crowds. Only the river, the trees, and Kyoto\'s oldest traditions.',
      price: 'From ¥95,000 / night',
      image:
        'https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    // ── Artisan Encounters ────────────────────────────────────────
    {
      id: 'nishijin',
      category: 'artisan',
      name: 'Nishijin Textile Studio',
      location: 'Kyoto',
      region: 'Kansai',
      highlight: 'Weave imperial silk with a 4th-generation craftsman',
      description:
        'In a 200-year-old machiya townhouse, master weaver Tanaka-san shares the secrets of Nishijin-ori — the silk still woven for imperial ceremonies today.',
      price: 'From ¥45,000 / person',
      image:
        'https://images.unsplash.com/photo-1565992441121-4367776cd009?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'kutani',
      category: 'artisan',
      name: 'Kutani Porcelain Workshop',
      location: 'Kanazawa, Ishikawa',
      region: 'Hokuriku',
      highlight: 'Paint your own piece of 370-year-old heritage',
      description:
        'Kutani ware\'s vivid overlaze colours have graced samurai tables since 1655. Work alongside a master potter in Kanazawa\'s old crafts quarter, and take your piece home.',
      price: 'From ¥35,000 / person',
      image:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'wajima',
      category: 'artisan',
      name: 'Wajima Lacquerware Atelier',
      location: 'Noto Peninsula, Ishikawa',
      region: 'Hokuriku',
      highlight: 'Japan\'s most prized lacquer art — made in front of you',
      description:
        'The Yamashita family has applied urushi lacquer for five generations. Their atelier opens exclusively to Wabunka guests for a private morning session with the master.',
      price: 'From ¥60,000 / person',
      image:
        'https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    // ── Sacred & Spiritual ────────────────────────────────────────
    {
      id: 'koyasan',
      category: 'sacred',
      name: 'Koyasan Temple Stay',
      location: 'Koyasan, Wakayama',
      region: 'Kansai',
      highlight: 'Sleep within Shingon Buddhism\'s sacred mountain',
      description:
        'Founded by Kobo Daishi in 816 AD, Koyasan is among Japan\'s holiest sites. Stay in a shukubo temple lodging and join monks for dawn ceremonies in lantern-lit corridors.',
      price: 'From ¥35,000 / night',
      image:
        'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'zen-daitokuji',
      category: 'sacred',
      name: 'Private Zen Retreat',
      location: 'Daitokuji, Kyoto',
      region: 'Kansai',
      highlight: 'Dawn zazen with a roshi at a sub-temple closed to tourists',
      description:
        'Enter the private garden of a Rinzai Zen sub-temple before the tourist day begins. Sit in silence with the abbot. Tea ceremony follows in the moss garden.',
      price: 'From ¥55,000 / person',
      image:
        'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'izumo',
      category: 'sacred',
      name: 'Izumo Taisha Ritual Access',
      location: 'Izumo, Shimane',
      region: 'Chugoku',
      highlight: 'Private purification ceremony unseen by ordinary visitors',
      description:
        'Japan\'s oldest shrine, home to the kami of love and destiny. A head priest guides you through a private misogi purification in chambers closed to the general public.',
      price: 'From ¥80,000 / person',
      image:
        'https://images.unsplash.com/photo-1492571350019-22de08371fd3?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    // ── Culinary Journeys ─────────────────────────────────────────
    {
      id: 'sake-nada',
      category: 'culinary',
      name: 'Sakagura of Nada',
      location: 'Kobe, Hyogo',
      region: 'Kansai',
      highlight: 'Taste directly from cedar barrels with the toji',
      description:
        'Nada produces a third of Japan\'s finest sake. Toji Yamamoto-san leads a private tour of his family\'s 1845 brewery, ending with a cedar-barrel tasting of unreleased vintages.',
      price: 'From ¥40,000 / person',
      image:
        'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'tsukiji-chefs-table',
      category: 'culinary',
      name: 'Private Tsukiji Chef\'s Table',
      location: 'Tokyo',
      region: 'Kanto',
      highlight: 'A seven-course tasting written before the market opens',
      description:
        'Chef Kimura began his career at 4 a.m. at Tsukiji. He now welcomes just four guests to his counter for a menu sourced in the dark and plated at first light.',
      price: 'From ¥65,000 / person',
      image:
        'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'fermentation-nagano',
      category: 'culinary',
      name: 'Fermentation Village',
      location: 'Nagano',
      region: 'Chubu',
      highlight: 'Miso, sake, and soy — Japan\'s oldest living food traditions',
      description:
        'Deep in a Nagano valley, the Murase family has fermented miso and koji for seven generations. A private full-day immersion into the alchemy of Japanese flavour.',
      price: 'From ¥55,000 / person',
      image:
        'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    // ── Rural & Nature ────────────────────────────────────────────
    {
      id: 'satoyama-gifu',
      category: 'rural',
      name: 'Satoyama Farmstay',
      location: 'Hida, Gifu',
      region: 'Chubu',
      highlight: 'Tend rice paddies at dawn, soak in rotenburo at dusk',
      description:
        'A working rice farm in the Japanese Alps, opened to guests with the same hospitality reserved for family. The Fujii family cooks, guides, and shares their world.',
      price: 'From ¥28,000 / night',
      image:
        'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'yakushima',
      category: 'rural',
      name: 'Yakushima Cedar Lodge',
      location: 'Yakushima, Kagoshima',
      region: 'Kyushu',
      highlight: 'Ancient trees, a private lodge, and untouched wilderness',
      description:
        'Yakushima\'s cedar forests predate civilisation. Stay in a private lodge on the edge of UNESCO wilderness, guided by Kobayashi-san who has walked these mountains for thirty years.',
      price: 'From ¥50,000 / night',
      image:
        'https://images.unsplash.com/photo-1503899036084-a340bd573f37?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'noto-fishermen',
      category: 'rural',
      name: 'Noto Peninsula Fishermen',
      location: 'Noto, Ishikawa',
      region: 'Hokuriku',
      highlight: 'Wake at 3 a.m. and haul nets with a fishing family',
      description:
        'The Noto coastline feeds Japan\'s finest restaurants. Join the Maeda family before dawn, then return for a breakfast of just-caught seafood on the cliffs above the sea.',
      price: 'From ¥38,000 / person',
      image:
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
  ]

  const featuredStories: FeaturedStory[] = [
    {
      id: 'hiiragiya-maiko',
      title: 'Where Kyoto\'s Secrets Still Live',
      subtitle: 'A private evening at Hiiragiya Ryokan, with maiko, kaiseki, and the innkeeper\'s own tea garden',
      label: 'Kyoto · Historic Ryokan',
      inn: {
        name: 'Hiiragiya Ryokan',
        founded: 'Founded 1818',
        description:
          'Tucked behind a noren curtain in central Kyoto, Hiiragiya has hosted heads of state, Nobel laureates, and literary giants — yet it receives fewer than twenty guests at a time. The rooms are shoji and cedar, the garden unchanged for a century.',
      },
      host: {
        name: 'Nishimura Tomoko',
        title: '5th-generation innkeeper, Hiiragiya Ryokan',
        quote:
          '"Every guest should leave with something they cannot find anywhere else in the world. That is the standard my great-great-grandfather set, and the one we keep."',
        image:
          'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&auto=format&fit=crop&q=80',
      },
      experiencePoints: [
        'Private arrival welcome with sencha in the inner garden',
        'Nine-course kaiseki dinner prepared by the inn\'s head chef',
        'Intimate maiko performance in the tatami reception room — not a stage show, a conversation',
        'Morning tea ceremony with Nishimura-san in the moss garden',
      ],
      image:
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&auto=format&fit=crop&q=85',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
    {
      id: 'hida-sake',
      title: 'The Ancient Flavours of Mountain Japan',
      subtitle: 'A 400-year-old merchant house in Hida-Furukawa, and a sake brewery that has never used machinery',
      label: 'Hida, Gifu · Culinary & Ryokan',
      inn: {
        name: 'Sumiyoshi-ya',
        founded: 'Restored Edo-era merchant house',
        description:
          'In a street of white-walled kura storehouses, Sumiyoshi-ya stands where it has always stood — a merchant house converted with quiet devotion. Irori hearths glow. The smell of cedar and old tatami fills every room.',
      },
      host: {
        name: 'Watanabe Masaru',
        title: 'Toji (master brewer), Watanabe Sake Brewery, est. 1870',
        quote:
          '"The rice speaks, if you listen. After thirty years, I begin to understand what it is trying to say. Sake is not made — it is coaxed."',
        image:
          'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&auto=format&fit=crop&q=80',
      },
      experiencePoints: [
        'Private walk through the kura district at dusk with a local guide',
        'Pre-dawn access to the koji room — the heart of sake fermentation',
        'Side-by-side mash-stirring with Watanabe-san and the brewery crew',
        'Tasting of four unpublished vintages, still in the cedar barrel',
      ],
      image:
        'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&auto=format&fit=crop&q=85',
      link: 'https://wabunka-lux.jp/japan/accommodation-and-experiential-stays/',
    },
  ]

  const testimonials: Testimonial[] = [
    {
      id: 't1',
      quote:
        'We\'ve travelled everywhere — Amalfi, Rajasthan, Patagonia. Nothing prepared us for sitting with a 78-year-old ceramic master as he explained, through our interpreter, exactly why a single brushstroke takes forty years to perfect. That moment is irreplaceable.',
      name: 'James & Sarah M.',
      location: 'San Francisco, California',
      tag: 'Artisan Encounter · Kanazawa',
      image:
        'https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?w=200&auto=format&fit=crop&q=80',
    },
    {
      id: 't2',
      quote:
        'The innkeeper\'s son took us to a neighbourhood matsuri that no tourist ever sees. We danced. We ate food I still can\'t identify. A grandmother handed me a bowl of something she had been making for fifty years. Wabunka arranged every detail — all we had to do was show up open.',
      name: 'Charlotte B.',
      location: 'London, United Kingdom',
      tag: 'Rural & Local Festival · Gifu',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80',
    },
    {
      id: 't3',
      quote:
        'I had read about wabi-sabi for years. Beniya Mukayu made me feel it. The silence, the imperfect brushwork on the bowl, the rotenburo in the snow — Wabunka found a place that embodies everything I had only read about. This is why I travel.',
      name: 'Michael T.',
      location: 'New York, USA',
      tag: 'Historic Ryokan · Kaga Onsen',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    },
  ]

  return { categories, experiences, featuredStories, testimonials }
}
