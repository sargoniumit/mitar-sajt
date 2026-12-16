// ============================================================
// NAŠI RADOVI — ovde dodajte nove radove.
// Svaka stavka: naslov, opis i niz "mediji" (slike i/ili video).
// Medijum: { tip: 'slika', src: '/images/radovi/rad-1.jpg' }
//          { tip: 'video', src: '/images/radovi/klip-1.mp4' }
// Prvi medijum u nizu se prikazuje kao naslovna kartica;
// u lightbox pregledu se listaju svi mediji tog rada.
// Fajlove stavite u folder public/images/radovi/.
// ============================================================

// VIDEO SNIMCI — prikazuju se na vrhu sekcije "Naši radovi".
// Fajlove stavite u folder public/videos/.
export const VIDEO_SNIMCI = [
  { src: '/videos/brodski pod.mp4', naslov:'Brodski pod u novom sjaju! Pogledajte transformaciju prije i posle brušenja i lakiranja' },
  { src: '/videos/komplet tretman.mp4', naslov: 'Zašto bacati novac na nov tarket kada stari može da izgleda ovako ?' },
  { src: '/videos/riblja kost.mp4', naslov: 'Kompletna sanacija, fugovanje, hoblovanje i lakiranje starog, rasušenog bukovog parketa.'},
]

export const RADOVI = [
  {
    naslov: 'Renovacija bukovog parketa',
    opis: 'Pre i posle — hoblovanje, fugovanje i lakiranje parketa.',
    mediji: [
      { tip: 'slika', src: '/images/radovi/pre1C.png' },
      { tip: 'slika', src: '/images/radovi/posle1c.png' },
      { tip: 'slika', src: '/images/radovi/pre2C.png' },
      { tip: 'slika', src: '/images/radovi/posle2c.png' },
      { tip: 'slika', src: '/images/radovi/pre3C.png' },
      { tip: 'slika', src: '/images/radovi/posle3c.png' },
      { tip: 'slika', src: '/images/radovi/pre4C.png' },
      { tip: 'slika', src: '/images/radovi/posle4c.png' },
      { tip: 'slika', src: '/images/radovi/pre5C.png' },
      { tip: 'slika', src: '/images/radovi/posle5c.png' },
      { tip: 'slika', src: '/images/radovi/hrast rk3.jpg' },
    ],
  }
]
