/*
  Destination collections, grouped by landscape.

  The supplied photographs carry no location data, so these pages describe the
  landscapes the photos show rather than naming places. When a collection is
  tied to a verified real place, fill in `location`:

    location: {
      name: 'Place, Region, Country',
      lat: 46.5,   // decimal degrees
      lng: 11.7,
      note: 'How to get there in one or two sentences.',
    }

  Adding coordinates turns on the interactive map and the live weather panel
  for that page automatically.
*/

export const seasons = ['Spring', 'Summer', 'Autumn', 'Winter']

export const landscapes = [
  {
    slug: 'high-peaks',
    name: 'High peaks',
    title: 'High peaks & alpine meadows',
    tagline: 'Rock walls, cloud lines and the small huts that sit beneath them.',
    hero: 'alpine-hut-peaks',
    wide: 'mountain-cloud-summit',
    gallery: ['alpine-hut-peaks', 'mountain-cloud-summit', 'hilltop-viewpoint', 'alpine-lake-shore'],
    seasons: ['Summer', 'Autumn'],
    activities: ['Hiking', 'Photography', 'Hut stays'],
    experiences: ['mountain', 'adventure', 'photography'],
    overview: [
      'Mountain country rewards early starts. Cloud tends to build over high ground as the day warms, so the clearest views of summits often come in the first hours after sunrise and again in the softer light before dusk.',
      'Alpine meadows sit between the treeline and the rock. In summer they are green and full of flowers; by autumn the grass turns gold, as in the hut photograph on this page.',
    ],
    bestTime: {
      summary: 'Summer to early autumn',
      text: 'In most Northern Hemisphere ranges, high trails are usually free of snow from late June to September. Autumn brings calmer, clearer days but shorter daylight, and huts begin to close for the season.',
    },
    highlights: [
      { title: 'Sunrise on the rock', text: 'Limestone and granite faces catch warm light minutes before the valley floor does.' },
      { title: 'Meadow huts', text: 'Timber huts and hay barns give scale to the peaks behind them.' },
      { title: 'Cloud inversions', text: 'On still mornings, cloud can settle in the valleys below you.' },
    ],
    recommendations: [
      'Check the mountain weather forecast the evening before and again in the morning.',
      'Plan to be off exposed ridges by early afternoon when storms are forecast.',
      'Carry a warm layer and a waterproof even in summer; temperatures drop with height.',
    ],
    nearby: ['still-waters', 'wild-meadows'],
    location: null,
  },
  {
    slug: 'still-waters',
    name: 'Still waters',
    title: 'Lakes & still waters',
    tagline: 'Clear lakes, mirrored trees and slow water at the end of the day.',
    hero: 'alpine-lake-shore',
    wide: 'treeline-reflection',
    gallery: ['alpine-lake-shore', 'treeline-reflection', 'coast-long-exposure'],
    seasons: ['Spring', 'Summer', 'Autumn'],
    activities: ['Lakeside walks', 'Swimming', 'Photography'],
    experiences: ['nature', 'family', 'photography'],
    overview: [
      'The colour of a mountain lake comes from depth, light and fine rock sediment carried in by meltwater. On bright days the shallows turn turquoise while deeper water stays dark green.',
      'Reflections are best when there is no wind, which is often early in the morning. A long exposure smooths moving water into a soft surface, like the shoreline image in this collection.',
    ],
    bestTime: {
      summary: 'Late spring to early autumn',
      text: 'Meltwater keeps lake colour strongest in early summer. Mountain lakes stay cold all year, so swimming is brief and best on warm afternoons.',
    },
    highlights: [
      { title: 'Glassy mornings', text: 'Wind usually picks up later in the day, so reflections are clearest early.' },
      { title: 'Shoreline paths', text: 'Many lakes have level loop paths that suit relaxed walks.' },
      { title: 'Colour shifts', text: 'Turquoise, green and slate appear as the sun moves and cloud passes.' },
    ],
    recommendations: [
      'Swim only where it is permitted, and stay close to shore in cold water.',
      'Bring a tripod or rest your camera on a rock for long exposures.',
      'Leave pebbles, plants and wood where you find them.',
    ],
    nearby: ['high-peaks', 'open-coast'],
    location: null,
  },
  {
    slug: 'open-coast',
    name: 'Open coast',
    title: 'Open coast & warm shores',
    tagline: 'Breaking surf, leaning palms and beaches that empty out at dusk.',
    hero: 'breaking-waves-sail',
    wide: 'palm-blue-sky',
    gallery: ['breaking-waves-sail', 'palm-blue-sky', 'coast-long-exposure'],
    video: 'beach-dusk',
    seasons: ['Spring', 'Summer', 'Autumn'],
    activities: ['Beach time', 'Sailing', 'Coastal walks'],
    experiences: ['luxury', 'family', 'adventure'],
    overview: [
      'Coastlines change by the hour. Tides move the waterline, wind shapes the surf and the light shifts from hard midday blue to the warm, low glow seen in the beach film on this page.',
      'Rocky points throw up spray when swell arrives; sheltered bays stay calm. Choosing between them is the simplest way to pick between drama and rest.',
    ],
    bestTime: {
      summary: 'Depends on the coast',
      text: 'Warm-water coasts each have their own dry and wet seasons, and some have storm seasons. Check the local climate for the specific shore before you book.',
    },
    highlights: [
      { title: 'Golden hour on the sand', text: 'The hour before sunset gives soft light and quieter beaches.' },
      { title: 'Surf on the rocks', text: 'Swell against headlands is spectacular from a safe distance.' },
      { title: 'Sail on the horizon', text: 'Calm, steady wind days are the ones for time on the water.' },
    ],
    recommendations: [
      'Swim at lifeguarded beaches and learn the local flag system.',
      'Stay well back from rocks when waves are breaking over them.',
      'Use reef-safe sunscreen and carry more water than you think you need.',
    ],
    nearby: ['still-waters', 'wild-meadows'],
    location: null,
  },
  {
    slug: 'autumn-forests',
    name: 'Autumn forests',
    title: 'Autumn forests',
    tagline: 'Larch gold, maple red and quiet roads under the canopy.',
    hero: 'autumn-forest-road',
    wide: 'autumn-canopy',
    gallery: ['autumn-forest-road', 'autumn-canopy', 'berries-distant-spire'],
    seasons: ['Autumn'],
    activities: ['Forest walks', 'Scenic drives', 'Photography'],
    experiences: ['nature', 'cultural', 'photography'],
    overview: [
      'Autumn colour arrives when trees stop producing green chlorophyll and the yellow and red pigments show through. Larches are unusual conifers that turn gold and drop their needles.',
      'Forest roads and old paths make easy routes through the colour. Look up as well as ahead: the canopy against a blue sky is often the strongest view.',
    ],
    bestTime: {
      summary: 'Mid-autumn, varies by year',
      text: 'Peak colour usually lasts only a couple of weeks and moves from higher, cooler ground down into the valleys. Local foliage reports give the best timing.',
    },
    highlights: [
      { title: 'Golden larches', text: 'Bright yellow among dark pines, as on the forest road in this collection.' },
      { title: 'The canopy from below', text: 'Maple leaves backlit by the sun glow orange and red.' },
      { title: 'Villages in colour', text: 'Old towers and spires framed by autumn trees and berries.' },
    ],
    recommendations: [
      'Go on weekdays if you can; popular colour routes get busy at weekends.',
      'Wet leaves are slippery on paths and roads, so slow down.',
      'Pack layers: autumn mornings can be cold even when afternoons are warm.',
    ],
    nearby: ['wild-meadows', 'high-peaks'],
    location: null,
  },
  {
    slug: 'wild-meadows',
    name: 'Wild meadows',
    title: 'Wild meadows & wildlife',
    tagline: 'Deer at dusk, finches on thistles and grass moving in the wind.',
    hero: 'deer-at-dusk',
    wide: 'deer-at-dusk',
    gallery: ['deer-at-dusk', 'goldfinches-thistle', 'grass-silhouette'],
    seasons: ['Spring', 'Autumn', 'Winter'],
    activities: ['Wildlife watching', 'Birding', 'Slow walks'],
    experiences: ['nature', 'family', 'photography'],
    overview: [
      'Open fields and their edges are where wildlife is easiest to see. Deer often feed at dawn and dusk, moving between cover and open grass.',
      'In colder months, seed heads such as thistle draw small birds like goldfinches. Patience and stillness bring them closer than any lens.',
    ],
    bestTime: {
      summary: 'Dawn and dusk, all year',
      text: 'Time of day matters more than season. Spring brings birdsong and young animals; winter makes birds easier to spot in bare branches.',
    },
    highlights: [
      { title: 'Herds at dusk', text: 'Silhouettes against a coloured sky, as in the deer photograph here.' },
      { title: 'Small birds', text: 'Finches and tits feed on seed heads through the colder months.' },
      { title: 'Grass and wind', text: 'Simple, quiet compositions for anyone who likes minimal photography.' },
    ],
    recommendations: [
      'Keep your distance: if an animal changes its behaviour, you are too close.',
      'Keep dogs on a lead near wildlife and livestock.',
      'Wear muted colours and move slowly; avoid feeding wild animals.',
    ],
    nearby: ['autumn-forests', 'still-waters'],
    location: null,
  },
]

export const getLandscape = (slug) => landscapes.find((l) => l.slug === slug)
