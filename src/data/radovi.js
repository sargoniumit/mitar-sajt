// ============================================================
// NAŠI RADOVI — ovde dodajte nove radove.
// Svaka stavka: naslov, opis i niz "mediji" (slike i/ili video).
// Medijum: { tip: 'slika', src: '/images/radovi/rad-1.jpg' }
//          { tip: 'video', src: '/images/radovi/klip-1.mp4' }
// Prvi medijum u nizu se prikazuje kao naslovna kartica;
// u lightbox pregledu se listaju svi mediji tog rada.
// Fajlove stavite u folder public/images/radovi/.
// ============================================================
export const RADOVI = [
  {
    naslov: 'Hrastov parket – riblja kost',
    opis: 'Ugradnja hrastovog parketa u ribljoj kosti, dnevna soba.',
    mediji: [
      // Primer dodavanja videa i još jedne slike u isti rad:
      { tip: 'slika', src: '/images/radovi/hrast rk1.jpg' },
      { tip: 'slika', src: '/images/radovi/hrast rk2.jpg' },
      { tip: 'slika', src: '/images/radovi/hrast rk3.jpg' },
      // { tip: 'video', src: '/images/radovi/klip-1.mp4' },
    ],
  },
  {
    naslov: 'Ugradnja gotovog višeslojnog parketa',
    opis: 'Postavljanje višeslojnog parketa na lepak, stambeni objekat.',
    mediji: [
      { tip: 'slika', src: '/images/radovi/rad-2.svg' },
    ],
  },
  {
    naslov: 'Hoblovanje i lakiranje starog parketa',
    opis: 'Kompletna renovacija postojećeg parketa, mat lak.',
    mediji: [
      { tip: 'slika', src: '/images/radovi/rad-3.svg' },
    ],
  },
  {
    naslov: 'Hrastov parket u dnevnom boravku',
    opis: '[Opis rada — lokacija, tip parketa, vrsta obrade.]',
    mediji: [
      { tip: 'slika', src: '/images/radovi/rad-4.svg' },
    ],
  },
  {
    naslov: 'Ugradnja parketa u poslovnom prostoru',
    opis: '[Opis rada — lokacija, tip parketa, vrsta obrade.]',
    mediji: [
      { tip: 'slika', src: '/images/radovi/rad-5.svg' },
    ],
  },
  {
    naslov: 'Renovacija parketa u stanu',
    opis: '[Opis rada — lokacija, tip parketa, vrsta obrade.]',
    mediji: [
      { tip: 'slika', src: '/images/radovi/rad-6.svg' },
    ],
  },
]
