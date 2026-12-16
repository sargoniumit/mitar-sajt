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
    naslov: 'Renoviranje parketa',
    opis: 'Pre i posle — hoblovanje, fugovanje i lakiranje parketa.',
    mediji: [
      { tip: 'slika', src: '/images/radovi/1.jpg' },
      { tip: 'slika', src: '/images/radovi/2.jpg' },
      { tip: 'slika', src: '/images/radovi/3.jpg' },
      { tip: 'slika', src: '/images/radovi/4.jpg' },
      { tip: 'slika', src: '/images/radovi/5.jpg' },
      { tip: 'slika', src: '/images/radovi/6.jpg' },
      { tip: 'slika', src: '/images/radovi/7.jpg' },
      { tip: 'slika', src: '/images/radovi/8.jpg' },
      { tip: 'slika', src: '/images/radovi/9.jpg' },
      { tip: 'slika', src: '/images/radovi/10.jpg' },
      { tip: 'slika', src: '/images/radovi/11.jpg' },
      { tip: 'slika', src: '/images/radovi/12.jpg' },
      { tip: 'slika', src: '/images/radovi/13.jpg' },
      { tip: 'slika', src: '/images/radovi/14.jpg' },
      { tip: 'slika', src: '/images/radovi/15.jpg' },
      { tip: 'slika', src: '/images/radovi/16.jpg' },
      { tip: 'slika', src: '/images/radovi/17.jpg' },
      { tip: 'slika', src: '/images/radovi/18.jpg' },
      { tip: 'slika', src: '/images/radovi/19.jpg' },
      { tip: 'slika', src: '/images/radovi/20.jpg' },
      { tip: 'slika', src: '/images/radovi/21.jpg' },
      { tip: 'slika', src: '/images/radovi/22.jpg' },
      { tip: 'slika', src: '/images/radovi/23.jpg' },
      { tip: 'slika', src: '/images/radovi/24.jpg' }
    ],
  }
]
