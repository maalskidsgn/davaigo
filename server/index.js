import { GRENZEN, anfrager, imSpeicherErlaubt, GRENZE_TEXT } from './grenzen.js'
import { anmelden as pushAnmelden, senden as pushSenden, adminErlaubt as pushAdminErlaubt } from './push.js'
import { erinnerungenStarten, erinnerungenPruefen } from './erinnerungen.js'
import { ruecklaeuferStarten } from './ruecklaeufer.js'
import { abmeldeZeichen } from './erinnerungMail.js'
import { wochenberichtStarten } from './wochenbericht.js'
import { konjugationNachschlagen, konjugationErzeugen, vorschlagsVerben, verbMarke } from './konjugation.js'
import { uebungenZurRegel, uebungenGemerkt, uebungenErzeugen } from './uebungen.js'
import { ZIEL, SUCH_SPRACHE, audioSprachen, istZielsprache } from './suchsprache.js'
import { appVersion } from './appVersion.js'
import { createHash } from 'node:crypto'
import { kiKontext, budgetErschoepft } from './ki.js'
// Kleiner Server, der das Transkript (Untertitel) eines YouTube-Videos holt.
// Er benutzt dafür das Programm "yt-dlp" (per Homebrew installiert), weil das
// zuverlässig an die YouTube-Untertitel kommt.
import express from 'express'
import { schnellUebersetzen, nachschlagenErlaubt } from './schnelluebersetzer.js'
import { execFile } from 'child_process'
import { mkdtemp, readFile, readdir, rm } from 'fs/promises'
import { tmpdir } from 'os'
import { join } from 'path'
import { findeRussischeInterpreten, ergaenzeSongs } from './interpreten.js'
import { uebersetzeWort, uebersetzeZeilen } from './uebersetzen.js'
import { erzeugeSatzliste, GRAMMATIK } from './saetze.js'
import { zugang as lesekursZugang, video as lesekursVideo } from './lesekurs.js'
import { zaehleKlick } from './partner.js'
import { status as sprechStatus, starte as sprechStarte, beende as sprechBeende, vergiss as sprechVergiss, gespraeche as sprechGespraeche, gespraech as sprechGespraech, loesche as sprechLoesche, suche as sprechSuche, starteAufsicht as sprechAufsicht } from './sprechen.js'
import { erzeugeLesetext, GEBIETE } from './lesetexte.js'
import { loescheKonto } from './konto.js'
import { schicke, freundschaftsanfrage, mailBereit } from './mail.js'
import {
  KI_PRO_TAG,
  monatsStand,
  nutzungHeute,
  zaehleNutzung,
  naechsteAuffuellung,
  VIDEOS_FREI_MONAT,
  BUECHER_FREI_MONAT,
} from './kontingent.js'
import {
  antworte,
  istPremium,
  tutorNutzungHeute,
  zaehleTutorNutzung,
  GESPRAECHE_PRO_TAG,
} from './gespraech.js'
import { pruefeHerkunft, verarbeiteKauf, kaufBereit } from './kauf.js'
import { nimmRueckmeldung } from './feedback.js'
import {
  starteBezahlung,
  verwaltungsLink,
  pruefeMeldung,
  verarbeiteMeldung,
  stripeBereit,
  holePreis,
  holePreise,
  holeAngebotsPreise,
} from './bezahlung.js'
import { aktuellesAngebot, aktuelleUmfrage, antwortSpeichern } from './aktionen.js'
import {
  holeTranskript as holeUeberDienst,
  tubeAlfredBereit,
  merkeInBibliothek,
  ausBibliothek,
} from './transkripte.js'
import {
  erzeugeEbook,
  nutzerAusToken,
  anzahlDiesenMonat,
  speichereEbook,
  FREI_PRO_MONAT,
  erzeugeVokabelliste,
  erzeugeVideoVokabeln,
  erzeugeBuchZusammenfassung,
  BUECHER_PREMIUM_PRO_MONAT,
} from './ebooks.js'
import { spracheAusAnfrage, zielsprache } from './sprache.js'

// Beim lokalen Entwickeln die Zugangsdaten aus .env.local einlesen.
// In der Produktion (Coolify/Docker) kommen sie als echte Umgebungsvariablen.
try {
  const { readFileSync } = await import('fs')
  const datei = new URL('../.env.local', import.meta.url)
  for (const zeile of readFileSync(datei, 'utf8').split('\n')) {
    const treffer = zeile.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/)
    if (treffer && !process.env[treffer[1]]) {
      process.env[treffer[1]] = treffer[2].trim()
    }
  }
} catch {
  // Keine .env.local vorhanden – das ist im Betrieb der Normalfall.
}

const app = express()

// Die Stripe-Meldung MUSS vor express.json stehen und roh bleiben:
// Stripe unterschreibt den unveraenderten Text. Sobald express.json
// ihn einliest und wieder ausgibt, passt die Signatur nicht mehr –
// dann waeren alle Meldungen ungueltig.
app.post(
  '/api/bezahlung/melden',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    try {
      const ereignis = pruefeMeldung(req.body, req.headers['stripe-signature'])
      const ergebnis = await verarbeiteMeldung(ereignis)
      console.log('[stripe]', ereignis.type, JSON.stringify(ergebnis))
      res.json({ empfangen: true })
    } catch (fehler) {
      // 400 signalisiert Stripe: nicht erneut versuchen (Signatur falsch).
      console.error('[stripe] Meldung abgelehnt:', fehler.message)
      res.status(400).json({ error: fehler.message })
    }
  }
)

// Der Server steht hinter dem Proxy von Coolify. Ohne das wäre req.ip für alle
// dieselbe Adresse, und die Grenzen je Adresse träfen alle Nutzer gemeinsam.
app.set('trust proxy', 1)
app.use(express.json({ limit: '2mb' }))
app.use(spracheAusAnfrage)
const PORT = process.env.PORT || 8787

// CORS: erlaubt dem Frontend (andere Domain, z.B. Vercel), diesen Server
// anzusprechen. Ohne diese Kopfzeilen blockt der Browser solche Anfragen.
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

// KI-Kosten je Nutzer: jede /api-Anfrage bekommt einen Kontext mit Token
// und Bereich, server/ki.js verbucht danach den Preis (10.11.2026)
app.use('/api', (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '') || null
  const bereich = (req.path.split('/')[1] || 'sonst').slice(0, 40)
  kiKontext.run({ token, bereich }, next)
})

// Gesundheits-Check: damit sieht das Hosting, dass der Server lebt
app.get('/health', (req, res) => res.json({ ok: true }))

// Claude-KI nur nutzen, wenn ein API-Schlüssel hinterlegt ist —
// sonst arbeitet der Vokabelgenerator mit Häufigkeits-Analyse + Übersetzung.

/**
 * Schaetzt ein, wie brauchbar ein Transkript ist.
 *
 * Automatische Untertitel von Musikvideos zerfallen typischerweise
 * in Bruchstuecke ("teot un", "bes en"): sehr kurze Zeilen, viele
 * Ein-Wort-Zeilen, kaum Woerter je Zeile. Genau daran erkennen
 * wir sie – ohne die Sprache verstehen zu muessen.
 *
 * @returns {{stufe: 'gut'|'mittel'|'schlecht', woerterProZeile: number}}
 */
function pruefeQualitaet(lines) {
  if (!lines?.length) return { stufe: 'schlecht', woerterProZeile: 0 }

  const woerterJe = lines.map((l) => l.text.trim().split(/\s+/).filter(Boolean).length)
  const schnitt = woerterJe.reduce((s, n) => s + n, 0) / woerterJe.length
  const anteilWinzig = woerterJe.filter((n) => n <= 2).length / woerterJe.length

  // Erfahrungswerte: Ordentliche Untertitel haben 5+ Woerter je
  // Zeile; unter 3,5 im Schnitt oder mehr als 35 % Zwei-Wort-Zeilen
  // ist der Text zerhackt.
  let stufe = 'gut'
  if (schnitt < 3.5 || anteilWinzig > 0.35) stufe = 'schlecht'
  else if (schnitt < 5 || anteilWinzig > 0.2) stufe = 'mittel'

  return { stufe, woerterProZeile: Math.round(schnitt * 10) / 10 }
}

/**
 * Welche dieser Videos haben ueberhaupt Untertitel?
 *
 * Ohne diese Pruefung landen Songs in den Treffern, die gar keinen
 * Text haben – der Nutzer klickt, wartet, und bekommt "keine
 * spanischen Untertitel". Schlimmer noch: Der Versuch geht ueber
 * den kostenpflichtigen Dienst.
 *
 * Ein einziger Aufruf prueft bis zu 50 Videos (1 Kontingent-Einheit).
 * Scheitert er – etwa weil der Schluessel auf eine andere Adresse
 * beschraenkt ist – lassen wir ALLE durch, statt gar nichts zu
 * zeigen.
 *
 * @returns {Promise<Set<string>|null>} IDs mit Untertiteln, oder null
 */
async function mitUntertiteln(ids) {
  const schluessel = process.env.YOUTUBE_API_KEY
  if (!schluessel || ids.length === 0) return null

  try {
    const antwort = await fetch(
      'https://www.googleapis.com/youtube/v3/videos' +
        `?part=contentDetails&id=${ids.slice(0, 50).join(',')}&key=${schluessel}`
    )
    if (!antwort.ok) return null

    const daten = await antwort.json()
    if (daten.error) {
      console.warn('[suche] Untertitel-Pruefung nicht moeglich:', daten.error.message)
      return null
    }
    return new Set(
      (daten.items ?? [])
        .filter((v) => v.contentDetails?.caption === 'true')
        .map((v) => v.id)
    )
  } catch {
    return null
  }
}

// Holt aus einer YouTube-URL die Video-ID (der Teil nach "v=" oder hinter youtu.be/)
function extractVideoId(url) {
  const patterns = [
    /(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/,
    /^([A-Za-z0-9_-]{11})$/,
  ]
  for (const p of patterns) {
    const m = url.match(p)
    if (m) return m[1]
  }
  return null
}

// Führt yt-dlp aus und gibt die Ausgabe zurück (als Promise, damit man "await" nutzen kann)
function runYtDlp(args) {
  return new Promise((resolve, reject) => {
    execFile('yt-dlp', args, { timeout: 60000 }, (err, stdout, stderr) => {
      if (err) {
        // Besser: YouTube-Blockade erkennen und verständlich erklären
        if (stderr?.includes('Sign in to confirm you\'re not a bot') || stderr?.includes('429')) {
          reject(new Error('YouTube hat diese Anfrage blockiert (zu viele Zugriffe von diesem Server). Das ist bei Rechenzentrums-IPs häufig. Lokal (auf der Mac) funktioniert es.'))
        } else {
          reject(new Error(stderr || err.message))
        }
      } else {
        resolve(stdout)
      }
    })
  })
}

app.get('/api/transcript', async (req, res) => {
  const videoId = extractVideoId(req.query.url || '')
  // Songs sollen als Musik abgelegt werden, nicht als normales Video
  const kategorie = req.query.art === 'musik' ? 'musik' : 'gefunden'
  if (!videoId) {
    return res.status(400).json({ error: 'Das sieht nicht wie ein YouTube-Link aus.' })
  }

  // ---------- Wochenkontingent (seit 09.11.2026) ----------
  // 1 neues Video pro Woche gratis – jedes zum ersten Mal geöffnete
  // zählt, auch aus der Mediathek. Musik bleibt frei. Ohne Anmeldung
  // (ältere App-Fassungen) vorerst keine Grenze.
  const vNutzer = await nutzerAusToken((req.headers.authorization || '').replace('Bearer ', '')).catch(() => null)
  // Seit 09.11.2026 (Manuel): Eigene YouTube-Videos nur mit Premium.
  // Gratis gibt es die Mediathek – was dort liegt, bleibt frei.
  // Seit 16.11.2026 (Manuel): 1 eigenes YouTube-Video pro Monat gratis. Ein
  // schon geöffnetes eigenes Video (eigen:<id>) zählt im selben Monat nicht noch einmal.
  if (vNutzer && kategorie !== 'musik' && !(await ausBibliothek(videoId)) && !(await istPremium(vNutzer.id))) {
    const en = req.query.sprache === 'en'
    const schonDa = (await nutzungHeute(vNutzer.id, 'eigen:' + videoId)) > 0
    if (!schonDa && (await nutzungHeute(vNutzer.id, 'video')) >= VIDEOS_FREI_MONAT) {
      return res.status(402).json({
        error: en
          ? `Your free video for this month is used up – new one ${naechsteAuffuellung(true)}. Premium: up to 100 of your own videos a month. The library is always free.`
          : `Dein Gratis-Video für diesen Monat ist verbraucht – ein neues gibt es ${naechsteAuffuellung()}. Mit Premium bis zu 100 eigene Videos im Monat. Die Mediathek ist immer gratis.`,
        grund: 'premium',
      })
    }
    if (!schonDa) {
      await zaehleNutzung(vNutzer.id, 'video')
      await zaehleNutzung(vNutzer.id, 'eigen:' + videoId)
    }
  }

  // Temporärer Ordner für die Untertitel-Datei
  const dir = await mkdtemp(join(tmpdir(), 'subs-'))
  try {
    // Titel des Videos holen
    const title = (
      await runYtDlp(['--skip-download', '--print', 'title', `https://www.youtube.com/watch?v=${videoId}`])
    ).trim()

    // Untertitel in ZWEI Stufen holen.
    //
    // Wichtig bei Musik: YouTubes automatische Spracherkennung
    // scheitert an Gesang und liefert Bruchstuecke wie "teot un".
    // Von Hand hochgeladene Untertitel (bei Lyrics-Videos die Regel)
    // sind dagegen wortgenau. Deshalb fragen wir sie ZUERST an und
    // nehmen die automatischen nur als Notloesung – klar markiert.
    const holeUntertitel = async (automatisch) => {
      await runYtDlp([
        '--skip-download',
        automatisch ? '--write-auto-subs' : '--write-subs',
        '--sub-langs', 'ru,ru-RU',
        '--sub-format', 'json3',
        '-o', join(dir, 'subs.%(ext)s'),
        `https://www.youtube.com/watch?v=${videoId}`,
      ])
      return (await readdir(dir)).filter((f) => f.endsWith('.json3'))
    }

    let files = await holeUntertitel(false)
    let automatisch = false
    if (files.length === 0) {
      files = await holeUntertitel(true)
      automatisch = true
    }

    if (files.length === 0) {
      return res.status(404).json({ error: 'Für dieses Video gibt es leider keine russischen Untertitel.' })
    }

    const captionData = JSON.parse(await readFile(join(dir, files[0]), 'utf8'))

    // YouTube liefert "events" mit Startzeit, Dauer und Text-Schnipseln
    const lines = (captionData.events || [])
      .filter((ev) => ev.segs)
      .map((ev) => ({
        text: ev.segs.map((s) => s.utf8).join('').replace(/\n/g, ' ').trim(),
        start: ev.tStartMs / 1000,
        end: (ev.tStartMs + (ev.dDurationMs || 0)) / 1000,
      }))
      .filter((l) => l.text)

    res.json({ videoId, title, lines, automatisch, qualitaet: pruefeQualitaet(lines) })
  } catch (err) {
    // yt-dlp scheitert auf Servern regelmäßig an YouTubes Bot-Sperre.
    // Dann übernimmt TubeAlfred – das kostet ein Guthaben, deshalb
    // wird es bewusst erst hier versucht.
    // ZUERST in der eigenen Datenbank nachsehen – kostet nichts.
    const gespeichert = await ausBibliothek(videoId)
    if (gespeichert) {
      console.log('aus der Bibliothek, kein Guthaben:', videoId)
      return res.json({ ...gespeichert, qualitaet: pruefeQualitaet(gespeichert.lines) })
    }

    if (tubeAlfredBereit()) {
      try {
        console.log('yt-dlp blockiert, frage TubeAlfred:', videoId)
        const ergebnis = await holeUeberDienst(videoId)
        // Gleich in die Bibliothek legen: so kostet dieses Video
        // nie wieder ein Guthaben – auch nicht bei anderen Nutzern
        merkeInBibliothek(videoId, ergebnis.title, ergebnis.lines, kategorie)
        // Auch ueber diesen Weg soll die App erfahren, ob der Text
        // brauchbar ist – sonst warnt sie nur bei lokal geholten.
        return res.json({ ...ergebnis, qualitaet: pruefeQualitaet(ergebnis.lines) })
      } catch (dienstFehler) {
        console.error('TubeAlfred:', dienstFehler.message)
        return res.status(502).json({ error: dienstFehler.message })
      }
    }
    console.error(err.message)
    res.status(500).json({ error: 'Transkript konnte nicht geladen werden: ' + err.message })
  } finally {
    // Temporären Ordner wieder aufräumen
    rm(dir, { recursive: true, force: true }).catch(() => {})
  }
})

// Der Türsteher der beiden Übersetzungs-Endpunkte.
//
// Jede Anfrage kostet OpenAI-Guthaben, und bis zum 02.11.2026 konnte
// sie jeder stellen. Das Tageskontingent aus kiTuersteher passt hier
// nicht: Ein Wort anzutippen ist die Grundfunktion der App, zehn am
// Tag wären nichts. Darum eigene Grenzen je Stunde.
//
// Anfragen ohne Anmeldung sind vorerst noch erlaubt, aber eng begrenzt:
// Die App-Fassung, die bei Apple in der Prüfung liegt, schickt noch
// keine Anmeldung mit. Eine harte Sperre würde bei ihr das Antippen von
// Wörtern abschalten. Sobald alle Nutzer eine neuere Fassung haben, in
// Coolify UEBERSETZEN_NUR_ANGEMELDET=1 setzen – dann ist es ganz zu.
const STUNDE = 3600000
const UEBERSETZ_GRENZEN = {
  wort: { nutzer: 600, adresse: 30, alleOhneAnmeldung: 1000 },
  zeilen: { nutzer: 30, adresse: 3, alleOhneAnmeldung: 40 },
}
const uebersetzZaehler = new Map()
const bekannteToken = new Map()

/** Zählt mit und sagt, ob noch Platz ist. Im Arbeitsspeicher: Ein Neustart setzt die Zähler zurück. */
function nochFrei(schluessel, grenze) {
  const jetzt = Date.now()
  let z = uebersetzZaehler.get(schluessel)
  if (!z || jetzt > z.bis) {
    if (uebersetzZaehler.size > 20000) uebersetzZaehler.clear()
    z = { anzahl: 0, bis: jetzt + STUNDE }
    uebersetzZaehler.set(schluessel, z)
  }
  if (z.anzahl >= grenze) return false
  z.anzahl++
  return true
}

/** Fragt Supabase nur alle fünf Minuten je Token: Wer liest, tippt viele Wörter nacheinander an. */
async function nutzerIdAusKopf(req) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return null
  const gemerkt = bekannteToken.get(token)
  if (gemerkt && Date.now() < gemerkt.bis) return gemerkt.id
  const nutzer = await nutzerAusToken(token).catch(() => null)
  if (bekannteToken.size > 5000) bekannteToken.clear()
  bekannteToken.set(token, { id: nutzer?.id ?? null, bis: Date.now() + 5 * 60000 })
  return nutzer?.id ?? null
}

async function uebersetzTuer(req, res, art) {
  const grenze = UEBERSETZ_GRENZEN[art]
  const nutzerId = await nutzerIdAusKopf(req)
  if (!nutzerId && process.env.UEBERSETZEN_NUR_ANGEMELDET === '1') {
    res.status(401).json({ error: 'Bitte zuerst anmelden.' })
    return false
  }
  const frei = nutzerId
    ? nochFrei(`${art}|nutzer|${nutzerId}`, grenze.nutzer)
    : nochFrei(`${art}|adresse|${req.ip}`, grenze.adresse) &&
      nochFrei(`${art}|alle`, grenze.alleOhneAnmeldung)
  if (!frei) {
    res.status(429).json({ error: 'Gerade zu viele Übersetzungen. Bitte versuch es später noch einmal.' })
    return false
  }
  return true
}

// Übersetzt ein russisches Wort ins Deutsche.
//
// Lief bis zum 23.08. über Googles Widget-Endpunkt, der inzwischen
// mit HTTP 429 sperrt – siehe server/uebersetzen.js. Jetzt macht das
// ein Sprachmodell, das nebenbei die Grundform findet: Wer "книгу"
// antippt, bekommt "das Buch" statt einer Fehlanzeige.
app.get('/api/translate', async (req, res) => {
  const word = (req.query.q || '').trim().slice(0, 100)
  if (!word) return res.status(400).json({ error: 'Kein Wort angegeben.' })
  if (!(await uebersetzTuer(req, res, 'wort'))) return
  if (!imSpeicherErlaubt('wort', anfrager(req), GRENZEN.wortTag)) {
    const en = zielsprache() === 'en'
    return res.status(429).json({ error: GRENZE_TEXT[en ? 'en' : 'de'](en ? 'word look-ups' : 'Wort-Übersetzungen', 'tag') })
  }
  try {
    // Der Satz drumherum (optional) – damit mehrdeutige Wörter passend übersetzt werden
    const satz = String(req.query.satz || '').trim().slice(0, 300)
    const translation = await uebersetzeWort(word, 'ru-de', satz)
    if (!translation) throw new Error('Leere Antwort')
    res.json({ translation })
  } catch (err) {
    console.error('Übersetzung fehlgeschlagen:', err.message)
    // Der echte Grund geht mit. Die App zeigt ihn an, statt einen
    // Ersatztext als Bedeutung auszugeben – siehe src/App.jsx.
    res.status(502).json({ error: err.message || 'Übersetzung fehlgeschlagen' })
  }
})

// Prüft, ob ein Video in fremde Seiten eingebettet werden darf.
// Manche Kanäle verbieten das – dann antwortet YouTubes oEmbed-Dienst
// mit einem Fehler, und wir sortieren das Video aus.
// Prüft, ob ein Video EINGEBETTET abspielbar ist (12.11.2026).
// Vorher nur per oEmbed – das sagt aber nur, ob es das Video gibt. Kanäle
// wie „Dreaming Spanish“ sperren das Abspielen auf fremden Seiten, oEmbed
// meldet trotzdem OK, und in der App stand „Video nicht verfügbar“.
// Die YouTube-Seite verrät es zuverlässig: "playableInEmbed":false.
const einbettCache = new Map() // videoId -> { ok, bis }
async function istEinbettbar(videoId) {
  const gemerkt = einbettCache.get(videoId)
  if (gemerkt && gemerkt.bis > Date.now()) return gemerkt.ok
  let ok = true
  try {
    const r = await fetch('https://www.youtube.com/watch?v=' + videoId, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36',
        'Accept-Language': 'de',
        Cookie: 'CONSENT=YES+1; SOCS=CAI',
      },
    })
    const html = r.ok ? await r.text() : ''
    const treffer = html.match(/"playableInEmbed":(true|false)/)
    if (treffer) ok = treffer[1] === 'true'
    else {
      // Seite nicht lesbar? Dann wie früher per oEmbed
      const o = await fetch(
        'https://www.youtube.com/oembed?format=json&url=' +
          encodeURIComponent('https://www.youtube.com/watch?v=' + videoId)
      )
      ok = o.ok
    }
  } catch {
    return true // Netzwerkproblem? Dann im Zweifel nicht wegfiltern.
  }
  einbettCache.set(videoId, { ok, bis: Date.now() + 24 * 3600 * 1000 })
  if (einbettCache.size > 5000) einbettCache.delete(einbettCache.keys().next().value)
  return ok
}

// Sucht Videos auf YouTube (über yt-dlp, ohne API-Schlüssel).
// Nicht-einbettbare Videos werden direkt herausgefiltert.
// Wie ein Niveau die Suche beeinflusst.
// YouTube kennt keine Sprachniveaus – wir steuern über Suchwörter und
// Videolänge. Für Anfänger sucht man gezielt nach langsam gesprochenen
// Lernvideos, für Fortgeschrittene nach echten Podcasts und Gesprächen.
// Die Zusätze sind bewusst knapp gehalten: zu viele Schlagwörter
// verschieben das Thema (z. B. führte "lento" zu Meditationsvideos).
const NIVEAU_SUCHE = {
  A1: { zusatz: 'простое объяснение', maxSek: 900 },
  A2: { zusatz: 'понятное объяснение', maxSek: 1200 },
  B1: { zusatz: 'объяснение', maxSek: 1800 },
  B2: { zusatz: '', maxSek: 2700 },
  C1: { zusatz: 'подкаст', maxSek: 4500 },
  C2: { zusatz: 'подкаст анализ', maxSek: 7200 },
}

// Die drei Längen zur Auswahl (in Sekunden)
const LAENGEN = {
  kurz: { min: 240, max: 660 },     // ~5–10 Minuten
  mittel: { min: 600, max: 960 },   // ~10–15 Minuten
  lang: { min: 900, max: 7200 },    // über 15 Minuten
}

app.get('/api/search', async (req, res) => {
  const q = (req.query.q || '').trim()
  const niveau = NIVEAU_SUCHE[req.query.niveau] ? req.query.niveau : null
  const laenge = LAENGEN[req.query.laenge] ?? null
  // Bei der Songsuche wollen wir Musik statt Erklärvideos
  const nurMusik = req.query.nurMusik === '1'
  if (!q) return res.status(400).json({ error: 'Kein Suchbegriff.' })
  try {
    // Deutsche Eingabe ins Russische übersetzen, damit auch russische
    // Videos gefunden werden ("gesunde Ernährung" -> "здоровое питание").
    // Steht dort schon Russisches, ändert die Übersetzung praktisch nichts.
    let suchbegriff = q
    // Ob das geklappt hat, wird weiter unten mitgeschickt. Vorher fiel
    // die Suche hier STILL auf den deutschen Begriff zurück, während
    // über der Trefferliste weiter "russische Videos" stand – genau
    // deshalb blieb der Google-Ausfall wochenlang unbemerkt.
    let uebersetzungGelang = true
    try {
      const russisch = await uebersetzeWort(q, 'de-ru')
      if (russisch) suchbegriff = russisch
      else uebersetzungGelang = false
    } catch (fehler) {
      console.error('Suchbegriff übersetzen:', fehler.message)
      uebersetzungGelang = false
    }

    // Beim Niveau helfen zusätzliche Suchwörter: "para principiantes"
    // findet andere Videos als "podcast debate".
    if (niveau && NIVEAU_SUCHE[niveau].zusatz) {
      suchbegriff += ' ' + NIVEAU_SUCHE[niveau].zusatz
    }

    // Songsuche: "letra" (Songtext) findet die Fassungen mit
    // eingeblendetem Text – genau die, bei denen auch Untertitel
    // vorhanden sind und die sich zum Mitlesen eignen.
    if (nurMusik) suchbegriff = `${suchbegriff} песня текст караоке`

    // Großzügig suchen: Einbettbarkeit, Länge und Niveau sieben kräftig aus
    const out = await runYtDlp([
      `ytsearch30:${suchbegriff}`,
      '--flat-playlist',
      '-J',
      '--no-warnings',
      // Neutrale Oberflächensprache → Original-Titel statt englischer Übersetzungen (siehe suchsprache.js)
      '--extractor-args',
      SUCH_SPRACHE,
    ])
    const data = JSON.parse(out)
    const gefunden = (data.entries || [])
      .filter((e) => e.id && e.title)
      // Nach gewünschter Länge sieben; ohne Auswahl gilt nur die
      // Obergrenze des Niveaus, damit nichts Endloses dabei ist
      .filter((e) => {
        const dauer = e.duration || 0
        // Songs sind kurz: alles über 10 Minuten ist eher ein Mix
        if (nurMusik) return dauer >= 60 && dauer <= 600
        if (laenge) return dauer >= laenge.min && dauer <= laenge.max
        if (niveau) return dauer > 0 && dauer <= NIVEAU_SUCHE[niveau].maxSek
        return true
      })
      .map((e) => ({
        videoId: e.id,
        title: e.title,
        channel: e.channel || e.uploader || '',
        duration: e.duration || 0,
        thumbnail: `https://i.ytimg.com/vi/${e.id}/mqdefault.jpg`,
      }))

    // Nur Videos in der Lernsprache (17.11.2026). Meldet YouTube die Tonsprache, entscheidet
    // sie; sonst der Original-Titel. Titel, die nichts verraten (nur Namen), rücken nur nach,
    // wenn sonst zu wenig übrig bliebe – englische nie.
    const ton = await audioSprachen(gefunden.map((v) => v.videoId))
    const urteil = gefunden.map((v) => (ton.has(v.videoId) ? ton.get(v.videoId).startsWith(ZIEL) : istZielsprache(v.title, uebersetzungGelang ? suchbegriff : '')))
    let alle = gefunden.filter((_, i) => urteil[i] === true)
    // Bei Songs stehen oft nur Namen im Titel – dort dürfen die Unklaren nachrücken
    if (nurMusik && alle.length < 4) alle = [...alle, ...gefunden.filter((_, i) => urteil[i] === null)]
    console.log(`[suche] „${suchbegriff}“: ${alle.length} von ${gefunden.length} Treffern in der Lernsprache (Tonsprache bekannt bei ${ton.size})`)

    // Alle parallel prüfen und nur einbettbare behalten
    const checks = await Promise.all(alle.map((v) => istEinbettbar(v.videoId)))
    let brauchbar = alle.filter((_, i) => checks[i])

    // Bei Songs zusaetzlich: nur Videos MIT Untertiteln. Ein Song
    // ohne Text ist fuer uns wertlos – und der Versuch, ihn zu
    // oeffnen, geht ueber den kostenpflichtigen Dienst.
    if (nurMusik) {
      const mitText = await mitUntertiteln(brauchbar.map((v) => v.videoId))
      if (mitText) {
        const gefiltert = brauchbar.filter((v) => mitText.has(v.videoId))
        console.log(`[suche] ${gefiltert.length} von ${brauchbar.length} Songs haben Untertitel`)
        // Wenn gar nichts uebrig bleibt, lieber die ungefilterten
        // zeigen als eine leere Liste
        if (gefiltert.length > 0) brauchbar = gefiltert
      }
    }

    res.json({
      results: brauchbar.slice(0, 10),
      suchbegriff,
      // Nur gesetzt, wenn wirklich etwas schiefging – die App zeigt
      // den Satz dann über der Trefferliste. Lieber zugeben, dass
      // etwas fehlt, als deutsche Videos als russische auszugeben.
      hinweis: uebersetzungGelang
        ? null
        : 'Der Suchbegriff konnte nicht ins Russische übersetzt werden – ' +
          'die Treffer sind deshalb vielleicht nicht russisch.',
    })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Suche fehlgeschlagen.' })
  }
})

// Die häufigsten russischen Füllwörter, die kein Lernender einzeln üben muss
const STOPWORDS = new Set(
  `и в во не что он на я с со как а то все она так его но да ты к у же вы за бы по только ее мне было вот от меня еще нет о из ему теперь когда даже ну вдруг ли если уже или ни быть был него до вас нибудь опять уж вам ведь там потом себя ничего ей может они тут где есть надо ней для мы тебя их чем была сам чтоб без будто чего раз тоже себе под будет ж тогда кто этот того потому этого какой совсем ним здесь этом один почти мой тем чтобы нее сейчас были куда зачем всех никогда можно при наконец два об другой хоть после над больше тот через эти нас про всего них какая много разве три эту моя впрочем хорошо свою этой перед иногда лучше чуть том нельзя такой им более всегда конечно всю между это`.split(/\s+/)
)

// Erstellt Vokabel-Vorschläge aus einem Transkript.
//
// Der Kommentar hier behauptete bis zum 30.10.2026, Claude wähle
// die Wörter aus. Das stimmte schon länger nicht: erzeugeVideoVokabeln
// in ebooks.js arbeitet mit gpt-4o-mini. Ohne Schlüssel bleibt es bei
// Häufigkeits-Analyse und automatischer Übersetzung.
app.post('/api/generate-vocab', async (req, res) => {
  const text = (req.body.text || '').slice(0, 8000)
  // "exclude" sind die Wörter, die der Nutzer schon gesammelt hat
  const bekannt = Array.isArray(req.body.exclude) ? req.body.exclude : []
  if (!text.trim()) return res.status(400).json({ error: 'Kein Text übergeben.' })

  const tuerV = await kiTuersteher(req, res, 'ki')
  if (!tuerV) return

  try {
    const vokabeln = await erzeugeVideoVokabeln(text, bekannt)
    await zaehleNutzung(tuerV.nutzer.id, 'ki')
    res.json({ quelle: 'ki', vokabeln })
  } catch (err) {
    console.error('Video-Vokabeln:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// Übersetzt viele Transkript-Zeilen auf einmal ins Deutsche.
//
// Die Arbeit steckt in server/uebersetzen.js. Dort sieht das Modell
// das ganze Paket auf einmal und trifft dadurch den Bezug, den eine
// Zeile-für-Zeile-Übersetzung verfehlt.
const UNTERTITEL = new Map() // Hash der Zeilen → Übersetzung
app.post('/api/translate-batch', async (req, res) => {
  const lines = Array.isArray(req.body.lines) ? req.body.lines.slice(0, 500) : []
  if (lines.length === 0) return res.status(400).json({ error: 'Keine Zeilen übergeben.' })
  // Schon einmal übersetzt? Dann kostet es nichts (10.11.2026)
  const schluessel = createHash('sha1').update(zielsprache() + '\n' + lines.join('\n')).digest('hex')
  if (UNTERTITEL.has(schluessel)) return res.json({ uebersetzungen: UNTERTITEL.get(schluessel) })
  if (!(await uebersetzTuer(req, res, 'zeilen'))) return
  if (!imSpeicherErlaubt('untertitel', anfrager(req), GRENZEN.untertitelMonat, 'monat')) {
    const en = zielsprache() === 'en'
    return res.status(429).json({ error: GRENZE_TEXT[en ? 'en' : 'de'](en ? 'subtitle translations' : 'Untertitel-Übersetzungen', 'monat') })
  }

  try {
    const uebersetzungen = await uebersetzeZeilen(lines)
    if (UNTERTITEL.size > 500) UNTERTITEL.delete(UNTERTITEL.keys().next().value)
    UNTERTITEL.set(schluessel, uebersetzungen)
    res.json({ uebersetzungen })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: err.message || 'Übersetzung fehlgeschlagen.' })
  }
})

// Satzliste mit KI erstellen – das Gegenstück zu /api/vokabelliste.
//
// Zwei Vorgaben sind möglich und lassen sich kombinieren: ein Thema
// ("Reisen") und eine Grammatikform ("instrumental"). Ohne beides
// schaut die KI auf die bisherigen Sätze und ergänzt passend.
app.post('/api/saetze', async (req, res) => {
  const thema = (req.body.thema || '').trim().slice(0, 80)
  const grammatik = GRAMMATIK[req.body.grammatik] ? req.body.grammatik : ''
  const bekannt = Array.isArray(req.body.bekannt) ? req.body.bekannt : []

  // Ohne jede Vorgabe braucht das Modell etwas, woran es sich
  // orientieren kann – sonst käme beliebiges Zeug zurück.
  if (!thema && !grammatik && bekannt.length < 5) {
    return res.status(400).json({
      error: 'Wähle ein Thema oder eine Form – dann lege ich los.',
    })
  }

  const tuerS = await kiTuersteher(req, res, 'ki')
  if (!tuerS) return

  try {
    const liste = await erzeugeSatzliste(thema, grammatik, bekannt)
    await zaehleNutzung(tuerS.nutzer.id, 'ki')
    res.json(liste)
  } catch (err) {
    console.error('Satzliste:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// Kurzer zweisprachiger Wissenstext zum mehrmaligen Lesen.

// Schnell-Übersetzer der Startseite: ein Wort in beliebiger Richtung (09.11.2026)
app.get('/api/schnell', async (req, res) => {
  const en = req.query.sprache === 'en'
  const nutzer = await nutzerAusToken((req.headers.authorization || '').replace('Bearer ', '')).catch(() => null)
  if (!nutzer) return res.status(401).json({ error: en ? 'Please sign in first.' : 'Bitte zuerst anmelden.' })
  if (!nachschlagenErlaubt(nutzer.id)) {
    return res.status(429).json({ error: en ? 'That was a lot for one day – try again tomorrow.' : 'Das waren heute sehr viele – morgen geht es weiter.' })
  }
  // Monatsgrenze (10.11.2026): Gratis 20, Premium 300 – der Übersetzer läuft über Sonnet
  const schnellPremium = await istPremium(nutzer.id)
  const schnellMax = schnellPremium ? GRENZEN.schnellPremiumMonat : GRENZEN.schnellFreiMonat
  if ((await nutzungHeute(nutzer.id, 'schnell')) >= schnellMax) {
    return res.status(429).json({ error: schnellPremium
      ? GRENZE_TEXT[en ? 'en' : 'de'](en ? 'quick translations' : 'den Schnell-Übersetzer', 'monat')
      : (en ? `You've used your ${schnellMax} free look-ups this month – Premium has ${GRENZEN.schnellPremiumMonat}.` : `Deine ${schnellMax} Gratis-Nachschläge für diesen Monat sind aufgebraucht – mit Premium sind es ${GRENZEN.schnellPremiumMonat}.`) })
  }
  try {
    const daten = await schnellUebersetzen(req.query.q, en ? 'en' : 'de')
    if (!daten?.treffer?.length) return res.status(404).json({ error: en ? 'No match found.' : 'Dazu habe ich nichts gefunden.' })
    await zaehleNutzung(nutzer.id, 'schnell')
    res.json(daten)
  } catch (err) {
    console.error('Schnell-Übersetzer:', err.message)
    res.status(502).json({ error: en ? 'Translation failed, please try again.' : 'Übersetzen hat nicht geklappt, bitte nochmal.' })
  }
})

// Stand der Gratis-Grenzen für die Anzeige (seit 09.11.2026)
app.get('/api/kontingent', async (req, res) => {
  try {
    const nutzer = await nutzerAusToken(req.headers.authorization?.replace('Bearer ', '')).catch(() => null)
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })
    const premium = await istPremium(nutzer.id)
    res.json({ premium, ...(await monatsStand(nutzer.id)) })
  } catch (err) {
    console.error('Kontingent:', err.message)
    res.status(500).json({ error: 'Kontingent konnte nicht geprüft werden.' })
  }
})

/**
 * Türsteher für alles, was KI-Geld kostet.
 *
 * Bis zum 30.10.2026 standen /api/vokabelliste und /api/lesetext
 * offen: keine Anmeldung, keine Grenze. Der Zähler lag allein in
 * src/limits.js, also im Browser – Konsole auf, localStorage
 * geleert, und das Kontingent war zurück. Wer die Adresse kannte,
 * konnte beliebig viele OpenAI-Anfragen auf unsere Rechnung
 * auslösen.
 *
 * @returns {Promise<{nutzer}|null>} null heißt: Es wurde schon
 *   geantwortet, der Aufrufer soll aufhören.
 */
async function kiTuersteher(req, res, art) {
  const nutzer = await nutzerAusToken(req.headers.authorization?.replace('Bearer ', ''))
  if (!nutzer) {
    res.status(401).json({ error: 'Bitte zuerst anmelden.' })
    return null
  }
  // Kostenbremse je Konto (17.11.2026, siehe server/ki.js)
  if (await budgetErschoepft(req.headers.authorization?.replace('Bearer ', ''))) {
    const en = zielsprache() === 'en'
    res.status(429).json({ error: GRENZE_TEXT[en ? 'en' : 'de'](en ? 'AI creations' : 'KI-Erstellungen', 'monat'), grund: 'obergrenze' })
    return null
  }
  // Premium: großzügige Obergrenze (10.11.2026, siehe server/grenzen.js)
  if (await istPremium(nutzer.id)) {
    if ((await nutzungHeute(nutzer.id, art)) >= GRENZEN.kiPremiumMonat) {
      const en = zielsprache() === 'en'
      res.status(429).json({ error: GRENZE_TEXT[en ? 'en' : 'de'](en ? 'AI creations' : 'KI-Erstellungen', 'monat'), grund: 'obergrenze' })
      return null
    }
    return { nutzer }
  }

  const heute = await nutzungHeute(nutzer.id, art)
  if (heute >= KI_PRO_TAG) {
    res.status(402).json({
      error: 'limit',
      nachricht:
        zielsprache() === 'en'
          ? `You've used your ${KI_PRO_TAG} free AI creations this month. New ones ${naechsteAuffuellung(true)} – or unlimited with Premium.`
          : `Deine ${KI_PRO_TAG} Gratis-Erstellungen für diesen Monat sind aufgebraucht. ` +
            `Neue gibt es ${naechsteAuffuellung()} – oder sofort unbegrenzt mit Premium.`,
    })
    return null
  }
  return { nutzer }
}

app.post('/api/lesetext', async (req, res) => {
  const gebiet = GEBIETE[req.body?.gebiet] ? req.body.gebiet : ''
  const thema = (req.body?.thema || '').trim().slice(0, 600)
  const stufe = ['a2', 'b1', 'b2'].includes(req.body?.stufe) ? req.body.stufe : 'b1'
  const bekannt = Array.isArray(req.body?.bekannt) ? req.body.bekannt : []

  const tuer = await kiTuersteher(req, res, 'ki')
  if (!tuer) return

  try {
    const text = await erzeugeLesetext(gebiet, thema, stufe, bekannt)
    // Erst nach Erfolg verbuchen – ein Fehlversuch soll nicht aufs
    // Kontingent gehen.
    await zaehleNutzung(tuer.nutzer.id, 'ki')
    res.json(text)
  } catch (err) {
    console.error('Lesetext:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// Erstellt eine Vokabelliste zu einem frei gewählten Thema (nur mit KI).
// KI-Konjugationstabellen (16.11.2026): Jede Tabelle zählt als KI-Erstellung –
// vorab erzeugte Verben kommen nur schneller (kein KI-Aufruf).
app.get('/api/konjugation/vorschlaege', (req, res) => res.json({ verben: vorschlagsVerben() }))
app.get('/api/konjugation', async (req, res) => {
  const en = req.query.sprache === 'en'
  const verb = String(req.query.verb || '').trim().slice(0, 40)
  if (!verb) return res.status(400).json({ error: en ? 'Please enter a verb.' : 'Bitte ein Verb eingeben.' })
  // Seit 16.11.2026 (Manuel): Der Verbgenerator zählt wie Listen, Sätze und
  // Texte zum KI-Kontingent – auch bei den vorab erzeugten Verben. Dasselbe
  // Verb zählt im selben Monat nur einmal (Merker verbMarke).
  const verbNutzer = await nutzerAusToken((req.headers.authorization || '').replace('Bearer ', '')).catch(() => null)
  if (!verbNutzer) return res.status(401).json({ error: en ? 'Please sign in first.' : 'Bitte zuerst anmelden.' })
  const fertig = konjugationNachschlagen(verb)
  if (fertig && (await nutzungHeute(verbNutzer.id, verbMarke(fertig.verb))) > 0) return res.json(fertig)
  const tuer = await kiTuersteher(req, res, 'ki')
  if (!tuer) return
  try {
    const daten = fertig ?? (await konjugationErzeugen(verb))
    if (!daten) return res.status(404).json({ error: en ? "That doesn't look like a verb." : 'Das sieht nicht nach einem Verb aus.' })
    const marke = verbMarke(daten.verb)
    if ((await nutzungHeute(tuer.nutzer.id, marke)) === 0) {
      await zaehleNutzung(tuer.nutzer.id, 'ki')
      await zaehleNutzung(tuer.nutzer.id, marke)
    }
    res.json(daten)
  } catch (err) {
    console.error('Konjugation:', err.message)
    res.status(502).json({ error: en ? 'That did not work, please try again.' : 'Das hat nicht geklappt, bitte nochmal.' })
  }
})

// Übungsgenerator (17.11.2026): fertige Sets zu den Regeln der Lektionen sind
// frei, freie Themen erzeugt die KI (zählt als KI-Erstellung).
app.get('/api/uebungen', (req, res) => {
  const set = uebungenZurRegel(req.query.regel)
  if (!set) return res.status(404).json({ error: 'Keine Übungen zu dieser Regel.' })
  res.json({ aufgaben: set })
})
app.post('/api/uebungen', async (req, res) => {
  const en = req.body?.sprache === 'en'
  const thema = String(req.body?.thema || '').trim().slice(0, 120)
  const niveau = /^(A1|A2|B1|B2|C1)$/.test(req.body?.niveau) ? req.body.niveau : 'A1'
  if (thema.length < 2) return res.status(400).json({ error: en ? 'Please enter a topic.' : 'Bitte ein Thema eingeben.' })
  const tuer = await kiTuersteher(req, res, 'ki')
  if (!tuer) return
  try {
    const set = uebungenGemerkt(thema, niveau) ?? (await uebungenErzeugen(thema, niveau))
    if (!set) {
      return res.status(404).json({
        error: en
          ? "I can't build exercises for that. Try a grammar topic or a situation."
          : 'Dazu kann ich keine Übungen bauen. Versuch ein Grammatikthema oder eine Situation.',
      })
    }
    await zaehleNutzung(tuer.nutzer.id, 'ki')
    res.json(set)
  } catch (err) {
    console.error('Übungen:', err.message)
    res.status(502).json({ error: en ? 'That did not work, please try again.' : 'Das hat nicht geklappt, bitte nochmal.' })
  }
})

// Einführungs-Lektion (15.11.2026): Die KI-Liste darin zählt nicht zu den
// Gratis-Erstellungen – aber nur für neue Konten (jünger als 3 Tage).
function einfuehrungFrei(req, tuer) {
  const seit = Date.parse(tuer?.nutzer?.created_at || '')
  return req.body?.einfuehrung === true && Number.isFinite(seit) && Date.now() - seit < 3 * 86400000
}

app.post('/api/vokabelliste', async (req, res) => {
  const thema = (req.body.thema || '').trim().slice(0, 80)
  // Die schon gesammelten Wörter: verhindern Dopplungen und verraten
  // dem Modell, auf welchem Stand die Person ist.
  const bekannt = Array.isArray(req.body.bekannt) ? req.body.bekannt : []
  const anzahl = req.body.anzahl

  // Ohne Thema wählt die KI selbst – dafür braucht sie aber Wörter,
  // an denen sie sich orientieren kann.
  if (!thema && bekannt.length < 5) {
    return res.status(400).json({
      error: 'Sammle erst ein paar Wörter, dann kann ich dir passende Vorschläge machen.',
    })
  }

  const tuer = await kiTuersteher(req, res, 'ki')
  if (!tuer) return

  try {
    const wortart = ['verben', 'adjektive', 'nomen'].includes(req.body.wortart) ? req.body.wortart : 'alle'
    const ergebnis = await erzeugeVokabelliste(thema, bekannt, anzahl, wortart, req.body.sprache === 'en' ? 'en' : 'de')
    if (!einfuehrungFrei(req, tuer)) await zaehleNutzung(tuer.nutzer.id, 'ki')
    res.json(ergebnis)
  } catch (err) {
    console.error('Vokabelliste:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// Buch-Generator im Blinkist-Stil (10.11.2026): Titel oder eingefügter
// Text → 8 Kapitel zweisprachig (A1 zeigt die App auch in Lautschrift).
// Nur Premium (Fair-Use-Grenze). Gratis: die 6 Bücher der Bibliothek.
app.post('/api/buch', async (req, res) => {
  const en = req.body?.sprache === 'en'
  const titel = String(req.body?.titel || '').trim().slice(0, 160)
  const text = String(req.body?.text || '')
  const niveau = ['A1', 'A2', 'B1', 'B2', 'C1'].includes(req.body?.niveau) ? req.body.niveau : 'A2'
  if (!titel && text.trim().length < 400) {
    return res.status(400).json({ error: en ? 'Enter a book title or paste some text from the book.' : 'Gib einen Buchtitel ein oder füge Text aus dem Buch ein.' })
  }
  // Seit 16.11.2026 (Manuel): 1 eigenes E-Book pro Monat gratis – eigener
  // Zähler, der KI-Topf (Listen, Sätze …) bleibt davon unberührt.
  const buchNutzer = await nutzerAusToken(req.headers.authorization?.replace('Bearer ', '')).catch(() => null)
  if (!buchNutzer) return res.status(401).json({ error: en ? 'Please sign in first.' : 'Bitte zuerst anmelden.' })
  let tuerB
  if (await istPremium(buchNutzer.id)) {
    tuerB = await kiTuersteher(req, res, 'ki')
    if (!tuerB) return
  } else {
    if ((await nutzungHeute(buchNutzer.id, 'buch')) >= BUECHER_FREI_MONAT) {
      const nachricht = en
        ? `Your free e-book for this month is used up – a new one ${naechsteAuffuellung(true)}. Premium: up to 50 a month.`
        : `Dein Gratis-E-Book für diesen Monat ist verbraucht – ein neues gibt es ${naechsteAuffuellung()}. Mit Premium bis zu 50 im Monat.`
      return res.status(402).json({ error: nachricht, nachricht, grund: 'premium' })
    }
    tuerB = { nutzer: buchNutzer }
  }
  if ((await nutzungHeute(tuerB.nutzer.id, 'buch')) >= BUECHER_PREMIUM_PRO_MONAT) {
    return res.status(429).json({ error: en
      ? `You've created ${BUECHER_PREMIUM_PRO_MONAT} books this month – new ones ${naechsteAuffuellung(true)}.`
      : `Du hast diesen Monat schon ${BUECHER_PREMIUM_PRO_MONAT} Bücher erstellt – neue gibt es ${naechsteAuffuellung()}.` })
  }
  try {
    const buch = await erzeugeBuchZusammenfassung({ titel, text, niveau, sprache: req.body?.sprache })
    await zaehleNutzung(tuerB.nutzer.id, 'buch')
    res.json(buch)
  } catch (err) {
    console.error('Buch-Generator:', err.message)
    res.status(500).json({ error: en ? 'The summary could not be created.' : 'Die Zusammenfassung konnte nicht erstellt werden.' })
  }
})

// ============================================================
//  Bilinguale E-Books
// ============================================================

// Wie viele Bücher darf der Nutzer diesen Monat noch erzeugen?
app.get('/api/ebook/kontingent', async (req, res) => {
  try {
    const nutzer = await nutzerAusToken(req.headers.authorization?.replace('Bearer ', ''))
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })

    // Seit 09.11.2026: E-Books zählen in den gemeinsamen KI-Monatstopf
    if (await istPremium(nutzer.id)) return res.json({ genutzt: 0, frei: 9999, gesamt: 9999, premium: true })
    const genutzt = await nutzungHeute(nutzer.id, 'ki')
    res.json({ genutzt, frei: Math.max(0, KI_PRO_TAG - genutzt), gesamt: KI_PRO_TAG, monat: true })
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Kontingent konnte nicht geprüft werden.' })
  }
})

// Ein neues E-Book erzeugen
app.post('/api/ebook', async (req, res) => {
  const thema = (req.body?.thema || '').trim()
  const niveau = req.body?.niveau || 'A2'

  if (!thema) return res.status(400).json({ error: 'Bitte gib ein Thema an.' })

  const tuerE = await kiTuersteher(req, res, 'ki')
  if (!tuerE) return
  try {
    const nutzer = tuerE.nutzer
    const buch = await erzeugeEbook(thema, niveau)
    const gespeichert = await speichereEbook(nutzer.id, buch)
    await zaehleNutzung(nutzer.id, 'ki')
    const genutzt = await nutzungHeute(nutzer.id, 'ki')
    res.json({ buch: gespeichert, frei: Math.max(0, KI_PRO_TAG - genutzt) })
  } catch (err) {
    console.error('E-Book:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// Spotify-Künstler durch die KI filtern: Wer singt auf Russisch?
app.post('/api/spotify/interpreten', async (req, res) => {
  try {
    const kuenstler = req.body?.kuenstler ?? []
    const ergebnis = await findeRussischeInterpreten(kuenstler)

    // Songs aus der Bibliothek des Nutzers uebernehmen …
    const ausBibliothek = new Map(kuenstler.map((k) => [k.name, k.songs ?? []]))
    for (const i of ergebnis.interpreten) {
      i.songs = (ausBibliothek.get(i.name) ?? []).slice(0, 5)
    }

    // … und wo weniger als 3 zusammenkommen, von der KI auffuellen.
    // Spotifys Katalog-Abfragen stehen uns nicht mehr offen.
    const duenn = ergebnis.interpreten.filter((i) => i.songs.length < 3).map((i) => i.name)
    if (duenn.length) {
      try {
        const { interpreten: vorschlaege } = await ergaenzeSongs(duenn)
        const nachName = new Map(vorschlaege.map((v) => [v.name, v.songs]))
        for (const i of ergebnis.interpreten) {
          if (i.songs.length >= 3) continue
          const bekannt = new Set(i.songs.map((s) => s.titel.toLowerCase()))
          for (const titel of nachName.get(i.name) ?? []) {
            if (i.songs.length >= 5) break
            if (bekannt.has(titel.toLowerCase())) continue
            i.songs.push({ titel, ausKi: true })
          }
        }
      } catch (fehler) {
        console.error('[interpreten] Songs ergaenzen fehlgeschlagen:', fehler.message)
      }
    }
    res.json(ergebnis)
  } catch (fehler) {
    res.status(500).json({ error: fehler.message })
  }
})

// ---------- Bezahlung ----------
// Sagt der App, ob Bezahlen ueberhaupt eingerichtet ist.
app.get('/api/bezahlung/status', async (req, res) => {
  if (!stripeBereit()) return res.json({ bereit: false })

  // Der öffentliche Schlüssel ist nicht geheim – er steht in jeder
  // Stripe-Einbindung im Quelltext. Er kommt trotzdem vom Server und
  // nicht aus dem Build: So passt derselbe Build zu Test- und
  // Echtbetrieb, und ein Wechsel braucht keinen neuen Build.
  const antwort = {
    bereit: true,
    schluessel: process.env.STRIPE_PUBLIC_KEY || null,
  }
  try {
    const preise = await holePreise()
    res.json({ ...antwort, preis: preise.monat ?? null, preise })
  } catch (fehler) {
    // Bezahlen geht, nur der Preis liess sich nicht laden
    res.json({ ...antwort, preis: null, hinweis: fehler.message })
  }
})

// Bezahlvorgang starten. Die Nutzer-Kennung nehmen wir NICHT aus der
// Anfrage, sondern aus dem geprueften Anmelde-Token – sonst koennte
// jemand ein Abo auf ein fremdes Konto buchen.
app.post('/api/bezahlung/start', async (req, res) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = await nutzerAusToken(token)
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })

    const herkunft = req.body?.herkunft || 'https://davaigo.de'
    // 'elements' = Formular in der App (Standard), 'hosted' = Stripe-Seite
    const art = req.body?.art === 'hosted' ? 'hosted' : 'elements'
    const tarif = ['monat', 'jahr', 'lifetime'].includes(req.body?.tarif) ? req.body.tarif : 'monat'
    // Läuft für dieses Konto ein Angebot, gilt automatisch der Angebotspreis
    const angebot = await aktuellesAngebot(nutzer).catch(() => null)
    res.json(await starteBezahlung(nutzer.id, nutzer.email, herkunft, art, tarif, angebot?.rabatt ?? 0))
  } catch (fehler) {
    res.status(500).json({ error: fehler.message })
  }
})

// Stripes eigene Verwaltungsseite (kuendigen, Zahlungsart aendern)
/*
 * Kaeufe aus den App Stores, gemeldet von RevenueCat.
 *
 * Anders als bei Stripe gibt es keine Signatur ueber dem Text,
 * sondern einen festen Authorization-Header, den man im
 * RevenueCat-Dashboard selbst eintraegt. Deshalb darf diese Route
 * auch hinter express.json stehen.
 */
app.post('/api/kauf/melden', async (req, res) => {
  try {
    if (!kaufBereit()) return res.status(503).json({ error: 'Kaufmeldungen sind nicht eingerichtet.' })
    pruefeHerkunft(req.headers.authorization)
    const ergebnis = await verarbeiteKauf(req.body)
    console.log('[kauf]', JSON.stringify(ergebnis))
    res.json({ empfangen: true })
  } catch (fehler) {
    // 401 bei falschem Schluessel, sonst 400: In beiden Faellen soll
    // RevenueCat es nicht endlos erneut versuchen.
    const code = fehler.message === 'Nicht berechtigt.' ? 401 : 400
    console.error('[kauf] abgelehnt:', fehler.message)
    res.status(code).json({ error: fehler.message })
  }
})

// Feedback-Formular: auch ohne Konto erreichbar, die Prüfung steckt in feedback.js
app.post('/api/feedback', async (req, res) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = token ? await nutzerAusToken(token).catch(() => null) : null
    const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim()
    await nimmRueckmeldung(req.body, { nutzer, ip })
    res.json({ gesendet: true })
  } catch (fehler) {
    res.status(400).json({ error: fehler.message })
  }
})

app.post('/api/bezahlung/verwalten', async (req, res) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = await nutzerAusToken(token)
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })

    const url = await verwaltungsLink(nutzer.id, req.body?.herkunft || 'https://davaigo.de')
    res.json({ url })
  } catch (fehler) {
    res.status(500).json({ error: fehler.message })
  }
})

// Konto endgueltig loeschen. Apple und Google verlangen das von
// jeder App, in der man sich registrieren kann.
app.post('/api/konto/loeschen', async (req, res) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = await nutzerAusToken(token)
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })

    const ergebnis = await loescheKonto(nutzer)
    console.log('[konto] geloescht:', nutzer.id, JSON.stringify(ergebnis))
    res.json(ergebnis)
  } catch (fehler) {
    res.status(500).json({ error: fehler.message })
  }
})


// ============================================================
//  Sprechen mit Dascha – der KI-Tutor
// ============================================================

app.post('/api/gespraech', async (req, res) => {
  const verlauf = Array.isArray(req.body.verlauf) ? req.body.verlauf : null
  if (!verlauf || verlauf.length === 0) {
    return res.status(400).json({ error: 'Kein Gespraechsverlauf uebergeben.' })
  }
  // Der letzte Zug MUSS vom Nutzer sein – sonst antwortet der Tutor
  // auf sich selbst.
  if (verlauf[verlauf.length - 1].rolle !== 'ich') {
    return res.status(400).json({ error: 'Zuletzt ist der Nutzer dran.' })
  }

  try {
    // Anmeldung ist Pflicht – nur so laesst sich das Tageslimit pro
    // Konto fuehren.
    const nutzer = await nutzerAusToken(req.headers.authorization?.replace('Bearer ', ''))
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })

    // Das Limit gilt nur fuer Gratis-Nutzer. Erst pruefen, dann
    // antworten: Ein Aufruf, der ohnehin abgelehnt wird, soll kein
    // OpenAI-Geld kosten.
    const premium = await istPremium(nutzer.id)
    if (premium && (await tutorNutzungHeute(nutzer.id)) >= GRENZEN.tutorPremiumTag) {
      const en = zielsprache() === 'en'
      return res.status(429).json({ error: 'limit', nachricht: GRENZE_TEXT[en ? 'en' : 'de'](en ? 'tutor messages' : 'Tutor-Nachrichten', 'tag') })
    }
    if (!premium) {
      const heute = await tutorNutzungHeute(nutzer.id)
      if (heute >= GESPRAECHE_PRO_TAG) {
        return res.status(402).json({
          error: 'limit',
          nachricht:
            `Du hast heute ${GESPRAECHE_PRO_TAG} Nachrichten geschrieben. ` +
            'Morgen geht es weiter – oder unbegrenzt mit Premium.',
        })
      }
    }

    const niveau = (req.body.niveau || 'Anfaenger').toString().slice(0, 40)
    const antwortObj = await antworte(verlauf, niveau)

    // Erst nach erfolgreicher Antwort verbuchen.
    let frei = null
    const genutzt = await zaehleTutorNutzung(nutzer.id) // auch Premium – für die Obergrenze
    if (!premium) frei = Math.max(0, GESPRAECHE_PRO_TAG - genutzt)
    res.json({ ...antwortObj, frei })
  } catch (err) {
    console.error('Gespraech:', err.message)
    res.status(500).json({ error: 'Der Tutor antwortet gerade nicht. Bitte spaeter erneut.' })
  }
})


// ============================================================
//  Mails rund um Freunde und Meldungen
// ============================================================

// "X moechte mit dir lernen." Die Adresse des Empfaengers holt der
// Server selbst - sie kommt nie in den Browser.
app.post('/api/freunde/melden', async (req, res) => {
  try {
    if (!mailBereit()) return res.json({ gesendet: false, grund: 'kein-smtp' })

    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = token ? await nutzerAusToken(token).catch(() => null) : null
    if (!nutzer) return res.status(401).json({ error: 'Nicht angemeldet.' })

    const kopf = {
      apikey: process.env.SUPABASE_SERVICE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_KEY}`,
    }
    const basis = `${process.env.SUPABASE_URL}/rest/v1`

    // Gibt es die offene Anfrage wirklich, und ist sie von diesem Nutzer?
    // Ohne diese Pruefung koennte jemand ueber den Endpunkt beliebige
    // Leute anschreiben lassen.
    const a = await fetch(
      `${basis}/freunde?select=an&von=eq.${nutzer.id}&status=eq.offen&order=erstellt_am.desc&limit=1`,
      { headers: kopf }
    )
    const anfrage = (await a.json())[0]
    if (!anfrage) return res.json({ gesendet: false, grund: 'keine-anfrage' })

    // Name des Anfragenden – der steht in der Mail
    const p = await fetch(`${basis}/profile?select=benutzername&id=eq.${nutzer.id}`, {
      headers: kopf,
    })
    const von = (await p.json())[0]?.benutzername || 'Jemand'

    // Adresse des Empfaengers – nur hier, nie im Browser
    const u = await fetch(`${process.env.SUPABASE_URL}/auth/v1/admin/users/${anfrage.an}`, {
      headers: kopf,
    })
    const empfaenger = await u.json()
    const ziel = empfaenger?.email
    if (!ziel) return res.json({ gesendet: false, grund: 'keine-adresse' })
    const englisch = Boolean(empfaenger?.user_metadata?.englisch)

    const adresse = (req.body?.herkunft || 'https://davaigo.de').replace(/\/$/, '')
    const ok = await schicke({ an: ziel, ...freundschaftsanfrage({ von: englisch && von === 'Jemand' ? 'Someone' : von, adresse, englisch }) })
    res.json({ gesendet: ok })
  } catch (fehler) {
    console.error('Freundesmail:', fehler.message)
    res.json({ gesendet: false })
  }
})

// Eine Meldung steht in der Tabelle "meldungen" – und geht
// zusaetzlich per Mail raus. Eine Meldung, die niemand liest, waere
// keine.
app.post('/api/meldung', async (req, res) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = token ? await nutzerAusToken(token).catch(() => null) : null
    if (!nutzer) return res.status(401).json({ error: 'Nicht angemeldet.' })

    const { wen, grund, bemerkung } = req.body || {}
    if (!wen || !grund) return res.status(400).json({ error: 'Unvollstaendig.' })

    if (!mailBereit()) return res.json({ gesendet: false, grund: 'kein-smtp' })

    const kopf = {
      apikey: process.env.SUPABASE_SERVICE_KEY,
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_KEY}`,
    }
    const p = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/profile?select=benutzername&id=eq.${nutzer.id}`,
      { headers: kopf }
    )
    const melder = (await p.json())[0]?.benutzername || nutzer.email || 'unbekannt'

    const GRUND_TEXT = {
      bild: 'Anstoessiges Profilbild',
      name: 'Anstoessiger Benutzername',
      belaestigung: 'Belaestigung',
      spam: 'Spam oder Werbung',
      anderes: 'Etwas anderes',
    }

    const ok = await schicke({
      an: process.env.MELDUNGEN_AN || 'lernen@davaigo.de',
      betreff: `Meldung: ${String(wen).slice(0, 40)} (${GRUND_TEXT[grund] || grund})`,
      text:
        `${melder} hat ${wen} gemeldet.\n\n` +
        `Grund: ${GRUND_TEXT[grund] || grund}\n` +
        (bemerkung ? `Bemerkung: ${String(bemerkung).slice(0, 500)}\n` : '') +
        `\nDie Meldung steht in der Tabelle "meldungen" (Stand: offen).\n` +
        `Profil ansehen: https://davaigo.de\n`,
    })
    res.json({ gesendet: ok })
  } catch (fehler) {
    console.error('Meldung:', fehler.message)
    res.json({ gesendet: false })
  }
})

/* ------------------------------------------------------------------ *
 *  Sprach-Trainer: Der Ton laeuft direkt zwischen Browser und OpenAI,
 *  hier gibt es nur Freigabe, Schluessel und Auswertung.
 * ------------------------------------------------------------------ */
function sprechRoute(arbeit) {
  return async (req, res) => {
    try {
      const nutzer = await nutzerAusToken((req.headers.authorization || '').replace('Bearer ', ''))
      if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })
      res.json(await arbeit(nutzer, req.body ?? {}, req))
    } catch (fehler) {
      console.error('[sprechen]', fehler.message)
      res.status(fehler.code || 500).json({ error: fehler.message })
    }
  }
}
app.get('/api/sprechen/status', sprechRoute((nutzer) => sprechStatus(nutzer)))
app.post('/api/sprechen/start', sprechRoute(sprechStarte))
app.post('/api/sprechen/ende', sprechRoute(sprechBeende))
app.get('/api/sprechen/gespraeche', sprechRoute(sprechGespraeche))
app.get('/api/sprechen/gespraech/:id', sprechRoute(sprechGespraech))
app.post('/api/sprechen/gespraech/:id/loeschen', sprechRoute(sprechLoesche))
app.post('/api/sprechen/suche', sprechRoute(sprechSuche))
// Push-Benachrichtigungen & Mindestversion der Store-Apps (14.11.2026)
// Premium-Pause zwischen Lektionen (24.11.2026): Schalter ohne neues App-Paket.
// Coolify: PAUSE_AN=1 schaltet ein, PAUSE_JEDE (Lektionen, Vorgabe 3), PAUSE_SEKUNDEN (Vorgabe 5),
// PAUSE_ERSTER_TAG=1 zeigt sie auch schon am ersten Lerntag (Vorgabe: erster Tag frei)
app.get('/api/app/pause', (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json({ an: process.env.PAUSE_AN === '1', jede: Number(process.env.PAUSE_JEDE) || 3, sekunden: Number(process.env.PAUSE_SEKUNDEN) || 5, ersterTagFrei: process.env.PAUSE_ERSTER_TAG !== '1' })
})

// Angebote und Umfragen (aktionen.js): Die App fragt beim Start, ob etwas läuft.
app.get('/api/app/angebot', async (req, res) => {
  res.set('Cache-Control', 'no-store')
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = token ? await nutzerAusToken(token) : null
    const angebot = await aktuellesAngebot(nutzer)
    if (!angebot) return res.json({ angebot: null })
    // Web-Preise aus Stripe; in den Apps kommen die Preise aus dem Store
    let preise = null
    try { if (stripeBereit()) preise = await holeAngebotsPreise(angebot.rabatt) } catch { /* Anzeige geht auch ohne */ }
    res.json({ angebot: { ...angebot, preise } })
  } catch (fehler) {
    console.warn('[angebot]', fehler.message)
    res.json({ angebot: null })
  }
})

app.get('/api/app/umfrage', async (req, res) => {
  res.set('Cache-Control', 'no-store')
  try {
    const nutzer = await nutzerAusToken((req.headers.authorization || '').replace('Bearer ', ''))
    res.json({ umfrage: nutzer ? await aktuelleUmfrage(nutzer.id) : null })
  } catch (fehler) {
    console.warn('[umfrage]', fehler.message)
    res.json({ umfrage: null })
  }
})

app.post('/api/app/umfrage', async (req, res) => {
  try {
    const nutzer = await nutzerAusToken((req.headers.authorization || '').replace('Bearer ', ''))
    if (!nutzer) return res.status(401).json({ error: 'Bitte zuerst anmelden.' })
    await antwortSpeichern(nutzer.id, req.body?.id, req.body?.antworten, {
      sprache: req.body?.sprache === 'en' ? 'en' : 'de',
      plattform: ['ios', 'android', 'web'].includes(req.body?.plattform) ? req.body.plattform : 'web',
    })
    res.json({ gespeichert: true })
  } catch (fehler) {
    res.status(400).json({ error: fehler.message })
  }
})

app.get('/api/app/version', (req, res) => {
  res.set('Cache-Control', 'no-store')
  res.json(appVersion(req.query.plattform))
})
app.post('/api/push/anmelden', sprechRoute((nutzer, body) => pushAnmelden(nutzer, body)))
// Erinnerungen Tag 1/Tag 3: Probelauf ohne Versand (15.11.2026)
// Abmelde-Link aus den Erinnerungs-Mails (22.11.2026)
app.get('/api/erinnerungen/abmelden', async (req, res) => {
  const id = String(req.query.id || ''), z = String(req.query.z || '')
  const seite = (titel, text) => res.type('html').send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titel}</title><body style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#f7f5f9;display:grid;place-items:center;min-height:90vh;margin:0;padding:16px"><div style="background:#fff;border-radius:20px;padding:32px;max-width:420px;text-align:center;border:1px solid #eee"><h1 style="font-size:20px;color:#1d1b33">${titel}</h1><p style="color:#7b7386;line-height:1.6">${text}</p></div>`)
  if (!/^[0-9a-f-]{36}$/i.test(id) || z !== abmeldeZeichen(id)) return seite('Link ungültig', 'Dieser Abmelde-Link stimmt nicht.')
  try {
    const r = await fetch(`${process.env.SUPABASE_URL}/auth/v1/admin/users/${id}`, {
      method: 'PUT',
      headers: { apikey: process.env.SUPABASE_SERVICE_KEY, Authorization: `Bearer ${process.env.SUPABASE_SERVICE_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ app_metadata: { erinnerung_mail_aus: new Date().toISOString() } }),
    })
    if (!r.ok) throw new Error(String(r.status))
    seite('Abgemeldet', 'Du bekommst keine Erinnerungen mehr per Mail. / You will no longer receive reminder emails.')
  } catch {
    seite('Das hat nicht geklappt', 'Bitte versuch es später noch einmal.')
  }
})

app.get('/api/push/erinnerungen', async (req, res) => {
  if (!pushAdminErlaubt(req.headers['x-push-schluessel'])) return res.status(403).json({ error: 'Nicht erlaubt.' })
  try {
    res.json(await erinnerungenPruefen({ probe: true }))
  } catch (fehler) {
    res.status(500).json({ error: fehler.message })
  }
})
erinnerungenStarten()
ruecklaeuferStarten()
wochenberichtStarten() // ersetzt die Mail je Anmeldung (24.11.2026)
app.post('/api/push/senden', async (req, res) => {
  if (!pushAdminErlaubt(req.headers['x-push-schluessel'])) return res.status(403).json({ error: 'Nicht erlaubt.' })
  try {
    res.json(await pushSenden(req.body ?? {}))
  } catch (fehler) {
    console.error('[push]', fehler.message)
    res.status(fehler.code || 500).json({ error: fehler.message })
  }
})

sprechAufsicht()
app.post('/api/sprechen/vergessen', sprechRoute(async (nutzer) => { await sprechVergiss(nutzer); return { ok: true } }))

/* ------------------------------------------------------------------ *
 *  Lesekurs: Adresse holen, dann streamen. Lektion 1 geht ohne Konto.
 * ------------------------------------------------------------------ */
app.get('/api/lesekurs/zugang', async (req, res) => {
  try {
    const token = (req.headers.authorization || '').replace('Bearer ', '')
    const nutzer = token ? await nutzerAusToken(token).catch(() => null) : null
    const { status, daten } = await lesekursZugang(nutzer, req.query)
    res.status(status).json(daten)
  } catch (fehler) {
    console.error('[lesekurs]', fehler.message)
    res.status(500).json({ error: fehler.message })
  }
})
app.get('/api/lesekurs/video/:sprache/:nr', lesekursVideo)

// Partner-Link: nur ein Zaehler pro Tag, keine Personendaten.
app.post('/api/partner/klick', async (req, res) => {
  res.json(await zaehleKlick(req.body?.code).catch(() => ({ ok: false })))
})

app.listen(PORT, () => console.log(`Transkript-Server läuft auf http://localhost:${PORT}`))
