// EVERYTHING YOU'LL WANT TO CHANGE LIVES HERE. Edit, commit, and the site rebuilds itself.
export default {
  name: 'Linden & Loo',
  founder: 'Tristan',
  url: 'https://trizzyanguizzy.github.io/lindenandloo', // change when you own the domain
  // true  = shows the "opening soon" strip and asks Google not to list the site
  // false = you're open. Do this only when you own a trailer, are insured, and can take bookings.
  preLaunch: true,
  openingLine: 'We’re getting ready for the 2027 season. Prices are what we plan to charge when we open.',
  phone: '',            // e.g. '(402) 555-0142'. Blank hides every phone link.
  email: '',            // e.g. 'hello@lindenandloo.com'. Blank hides every email link.
  formEndpoint: '',     // paste your Formspree address here so the request form reaches your inbox
  instagram: '', facebook: '', tiktok: '', googleReviews: '',
  metaPixel: '', googleTag: '', // ad tracking. Blank = no tracking loads at all.

  trailers: [
    { id:'blossom', name:'The Blossom', stations:2, doors:2, price:1295, extraDay:195, guests:100, power:'Two standard 20-amp outlets',
      line:'Two private rooms. Made for backyards, rehearsal dinners and graduation parties.', space:'About 22 ft long and 12 ft wide with the steps out' },
    { id:'linden', name:'The Linden', stations:3, doors:3, price:1695, extraDay:245, guests:200, power:'Two or three standard 20-amp outlets',
      line:'Three private rooms. The one most weddings need.', space:'About 26 ft long and 12 ft wide with the steps out' },
    { id:'arbor', name:'The Arbor', stations:5, doors:2, price:2195, extraDay:295, guests:300, power:'Three standard 20-amp outlets',
      line:'A women’s side and a men’s side, five stations in all. Made for big receptions and company events.', space:'About 30 ft long and 12 ft wide with the steps out' },
  ],
  extras: [
    { id:'generator', name:'Quiet generator, fueled', price:195, why:'For a field, a farm or anywhere without outlets nearby.' },
    { id:'basket', name:'The good basket', price:75, why:'Mints, hair ties, bobby pins, stain wipes, bandages, bug spray and the rest of what people forget.' },
    { id:'flowers', name:'Fresh flowers in every room', price:95, why:'Seasonal stems, matched to your colors if you send me a photo.' },
    { id:'sign', name:'Welcome sign with your names', price:45, why:'Framed, on the wall by the door. Yours to keep.' },
    { id:'attendant', name:'Attendant for the evening', price:240, why:'Six hours. Someone restocks and wipes down so nobody in your family has to.' },
  ],
  includedMiles: 40, perMile: 4, deposit: 0.25, weekdayDiscount: 0.15,
  places: [
    ['Omaha',0],['Bellevue',10],['Papillion or La Vista',12],['Council Bluffs',5],['Elkhorn',18],['Gretna',25],['Bennington',15],
    ['Blair',25],['Plattsmouth',20],['Fremont',38],['Lincoln',58],
  ],
  // Real reviews only. { quote:'', name:'', event:'' }
  reviews: [],
  // Photo and video slots. Drop a file with this name into src/media (jpg, png, webp or mp4) and it appears.
  slots: {
    'tristan-portrait': 'You, waist up, by the truck or a trailer. Outdoor shade, plain shirt, looking at the camera.',
    'welcome-video': '45 seconds, phone held upright: who you are, why you started this, what you promise.',
    'walkthrough-video': '60 seconds, one take: walk up the steps, open the door, run the tap, flush, step out.',
    'setup-video': 'Time-lapse of an arrival: park, level, steps out, lights on.',
    'blossom-outside': 'Two-station trailer, three-quarter angle, early evening with the porch lights on.',
    'blossom-inside': 'Inside, from the doorway, door open for daylight.',
    'linden-outside': 'Three-station trailer, same angle as the first.',
    'linden-inside': 'Inside, from the doorway.',
    'arbor-outside': 'Five-station trailer, same angle.',
    'arbor-inside': 'Inside, from the doorway.',
    'gallery-1': 'The trailer at a real event, seen from where guests would stand.',
    'gallery-2': 'Close-up: tap running, soap, folded towels.',
    'gallery-3': 'The amenity basket from above.',
    'gallery-4': 'You cleaning, gloves on. People trust what they can see.',
    'gallery-5': 'The path to the trailer lit at night.',
    'gallery-6': 'Flowers and the welcome sign by the door.',
  },
};
