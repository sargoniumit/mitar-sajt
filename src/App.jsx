import { useState, useEffect, useCallback, useRef } from 'react'
import { RADOVI, VIDEO_SNIMCI } from './data/radovi'
import { MREZE } from './data/mreze'
import { RECENZIJE } from './data/recenzije'

// ============================================================
// PODACI O FIRMI — ovde upisite svoje podatke
// ============================================================
const FIRMA = {
  naziv: 'Parketarske Usluge NS',
  slogan: 'Savršen pod koji traje decenijama.',
  opis: 'Pozovite nas danas da se dogovorimo!',
  email: 'mitarmrdic08@gmail.com',
  telefon: '+381605625523'
}

// Tekst sekcije "O nama" — nezavisan od podnaslova u Hero sekciji
const O_NAMA_TEKST = 'Parketarske Usluge NS su tim majstora posvećenih preciznoj obradi i ugradnji drvenih podova u Novom Sadu i okolini. Već 10 godina pomažemo domaćinstvima i poslovnim prostorima da dobiju podove koji su lepi na pogled, prijatni pod nogama i dugotrajni u svakodnevnoj upotrebi.'

// USP stavke u sekciji "O nama"
// USP stavke u sekciji "O nama" — ikonice su u public/images/USPs/
const USP = [
  { tekst: 'Decenija iskustva', ikonica: '/images/USPs/1.png' },
  { tekst: 'Pažnja prema detaljima', ikonica: '/images/USPs/2.png' },
  { tekst: 'Poštovanje dogovora', ikonica: '/images/USPs/3.png' },
]

const USLUGE = [
  {
    naslov: 'Ugradnja parketa',
    opis: 'Profesionalna ugradnja svih vrsta drvenih podnih obloga, od pripreme podloge do završne obrade.',
    stavke: [
      'Klasični, višeslojni i tarket parket',
      'Slaganje u riblju kost, brodski pod ili ševron',
    ],
    ikonica: 'pod',
  },
  {
    naslov: 'Hoblovanje i poliranje parketa',
    opis: 'Mašinsko hoblovanje starih i novougrađenih parketa do ravne, glatke površine, a zatim fino poliranje.',
    stavke: [
      'Uklanjanje stare laka, neravnina i oštećenja',
      'Rad bez prašine uz usisivače na mašinama',
      'Mogućnost bajcovanja u željeni ton',
    ],
    ikonica: 'hoblovanje',
  },
  {
    naslov: 'Fugovanje parketa',
    opis: 'Zatvaranje šupljina i pukotina između letvica za ujednačen i zdraviji pod.',
    stavke: [
      'Uklanjanje škripanja i zazora između letvica',
      'Ujednačen, monolitan izgled poda',
    ],
    ikonica: 'fugovanje',
  },
  {
    naslov: 'Lakiranje parketa',
    opis: 'Zaštitni sloj laka koji čuva drvo od habanja, vlage i svakodnevne upotrebe.',
    stavke: [
      'Kvalitetni lakovi po vasem izboru - na bazi vode (bez neprijatnih mirisa) ili poliuretanski',
      'Mat, polumat ili sjajni završni sloj',
      'Više slojeva za dugotrajnu zaštitu',
    ],
    ikonica: 'lakiranje',
  },
  {
    naslov: 'Ugradnja raznih tipova lajsni',
    opis: 'Precizna montaža lajsni i prelaznih profila za urednu ivicu i završni izgled.',
    stavke: [
      'Drvene, MDF i PVC lajsne',
      'Prelazni profili između prostorija',
      'Tačno ugaono sečenje i pripajanje',
    ],
    ikonica: 'lajsne',
  },
]

const NAVIGACIJA = [
  { label: 'O nama', href: '#o-nama' },
  { label: 'Usluge', href: '#usluge' },
  { label: 'Radovi', href: '#radovi' },
  { label: 'Kontakt', href: '#kontakt' },
]

// ============================================================

function Header() {
  const [otvoreno, setOtvoreno] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-cream/85 backdrop-blur-md border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#pocetna" className="text-xl font-bold text-brand-700 tracking-tight">
          {FIRMA.naziv}
        </a>

        {/* Desktop navigacija */}
        <nav className="hidden md:flex items-center gap-8">
          {NAVIGACIJA.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-brand-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile dugme */}
        <button
          className="md:hidden p-2 text-muted"
          onClick={() => setOtvoreno(!otvoreno)}
          aria-label="Meni"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {otvoreno ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile meni */}
      {otvoreno && (
        <nav className="md:hidden border-t border-line bg-cream px-4 py-4 flex flex-col gap-3">
          {NAVIGACIJA.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOtvoreno(false)}
              className="text-sm font-medium text-muted py-2"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="pocetna" className="relative pt-40 pb-28 sm:pt-52 sm:pb-36">
      {/* Pozadinska slika + tamni gradijent */}
      <div className="absolute inset-0">
        <img
          src="/images/hero2.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-brand-200 font-semibold tracking-widest uppercase text-sm sm:text-base mb-4 leading-relaxed">
          Ugradnja i obrada parketa<br />Novi Sad
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
          {FIRMA.slogan}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
          {FIRMA.opis}
        </p>
        <a
          href={`tel:${FIRMA.telefon.replace(/\s/g, '')}`}
          className="mt-4 inline-flex items-center gap-2.5 text-2xl sm:text-3xl font-bold text-white/95 hover:text-brand-200 transition-colors"
        >
          <svg className="w-7 h-7 sm:w-8 sm:h-8 text-brand-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {FIRMA.telefon}
        </a>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#radovi"
            className="border border-white/50 hover:border-white hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-lg text-lg transition-all hover:-translate-y-0.5"
          >
            Naši radovi
          </a>
        </div>
      </div>
    </section>
  )
}

function ONama() {
  return (
    <section id="o-nama" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">O nama</h2>
        <p className="mt-6 text-lg text-muted text-center max-w-3xl mx-auto">
          {O_NAMA_TEKST}
        </p>
        <ul className="mt-10 max-w-3xl mx-auto grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-3">
          {USP.map((usp, i) => (
            <li
              key={usp.tekst}
              className={`flex flex-col items-center text-center gap-2 ${i === 0 ? 'col-span-2 lg:col-span-1' : ''}`}
            >
              <img
                src={usp.ikonica}
                alt={usp.tekst}
                className="w-20 h-20 lg:w-24 lg:h-24 object-contain"
              />
              <span className="text-base font-medium text-ink">{usp.tekst}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Line-art ikonice za usluge (stroke stil, braon akcenat)
const IKONICE_USLUGA = {
  pod: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M4 5h16M4 10h16M4 15h16M4 20h16M8 5v5M14 5v5M11 10v5M17 10v5M8 15v5M14 15v5" />
  ),
  hoblovanje: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M4 19h16M6 19v-3l8-8 3 3-8 8H6zm8-8l2-2 2 2-2 2M15 5l4 4" />
  ),
  fugovanje: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M4 6h16M4 12h16M4 18h16M9 6v6M15 12v6" />
  ),
  poliranje: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M12 3l1.9 4.8L18.5 9l-4.6 1.2L12 15l-1.9-4.8L5.5 9l4.6-1.2L12 3zM18 16l.9 2.1L21 19l-2.1.9L18 22l-.9-2.1L15 19l2.1-.9L18 16z" />
  ),
  lakiranje: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M12 3s6 6.3 6 11a6 6 0 11-12 0c0-4.7 6-11 6-11zM9.5 14a2.5 2.5 0 002.5 2.5" />
  ),
  lajsne: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M4 20V9l8-5 8 5v11M4 20h16M8 20v-6h8v6" />
  ),
}

function Usluge() {
  return (
    <section id="usluge" className="py-16 sm:py-24 bg-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">Usluge</h2>
        <p className="mt-6 text-lg text-muted text-center max-w-3xl mx-auto">
          Naše usluge uključuju
        </p>

        <div className="mt-14 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {USLUGE.map((u) => (
            <div
              key={u.naslov}
              className="bg-white rounded-xl p-5 sm:p-6 border border-line shadow-sm flex flex-col"
            >
              {/* Ikona + naslov */}
              <div className="flex items-center gap-3">
                <svg className="w-9 h-9 text-brand-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {IKONICE_USLUGA[u.ikonica]}
                </svg>
                <h3 className="text-lg font-semibold text-ink leading-snug">{u.naslov}</h3>
              </div>

              {/* Opis */}
              <p className="mt-4 text-[15px] sm:text-base text-muted leading-relaxed">{u.opis}</p>

              {/* Stavke */}
              <ul className="mt-4 space-y-2.5">
                {u.stavke.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[15px] text-ink">
                    <svg className="w-4.5 h-4.5 w-[18px] h-[18px] text-brand-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {s}
                  </li>
                ))}
              </ul>

              {/* Link ka kontaktu */}
              <a
                href="#kontakt"
                className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
              >
                Zatraži procenu
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Lightbox({ indeks, onZatvori, onPrethodna, onSledeca }) {
  const rad = MEDIJI[indeks]

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onZatvori()
      if (e.key === 'ArrowLeft') onPrethodna()
      if (e.key === 'ArrowRight') onSledeca()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onZatvori, onPrethodna, onSledeca])

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
      onClick={onZatvori}
      role="dialog"
      aria-modal="true"
    >
      {/* Dugme za zatvaranje */}
      <button
        onClick={onZatvori}
        aria-label="Zatvori"
        className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Strelica levo */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrethodna() }}
        aria-label="Prethodna slika"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Strelica desno */}
      <button
        onClick={(e) => { e.stopPropagation(); onSledeca() }}
        aria-label="Sledeća slika"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Medij i opis */}
      <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        {rad.tip === 'video' ? (
          <video
            src={rad.src}
            controls
            autoPlay
            className="w-full max-h-[75vh] object-contain rounded-lg bg-black"
          />
        ) : (
          <img
            src={rad.src}
            alt={rad.naslov}
            className="w-full max-h-[75vh] object-contain rounded-lg"
          />
        )}
        <figcaption className="mt-4 text-center">
          <p className="text-white font-semibold text-lg">{rad.naslov}</p>
          <p className="text-gray-300 text-sm mt-1">{rad.opis}</p>
          <p className="text-muted text-xs mt-2">{indeks + 1} / {MEDIJI.length}</p>
        </figcaption>
      </figure>
    </div>
  )
}

// Poravnata lista svih medija (slike + video) kroz sve radove,
// kako bi lightbox strelice listale kroz ceo sadržaj galerije.
const MEDIJI = RADOVI.flatMap((rad) =>
  rad.mediji.map((m) => ({ ...m, naslov: rad.naslov, opis: rad.opis }))
)

function Radovi() {
  const [otvoren, setOtvoren] = useState(null)
  const [idx, setIdx] = useState(0)
  const slajder = useRef(null)

  function idiNa(i) {
    const cilj = (i + MEDIJI.length) % MEDIJI.length
    slajder.current?.scrollTo({ left: cilj * slajder.current.clientWidth, behavior: 'smooth' })
    setIdx(cilj)
  }

  function naSkrol(e) {
    setIdx(Math.round(e.target.scrollLeft / e.target.clientWidth))
  }

  const zatvori = useCallback(() => setOtvoren(null), [])
  const prethodna = useCallback(
    () => setOtvoren((i) => (i - 1 + MEDIJI.length) % MEDIJI.length),
    []
  )
  const sledeca = useCallback(
    () => setOtvoren((i) => (i + 1) % MEDIJI.length),
    []
  )

  return (
    <section id="radovi" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">Naši radovi</h2>
        <p className="mt-6 text-lg text-muted text-center max-w-3xl mx-auto">
          Pogledajte primere ugradnje, hoblovanja i lakiranja parketa iz naših prethodnih projekata.
        </p>

        {/* Video snimci — 1 kolona na mobilnom, 3 u redu na desktopu */}
        <div className="mt-14 grid gap-6 grid-cols-1 lg:grid-cols-3">
          {VIDEO_SNIMCI.map((v) => (
            <div key={v.src} className="relative rounded-xl overflow-hidden border border-line shadow-sm bg-black">
              <video
                src={v.src}
                controls
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
              {/* Tekst preko snimka */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pt-10 pb-16 pointer-events-none">
                <p className="text-white font-semibold text-sm">{v.naslov}</p>
                {v.opis && <p className="text-white/85 text-xs mt-0.5">{v.opis}</p>}
              </div>
            </div>
          ))}
        </div>

        {/* Slider — jedan kvadrat, slika po slika */}
        <div className="mt-14 max-w-xl mx-auto">
          <div className="relative aspect-square rounded-xl overflow-hidden border border-line shadow-sm bg-white">
            {/* Slajd traka — swipe na dodir */}
            <div
              ref={slajder}
              onScroll={naSkrol}
              className="flex h-full overflow-x-auto snap-x snap-mandatory scroll-smooth"
            >
              {MEDIJI.map((m, i) => (
                <div key={i} className="w-full h-full shrink-0 snap-center">
                  {m.tip === 'video' ? (
                    <video src={m.src} muted playsInline preload="metadata" className="w-full h-full object-cover" />
                  ) : (
                    <img
                      src={m.src}
                      alt={m.naslov}
                      draggable="false"
                      onClick={() => {
                        if (window.matchMedia('(hover: hover)').matches) setOtvoren(i)
                      }}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Strelice */}
            <button
              onClick={() => idiNa(idx - 1)}
              aria-label="Prethodna"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => idiNa(idx + 1)}
              aria-label="Sledeća"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Brojač */}
            <span className="absolute top-3 right-3 bg-black/60 text-white text-xs font-medium px-2.5 py-1 rounded-full pointer-events-none">
              {idx + 1} / {MEDIJI.length}
            </span>
          </div>

          {/* Naslov i opis trenutnog rada */}
          <div className="mt-4 text-center">
            <h3 className="font-semibold text-ink">{MEDIJI[idx].naslov}</h3>
            <p className="mt-1 text-sm text-muted">{MEDIJI[idx].opis}</p>
          </div>

          {/* Tačkice */}
          <div className="mt-4 flex justify-center gap-2">
            {MEDIJI.map((_, i) => (
              <button
                key={i}
                onClick={() => idiNa(i)}
                aria-label={`Slika ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${i === idx ? 'bg-brand-600' : 'bg-line hover:bg-muted'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {otvoren !== null && (
        <Lightbox
          indeks={otvoren}
          onZatvori={zatvori}
          onPrethodna={prethodna}
          onSledeca={sledeca}
        />
      )}
    </section>
  )
}

function Zvezdice({ ocena }) {
  return (
    <div className="flex gap-0.5" aria-label={`Ocena: ${ocena} od 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < ocena ? 'text-brand-500' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ))}
    </div>
  )
}

function Recenzije() {
  return (
    <section id="recenzije" className="py-16 sm:py-24 bg-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">Šta kažu naši klijenti</h2>
        <p className="mt-6 text-lg text-muted text-center max-w-3xl mx-auto">
          Ponosni smo na poverenje koje nam klijenti ukazuju — evo njihovih utisaka o našem radu.
        </p>

        <div className="mt-14 grid gap-4 sm:gap-8 grid-cols-2 lg:grid-cols-3">
          {RECENZIJE.map((r) => (
            <figure
              key={`${r.ime}-${r.posao}`}
              className="bg-white rounded-xl p-5 sm:p-8 border border-line shadow-sm flex flex-col"
            >
              <Zvezdice ocena={r.ocena} />
              <blockquote className="mt-4 text-muted flex-1 text-sm leading-relaxed">„{r.tekst}"</blockquote>
              <figcaption className="mt-6 pt-4 border-t border-line text-sm">
                <p className="font-semibold text-ink">{r.ime}</p>
                <p className="text-muted">{r.posao}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

const FORMSPREE_URL = 'https://formspree.io/f/mzegvgaw'

function Kontakt() {
  const [poslato, setPoslato] = useState(false)
  const [greska, setGreska] = useState(false)
  const [saljeSe, setSaljeSe] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setSaljeSe(true)
    setGreska(false)
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      })
      if (res.ok) setPoslato(true)
      else setGreska(true)
    } catch {
      setGreska(true)
    }
    setSaljeSe(false)
  }

  return (
    <section id="kontakt" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">Kontakt</h2>
        <p className="mt-6 text-lg text-muted text-center max-w-2xl mx-auto">
          Imate pitanje ili želite ponudu? Pišite nam — odgovaramo brzo.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {/* Forma */}
          {poslato ? (
            <div className="bg-brand-50 border border-brand-100 rounded-xl p-10 text-center self-center">
              <p className="text-xl font-semibold text-brand-700">Hvala na poruci!</p>
              <p className="mt-2 text-muted">Javićemo vam se u najkraćem mogućem roku.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="ime" className="block text-sm font-medium text-muted mb-1.5">
                  Ime i prezime
                </label>
                <input
                  id="ime"
                  name="ime"
                  type="text"
                  required
                  placeholder="Vaše ime"
                  className="w-full rounded-lg border border-line px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-muted mb-1.5">
                  Email adresa
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="vas@email.com"
                  className="w-full rounded-lg border border-line px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="poruka" className="block text-sm font-medium text-muted mb-1.5">
                  Poruka
                </label>
                <textarea
                  id="poruka"
                  name="poruka"
                  required
                  rows={5}
                  placeholder="Kako vam možemo pomoći?"
                  className="w-full rounded-lg border border-line px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                />
              </div>
              {greska && (
                <p className="text-sm text-red-600">
                  Slanje nije uspelo. Pokušajte ponovo ili nas kontaktirajte direktno telefonom.
                </p>
              )}
              <button
                type="submit"
                disabled={saljeSe}
                className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-lg transition-colors"
              >
                {saljeSe ? 'Šalje se...' : 'Pošaljite poruku'}
              </button>
            </form>
          )}

          {/* Direktni podaci */}
          <div className="bg-sand rounded-xl p-8 sm:p-10 border border-line">
            <h3 className="text-xl font-semibold text-ink">Direktni kontakt</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-muted">Email</p>
                  <a href={`mailto:${FIRMA.email}`} className="font-medium text-ink hover:text-brand-600">
                    {FIRMA.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-muted">Telefon</p>
                  <p className="font-medium text-ink">{FIRMA.telefon}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const IKONICE = {
  instagram: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
  facebook: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  tiktok: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
    </svg>
  ),
  youtube: (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
}

function DrustveneMreze() {
  const aktivne = MREZE.filter((m) => m.aktivna)
  if (aktivne.length === 0) return null

  return (
    <section className="bg-brand-900 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Pratite naše radove</h2>
        <p className="mt-4 text-brand-100 max-w-2xl mx-auto">
          Pogledajte najnovije projekte, video zapise ugradnje i savete za održavanje parketa na našim društvenim mrežama.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {aktivne.map((m) => (
            <a
              key={m.naziv}
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white rounded-xl px-6 py-4 transition-colors"
            >
              <span className="text-white">{IKONICE[m.ikonica]}</span>
              <span className="text-left">
                <span className="block font-semibold leading-tight">{m.naziv}</span>
                <span className="block text-sm text-brand-100 leading-tight">{m.nalog}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white font-semibold text-lg">{FIRMA.naziv}</p>
        <nav className="flex gap-6">
          {NAVIGACIJA.map((link) => (
            <a key={link.href} href={link.href} className="text-sm hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-sm">© {new Date().getFullYear()} {FIRMA.naziv}. Sva prava zadržana.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <ONama />
        <Usluge />
        <Radovi />
        <Recenzije />
        <Kontakt />
        <DrustveneMreze />
      </main>
      <Footer />
    </div>
  )
}
