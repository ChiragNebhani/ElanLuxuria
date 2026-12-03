/**
 * All site copy, asset mapping and contact details live here, separate from
 * presentation. Image names refer to files generated into /public/media/img
 * by scripts/prepare-media.py (see src/content/media-manifest.json).
 *
 * `focus` is the CSS object-position used when an image is cropped by
 * object-fit: cover — chosen per photo so the subject stays in frame.
 */

/* -------------------------------------------------------------------------
 * CONTACT — only details found in the supplied assets are filled in.
 * The phone number comes from the end card of elanluxuria-vision.mp4
 * ("Élan Luxuria (Premium Resort): 77377 59884").
 *
 * TODO(client): fill in the values marked null. Rows with a null value are
 * simply not rendered, so nothing fake ever appears on the page.
 * ---------------------------------------------------------------------- */
export const contact = {
  locality: 'Jawai, Rajasthan, India',
  /** TODO(client): full street address of the property */
  address: null,
  /** TODO(client): Google Maps link for the property */
  mapUrl: null,
  phone: { display: '+91 77377 59884', href: 'tel:+917737759884' },
  /** TODO(client): confirm WhatsApp number, e.g. { display: '+91 …', href: 'https://wa.me/91…' } */
  whatsapp: null,
  /** TODO(client): reservations email, e.g. { display: 'stay@…', href: 'mailto:stay@…' } */
  email: null,
  /** TODO(client): social profiles, e.g. [{ label: 'Instagram', href: 'https://instagram.com/…' }] */
  social: [],
}

/**
 * TODO(dev): URL that accepts the enquiry form as a JSON POST
 * (e.g. Formspree, a serverless function or the property's CRM).
 * While null, the form validates but tells the guest to call instead —
 * it never shows a fake booking confirmation.
 */
export const enquiryEndpoint = null

export const nav = [
  { id: 'stay', label: 'The Stay' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'dining', label: 'Dining' },
  { id: 'story', label: 'Our Story' },
  { id: 'plan', label: 'Plan Your Stay' },
]

/** Image shown beside each link in the open menu. */
export const navImages = {
  stay: 'elanluxuria-intro-02',
  rooms: 'elanluxuria-room-01',
  experiences: 'elanluxuria-property-08',
  dining: 'elanluxuria-dining-dinner-01',
  story: 'elanluxuria-property-10',
  plan: 'elanluxuria-property-03',
}

export const hero = {
  video: '/media/video/elanluxuria-hero.mp4',
  poster: '/media/video/elanluxuria-hero-poster.jpg',
  title: 'Élan Luxuria',
  location: 'Jawai · Rajasthan',
}

export const intro = {
  label: 'Élan Luxuria · Jawai',
  heading: ['Your home', 'in Jawai'],
  image: { name: 'elanluxuria-intro-02', alt: 'Stone villa at Élan Luxuria in warm evening light, framed by trees', focus: '50% 60%' },
  body:
    'Élan Luxuria sits among the granite hills of Jawai, in the leopard country of southern Rajasthan. Private villas in stone and timber are set around quiet gardens and open sky. Days follow the rhythm of the land: an early safari, a long breakfast, unhurried afternoons and dinner by the fire. Everything here is kept simple, comfortable and close to the wild.',
  cta: { label: 'Discover the stay', href: '#rooms' },
}

export const property = {
  label: 'The Property',
  heading: ['Stone, light', 'and open sky'],
  lede: 'A closer look at the villas, the land around them and the people who look after you.',
  images: [
    { name: 'elanluxuria-property-01', caption: 'The villas', alt: 'Villa exterior with stone walls, wide windows and palms', focus: '50% 55%' },
    { name: 'elanluxuria-property-02', caption: 'Four-poster rooms', alt: 'Bedroom with a dark wood four-poster bed and stone wall', focus: '50% 50%' },
    { name: 'elanluxuria-property-03', caption: 'Breakfast by the pool', alt: 'Breakfast table set beside a private pool', focus: '50% 70%' },
    { name: 'elanluxuria-property-04', caption: 'Stone and light', alt: 'Bathroom with stone walls and an illuminated mirror', focus: '50% 50%' },
    { name: 'elanluxuria-property-05', caption: 'The kitchen fire', alt: 'Chef cooking over an open wood fire at night', focus: '55% 40%' },
    { name: 'elanluxuria-property-06', caption: 'Granite country', alt: 'Safari jeep crossing granite rock in the hills of Jawai', focus: '40% 70%' },
    { name: 'elanluxuria-property-07', caption: 'Hands in clay', alt: 'A potter shaping clay on a wheel', focus: '50% 45%' },
    { name: 'elanluxuria-property-08', caption: 'Jawai leopard', alt: 'Leopard walking across a granite boulder at dusk', focus: '50% 60%' },
    { name: 'elanluxuria-property-09', caption: 'Evenings by candlelight', alt: 'Candles and lanterns set on a table in front of a villa at night', focus: '50% 60%' },
    { name: 'elanluxuria-property-10', caption: 'A Rajasthani welcome', alt: 'Host in a red turban greeting guests with folded hands beside the Élan Luxuria sign', focus: '60% 40%' },
  ],
}

export const rooms = {
  label: 'Rooms & Villas',
  heading: ['Stay close', 'to the wild'],
  body:
    'Villas pair stone-clad walls with warm timber, four-poster beds and wide windows onto the garden. Bathrooms are finished in natural stone, and a private pool lies a few steps from the door. Quiet, generous spaces, made for slow mornings and long afternoons.',
  details: ['Four-poster beds', 'Stone-clad interiors', 'Soaking tub', 'Private pool'],
  images: [
    { name: 'elanluxuria-room-01', caption: 'The bedroom', alt: 'Bright villa bedroom with four-poster bed, stone wall and garden windows', focus: '50% 55%' },
    { name: 'elanluxuria-room-02', caption: 'Window seat', alt: 'Cushioned window seat looking out to the garden', focus: '45% 50%' },
    { name: 'elanluxuria-room-03', caption: 'Vanity in stone', alt: 'Stone-walled vanity with a backlit mirror and basin', focus: '55% 50%' },
    { name: 'elanluxuria-room-04', caption: 'Soaking tub', alt: 'Whirlpool bathtub against a stone wall', focus: '50% 50%' },
    { name: 'elanluxuria-room-05', caption: 'Private pool', alt: 'Long private pool lined with stone walls and potted plants', focus: '50% 60%' },
  ],
}

/*
 * Experiences — only those with a matching elanluxuria-experience-* photo.
 * "Breakfast by the pool" and "Curated lunch" use the same photographs as the
 * dining section, so they are told there instead of being shown twice.
 */
export const experiences = {
  label: 'Experiences',
  heading: ['The wild,', 'your way.'],
  items: [
    {
      name: 'elanluxuria-experience-morning-safari',
      title: 'Morning Safari',
      text: 'Leave before sunrise in an open jeep and track through granite hills and dry scrub as first light reaches Jawai.',
      alt: 'Open safari jeep on a dirt track through golden morning scrub',
      focus: '72% 70%',
      focusMobile: '75% 60%',
    },
    {
      name: 'elanluxuria-experience-private-pool',
      title: 'Private Villa Pool',
      text: 'A late-morning swim in your own pool, with the stone walls of the villa holding the shade and the quiet.',
      alt: 'Private pool beside a stone villa in soft sunlight',
      focus: '55% 65%',
      focusMobile: '60% 60%',
    },
    {
      name: 'elanluxuria-experience-village',
      title: 'Village Life',
      text: 'Walk the lanes of the surrounding villages, where herders still move their flocks through the rhythm of the day.',
      alt: 'Herder in a red turban walking goats down a village lane',
      focus: '50% 70%',
      focusMobile: '35% 60%',
    },
    {
      name: 'elanluxuria-experience-evening-safari',
      title: 'Evening Safari',
      text: 'Head out again as the heat fades. Late light falls across the water and granite, and the wildlife begins to move.',
      alt: 'Safari jeep parked by the water in late golden light',
      focus: '60% 55%',
      focusMobile: '70% 60%',
    },
    {
      name: 'elanluxuria-experience-leopard',
      title: 'Leopards of Jawai',
      text: 'Jawai is known for leopards that live among its granite outcrops. Sightings are never guaranteed, which makes each one remarkable.',
      alt: 'Leopard resting along a tree branch',
      focus: '45% 45%',
      focusMobile: '40% 50%',
    },
    {
      name: 'elanluxuria-experience-crocodile',
      title: 'Mugger Crocodiles',
      text: 'Along the water’s edge, mugger crocodiles can be seen basking on the rocks in the cooler hours of the day.',
      alt: 'Mugger crocodile basking with open jaws on a rock by the water',
      focus: '45% 72%',
      focusMobile: '40% 70%',
    },
    {
      name: 'elanluxuria-experience-folk',
      title: 'Folk Evenings',
      text: 'Local musicians perform Rajasthani folk under the open sky: an evening of song, harmonium and dholak.',
      alt: 'Rajasthani folk musicians performing outdoors in front of a lit backdrop',
      focus: '50% 55%',
      focusMobile: '50% 55%',
    },
    {
      name: 'elanluxuria-experience-candlelight-dinner',
      title: 'Candlelight Dinner',
      text: 'A private table set out beneath string lights and candles, for a slow dinner under the night sky.',
      alt: 'Table for two under string lights on a red carpet at night',
      focus: '50% 55%',
      focusMobile: '50% 55%',
    },
  ],
}

export const vision = {
  label: 'Our Story',
  heading: ['Rooted', 'by nature'],
  video: '/media/video/elanluxuria-vision.mp4',
  poster: '/media/video/elanluxuria-vision-poster.jpg',
  body:
    'Élan Luxuria takes its cues from the landscape around it: granite and stone, shade from the trees, a pace set by sunrise and dusk. We keep the stay close to the land and the people of Jawai, and let the wild remain at the centre of it all.',
}

export const dining = {
  label: 'Dining',
  heading: ['At the', 'table'],
  courses: [
    {
      name: 'elanluxuria-dining-breakfast-01',
      title: 'Breakfast',
      text: 'Served by the pool: fresh juices, seasonal fruit and Rajasthani favourites alongside the classics, at an easy pace after the morning safari.',
      alt: 'Breakfast of juices, poha, fruit and tea on a table beside the pool',
      focus: '40% 60%',
    },
    {
      name: 'elanluxuria-dining-lunch-01',
      title: 'Lunch',
      text: 'A curated thali brought to the table: dal, curry, rice and warm rotis from the basket, cooked with care and served unhurried.',
      alt: 'Thali of dal, curry, rice and rotis being served at a wooden table',
      focus: '55% 40%',
    },
    {
      name: 'elanluxuria-dining-dinner-01',
      title: 'Dinner',
      text: 'The kitchen comes alive after dark, with dishes slow-cooked over wood fire in clay pots and served beneath the stars.',
      alt: 'Chef cooking in a clay pot over a wood fire at night',
      focus: '50% 45%',
    },
  ],
}

export const plan = {
  label: 'Reservations',
  heading: ['Plan', 'your stay', 'with us'],
  lede: 'Share your dates and we will come back to you with availability and a stay planned around you.',
}

export const finale = {
  title: 'Élan Luxuria',
  location: 'Jawai · Rajasthan',
  parent: 'by DSR Group',
}
