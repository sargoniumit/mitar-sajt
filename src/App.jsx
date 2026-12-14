import { useState, useEffect, useCallback } from 'react'
import { RADOVI } from './data/radovi'
import { MREZE } from './data/mreze'
import { RECENZIJE } from './data/recenzije'

// ============================================================
// PODACI O FIRMI — ovde upisite svoje podatke
// ============================================================
const FIRMA = {
  naziv: 'Parketarske Usluge NS',
  slogan: 'Savršen pod koji traje decenijama.',
  opis: 'Pozovite nas danas i saznajte više! +381 63 888 888',
  email: 'mitar@mitar.rs',
  telefon: '+381 63 888 888',
  adresa: 'Novosadska 123, Novi Sad',
}

// Tekst sekcije "O nama" — nezavisan od podnaslova u Hero sekciji
const O_NAMA_TEKST = 'Parketarske Usluge NS su tim majstora posvećenih preciznoj obradi i ugradnji drvenih podova u Novom Sadu i okolini. Već 10 godina pomažemo domaćinstvima i poslovnim prostorima da dobiju podove koji su lepi na pogled, prijatni pod nogama i dugotrajni u svakodnevnoj upotrebi.'

// USP stavke u sekciji "O nama"
const USP = [
  'Decenija iskustva',
  'Pažnja prema detaljima',
  'Poštovanje dogovora',
]

const USLUGE = [
  { naslov: 'Postavljanje parketa', opis: 'Ugradnja svih vrsta parketa, laminata i tarketta' },
  { naslov: 'Hoblovanje parketa', opis: 'Hoblovanje starih i novih, tek ugradjenih podnih obloga kao i bajcovanje' },
  { naslov: 'Fugovanje parketa', opis: '[Opis treće usluge — šta obuhvata i kome je namenjena.]' },
  { naslov: 'Poliranje parketa', opis: '[Opis četvrte usluge — šta obuhvata i kome je namenjena.]' },
  { naslov: 'Lakiranje parketa', opis: '[Opis četvrte usluge — šta obuhvata i kome je namenjena.]' },
  { naslov: 'Ugradnja raznih tipova lajsni', opis: '[Opis četvrte usluge — šta obuhvata i kome je namenjena.]' },
 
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
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#pocetna" className="text-xl font-bold text-brand-700 tracking-tight">
          {FIRMA.naziv}
        </a>

        {/* Desktop navigacija */}
        <nav className="hidden md:flex items-center gap-8">
          {NAVIGACIJA.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Zatražite ponudu
          </a>
        </nav>

        {/* Mobile dugme */}
        <button
          className="md:hidden p-2 text-gray-600"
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
        <nav className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-3">
          {NAVIGACIJA.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOtvoreno(false)}
              className="text-sm font-medium text-gray-700 py-2"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#kontakt"
            onClick={() => setOtvoreno(false)}
            className="bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg text-center"
          >
            Zatražite ponudu
          </a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="pocetna" className="pt-32 pb-20 sm:pt-40 sm:pb-28 bg-gradient-to-b from-brand-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
          {FIRMA.slogan}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
          {FIRMA.opis}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#kontakt"
            className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors"
          >
            Kontaktirajte nas
          </a>
          <a
            href="#usluge"
            className="border border-gray-300 hover:border-brand-600 hover:text-brand-600 text-gray-700 font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors"
          >
            Naše usluge
          </a>
        </div>
      </div>
    </section>
  )
}

function ONama() {
  return (
    <section id="o-nama" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">O nama</h2>
        <p className="mt-6 text-lg text-gray-600 text-center max-w-3xl mx-auto">
          {O_NAMA_TEKST}
        </p>
        <ul className="mt-12 max-w-4xl mx-auto flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 lg:mx-auto lg:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none">
          {USP.map((usp) => (
            <li key={usp} className="flex items-center gap-3 bg-gray-50 rounded-xl px-5 py-4 border border-gray-100 shrink-0 snap-center min-w-[75%] sm:min-w-[55%] lg:min-w-0">
              <span className="w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="font-medium text-gray-900">{usp}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Usluge() {
  return (
    <section id="usluge" className="py-20 sm:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">Usluge</h2>
        <p className="mt-6 text-lg text-gray-600 text-center max-w-3xl mx-auto">
          Naše usluge uključuju
        </p>
        <div className="mt-14 grid gap-8 grid-cols-2 lg:grid-cols-3">
          {USLUGE.map((u) => (
            <div
              key={u.naslov}
              className="bg-white rounded-2xl p-5 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-brand-600 text-white rounded-xl flex items-center justify-center mb-5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{u.naslov}</h3>
              <p className="mt-3 text-gray-600">{u.opis}</p>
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
          <p className="text-gray-500 text-xs mt-2">{indeks + 1} / {MEDIJI.length}</p>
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

// Indeks prvog medijuma zadatog rada u MEDIJI nizu
function prviMedijIndeks(radIndeks) {
  return RADOVI.slice(0, radIndeks).reduce((n, r) => n + r.mediji.length, 0)
}

function Radovi() {
  const [otvoren, setOtvoren] = useState(null)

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
    <section id="radovi" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">Naši radovi</h2>
        <p className="mt-6 text-lg text-gray-600 text-center max-w-3xl mx-auto">
          Pogledajte primere ugradnje, hoblovanja i lakiranja parketa iz naših prethodnih projekata.
        </p>

        <div className="mt-14 grid gap-6 grid-cols-2 lg:grid-cols-3">
          {RADOVI.map((rad, i) => (
            <button
              key={rad.naslov}
              onClick={() => setOtvoren(prviMedijIndeks(i))}
              className="group text-left rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {rad.mediji[0].tip === 'video' ? (
                  <video
                    src={rad.mediji[0].src}
                    muted
                    preload="metadata"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={rad.mediji[0].src}
                    alt={rad.naslov}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                {/* Oznaka za video / više medija */}
                {(rad.mediji[0].tip === 'video' || rad.mediji.length > 1) && (
                  <span className="absolute top-3 right-3 bg-black/60 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                    {rad.mediji[0].tip === 'video' ? '▶ Video' : `${rad.mediji.length} medija`}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-900">{rad.naslov}</h3>
                <p className="mt-1.5 text-sm text-gray-600">{rad.opis}</p>
              </div>
            </button>
          ))}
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
          className={`w-5 h-5 ${i < ocena ? 'text-amber-400' : 'text-gray-300'}`}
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
    <section id="recenzije" className="py-20 sm:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">Šta kažu naši klijenti</h2>
        <p className="mt-6 text-lg text-gray-600 text-center max-w-3xl mx-auto">
          Ponosni smo na poverenje koje nam klijenti ukazuju — evo njihovih utisaka o našem radu.
        </p>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {RECENZIJE.map((r) => (
            <figure
              key={`${r.ime}-${r.posao}`}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm flex flex-col"
            >
              <Zvezdice ocena={r.ocena} />
              <blockquote className="mt-4 text-gray-700 flex-1">„{r.tekst}"</blockquote>
              <figcaption className="mt-6 pt-4 border-t border-gray-100">
                <p className="font-semibold text-gray-900">{r.ime}</p>
                <p className="text-sm text-gray-500">{r.posao}</p>
                {r.izvor && (
                  <p className="mt-1 text-xs font-medium text-brand-600 uppercase tracking-wide">{r.izvor}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Kontakt() {
  const [poslato, setPoslato] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: ovde povezati slanje forme (email servis ili backend)
    setPoslato(true)
  }

  return (
    <section id="kontakt" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">Kontakt</h2>
        <p className="mt-6 text-lg text-gray-600 text-center max-w-2xl mx-auto">
          Imate pitanje ili želite ponudu? Pišite nam — odgovaramo brzo.
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {/* Forma */}
          {poslato ? (
            <div className="bg-brand-50 border border-brand-100 rounded-2xl p-10 text-center self-center">
              <p className="text-xl font-semibold text-brand-700">Hvala na poruci!</p>
              <p className="mt-2 text-gray-600">Javićemo vam se u najkraćem mogućem roku.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="ime" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Ime i prezime
                </label>
                <input
                  id="ime"
                  type="text"
                  required
                  placeholder="Vaše ime"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email adresa
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="vas@email.com"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="poruka" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Poruka
                </label>
                <textarea
                  id="poruka"
                  required
                  rows={5}
                  placeholder="Kako vam možemo pomoći?"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-semibold px-8 py-3.5 rounded-lg transition-colors"
              >
                Pošaljite poruku
              </button>
            </form>
          )}

          {/* Direktni podaci */}
          <div className="bg-gray-50 rounded-2xl p-8 sm:p-10 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">Direktni kontakt</h3>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href={`mailto:${FIRMA.email}`} className="font-medium text-gray-900 hover:text-brand-600">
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
                  <p className="text-sm text-gray-500">Telefon</p>
                  <p className="font-medium text-gray-900">{FIRMA.telefon}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-10 h-10 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-sm text-gray-500">Adresa</p>
                  <p className="font-medium text-gray-900">{FIRMA.adresa}</p>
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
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
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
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
    <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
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
