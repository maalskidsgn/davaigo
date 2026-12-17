// Ratgeber davaigo.de ab 28.12.2026 – jeden Montag ein Beitrag (Mi: Vokabelliste, Fr: Übung aus ~/Projekte/lernposts).
// Gebaut wird ein Beitrag erst ab seinem Datum `ab` (scripts/baue-ratgeber.mjs); der Server baut Mo/Mi/Fr neu.
// Links nur auf Seiten, die am Erscheinungstag schon online sind – den Rest verlinkt der Generator selbst.

export const RATGEBER_2027 = [
  // ============================================================
  {
    slug: 'russisch-lernen-neujahrsvorsatz',
    ab: '2026-12-28',
    datum: '2026-12-28',
    cluster: 'motivation',
    stichworte: ['Neujahrsvorsatz', 'guten Vorsatz', 'dranbleiben'],
    emoji: '🎆',
    lesezeit: 6,
    seitentitel: 'Russisch lernen als Neujahrsvorsatz: So hält er',
    titel: 'Russisch lernen als Neujahrsvorsatz – so hältst du bis Ostern durch',
    beschreibung:
      'Die meisten Sprachvorsätze sind Mitte Januar vorbei. Mit diesem Plan für die ersten vier Wochen wird aus „Ich lerne Russisch“ eine Gewohnheit.',
    anreisser:
      'Ein Vorsatz scheitert selten am Willen, sondern am Plan. „Dieses Jahr lerne ich Russisch“ ist ein Wunsch. „Jeden Morgen 15 Minuten nach dem ersten Kaffee“ ist ein Plan.',
    abschnitte: [
      {
        h2: 'Warum Sprachvorsätze im Januar sterben',
        inhalt: [
          'Der typische Verlauf: Am 1. Januar eine Stunde mit voller Motivation, am 3. Januar noch einmal, dann kommt der Alltag – und nach zwei ausgelassenen Tagen fühlt sich jeder Neustart wie ein Versagen an. Mitte Januar ist der Vorsatz leise gestorben.',
          'Das Problem ist nicht Russisch. Das Problem ist die Menge: Wer mit einer Stunde täglich startet, baut keine Gewohnheit auf, sondern einen Kraftakt. Kraftakte halten zwei Wochen.',
          {
            kasten: [
              'Lieber 15 Minuten, die du an 25 von 30 Tagen schaffst, als 60 Minuten, die du an fünf Tagen schaffst. Für das Gedächtnis zählt die Wiederholung, nicht die Dauer einer Sitzung.',
            ],
            titel: 'Die Faustregel',
          },
        ],
      },
      {
        h2: 'Der Plan für die ersten vier Wochen',
        inhalt: [
          { h3: 'Woche 1: Das Alphabet' },
          'Bevor du ein einziges Wort lernst, lernst du lesen. Fünf bis sechs neue Buchstaben am Tag, immer mit echten Wörtern: *мама, кот, метро, такси*. Nach einer Woche erkennst du alle 33 – langsam, aber sicher.',
          { h3: 'Woche 2: Die ersten Sätze' },
          '*Привет, меня зовут …, я из Германии.* Begrüßen, vorstellen, verabschieden. Dazu die Personalpronomen *я, ты, он, она* – sie sind das Gerüst für alles, was danach kommt.',
          { h3: 'Woche 3: Zahlen und Alltag' },
          'Zahlen bis 100, Uhrzeit, Preise. Das klingt trocken, ist aber das beste Lesetraining, das es gibt – und du brauchst es beim ersten Einkauf.',
          { h3: 'Woche 4: Das erste Gespräch' },
          'Du stellst dich vor, fragst nach dem Namen, sagst, woher du kommst und was du magst. Laut, nicht nur im Kopf. Am besten mit einem Gegenüber, das antwortet – Mensch oder KI.',
        ],
      },
      {
        h2: 'Fünf Tricks, damit der Vorsatz hält',
        inhalt: [
          {
            nummern: [
              '**Feste Uhrzeit, fester Anker.** „Nach dem ersten Kaffee“ funktioniert besser als „irgendwann heute“.',
              '**Die Zwei-Tage-Regel.** Ein Tag Pause ist erlaubt, zwei Tage hintereinander nicht.',
              '**Nicht nachholen.** Verpasste Tage einfach abhaken. Wer drei Tage an einem Abend nachholen will, hört nach zwei Wochen auf.',
              '**Sichtbarer Fortschritt.** Eine Serie, ein Kalender mit Kreuzen, eine Liste gelernter Wörter – Hauptsache, du siehst, was du geschafft hast.',
              '**Ein konkretes Ziel für Ostern.** Zum Beispiel: eine Speisekarte lesen, dich zwei Minuten auf Russisch vorstellen, ein kurzes Video ohne Untertitel verstehen.',
            ],
          },
        ],
      },
      {
        h2: 'Neujahr ist das perfekte erste Thema',
        inhalt: [
          'In Russland ist der 31. Dezember der wichtigste Abend des Jahres – wichtiger als Weihnachten, das nach orthodoxem Kalender erst am 7. Januar gefeiert wird. Ein schöner Einstieg: Lern die Wörter rund um *Новый год* und schreib die ersten Glückwünsche auf Russisch.',
          'Die Wörter dazu mit Beispielsätzen findest du in der Liste [Neujahr und Weihnachten auf Russisch](/vokabeln/neujahr-und-weihnachten-auf-russisch/). *С Новым годом!*',
        ],
      },
      {
        h2: 'Wie Davaigo dabei hilft',
        inhalt: [
          'Davaigo ist genau für diesen Rhythmus gebaut: kurze Lektionen, die in 10 bis 15 Minuten passen, eine Lernserie, die jeden Tag zählt, und ein Vokabeltrainer, der dir die Wörter zeigt, die du gerade zu vergessen drohst.',
          'Der Kurs beginnt mit dem Alphabet, jedes Wort ist vertont, und mit Katja kannst du das Sprechen üben, bevor du es mit Menschen versuchst. Die ersten beiden Module und der Lesekurs sind kostenlos.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie viel Zeit brauche ich täglich, um Russisch zu lernen?',
        antwort:
          '15 bis 20 Minuten täglich reichen für stetigen Fortschritt. Wichtiger als die Dauer ist, dass du wirklich jeden Tag übst.',
      },
      {
        frage: 'Was soll ich als Erstes lernen?',
        antwort:
          'Das kyrillische Alphabet. Ohne sicheres Lesen bleibt jedes Wort eine Kette von Rätseln. Nach ein bis zwei Wochen ist diese Hürde geschafft.',
      },
      {
        frage: 'Was mache ich, wenn ich ein paar Tage ausgesetzt habe?',
        antwort:
          'Einfach weitermachen, ohne nachzuholen. Eine kurze Wiederholung der letzten Lektion reicht, dann geht es normal weiter.',
      },
    ],
    weiter: ['russisch-lernen-in-3-monaten', 'russisch-lernen-app'],
  },

  // ============================================================
  {
    slug: 'russisch-lernen-fuer-anfaenger',
    ab: '2027-01-04',
    datum: '2027-01-04',
    cluster: 'start',
    stichworte: ['Anfänger', 'ohne Vorkenntnisse', 'von null'],
    emoji: '🌱',
    lesezeit: 8,
    seitentitel: 'Russisch lernen für Anfänger: Der Fahrplan',
    titel: 'Russisch lernen für Anfänger – der Fahrplan für die ersten drei Monate',
    beschreibung:
      'Russisch von null: in welcher Reihenfolge du Alphabet, Aussprache, Wortschatz und Grammatik lernst – und welche Fehler Anfänger Wochen kosten.',
    anreisser:
      'Russisch wirkt am Anfang wie eine Mauer: fremde Schrift, sechs Fälle, Verben in Paaren. Aber eine Mauer hat Steine, und die kann man einzeln nehmen – in der richtigen Reihenfolge.',
    abschnitte: [
      {
        h2: 'Wie schwer ist Russisch wirklich?',
        inhalt: [
          'Für Deutschsprachige ist Russisch mittelschwer. Das Alphabet ist in zwei Wochen gelernt, die Aussprache ist regelmäßiger als die englische, und Deutsch hat mit vier Fällen schon vorbereitet, was im Russischen sechs sind.',
          'Schwer sind vor allem zwei Dinge: der große neue Wortschatz, bei dem man anfangs wenig wiedererkennt, und die Betonung, die man in normalen Texten nicht sieht. Beides lässt sich mit täglichem Hören und Wiederholen lösen.',
          {
            kasten: [
              'Es gibt mehr bekannte Wörter, als man denkt: *ресторан, такси, музей, банк, футбол, кофе, компьютер*. Sie werden sichtbar, sobald du Kyrillisch lesen kannst.',
            ],
            titel: 'Die gute Nachricht',
          },
        ],
      },
      {
        h2: 'Die richtige Reihenfolge',
        inhalt: [
          { h3: '1. Alphabet und Lesen (Woche 1–2)' },
          'Alles beginnt mit der Schrift. Lern die 33 Buchstaben nicht als Liste, sondern in Gruppen: die ehrlichen (*А, К, М, О, Т*), die falschen Freunde (*В, Р, С, Н, У, Х*) und die ganz neuen (*Б, Г, Д, Ж, З, И, Л, П, Ф, Ц, Ч, Ш, Щ, Ы, Э, Ю, Я*).',
          { h3: '2. Aussprache und Hören (ab Woche 1)' },
          'Von Anfang an jedes Wort hören, nicht nur lesen. Russisch klingt anders, als es geschrieben wird – unbetontes *о* wird zu *a*: *молоко* klingt wie „malakó“.',
          { h3: '3. Die ersten 300 Wörter (Woche 2–6)' },
          'Begrüßungen, Familie, Zahlen, Essen, Wochentage, die häufigsten Verben. Immer mit Beispielsatz und Audio, immer mit Wiederholung in Abständen.',
          { h3: '4. Grundgrammatik (ab Woche 3)' },
          'Personalpronomen, Präsens der Verben, das Genus (*мой, моя, моё*), dann der erste Fall: der Präpositiv für „wo?“. Die übrigen Fälle kommen nacheinander, nicht alle auf einmal.',
          { h3: '5. Sprechen (ab Woche 4)' },
          'Laut sprechen, auch wenn es holpert. Wer erst sprechen will, wenn er alles kann, spricht nie.',
        ],
      },
      {
        h2: 'Fünf Fehler, die Anfänger Wochen kosten',
        inhalt: [
          {
            liste: [
              '**Mit Umschrift lernen.** *spasibo* statt *спасибо* spart jetzt zwei Wochen und kostet später Monate, weil du langsam liest.',
              '**Alle Fälle gleichzeitig.** Wer die Fälletabelle auswendig lernt, kann sie trotzdem nicht anwenden. Ein Fall nach dem anderen, mit vielen Beispielen.',
              '**Nur lesen, nicht hören.** Russisch, das du nur gelesen hast, erkennst du nicht, wenn es jemand sagt.',
              '**Wörter ohne Genus lernen.** Lern *мой брат* und *моя сестра*, nicht nur *брат* und *сестра*. Das Genus brauchst du in fast jedem Satz.',
              '**Unregelmäßig lernen.** Drei Stunden am Sonntag bringen weniger als 20 Minuten an sechs Tagen.',
            ],
          },
        ],
      },
      {
        h2: 'Was du nach drei Monaten können kannst',
        inhalt: [
          'Mit täglich 20 bis 30 Minuten liest du nach drei Monaten Kyrillisch flüssig, kennst 600 bis 800 Wörter, stellst dich vor, bestellst im Café, fragst nach dem Weg und verstehst langsam gesprochene Alltagsdialoge. Das ist ein solides A1, auf dem Weg zu A2.',
          'Zum Einstieg in die Grammatik eignet sich die [Übung zu den Personalpronomen](/uebungen/russische-personalpronomen-uebung/), für den Wortschatz die Liste [Russische Zahlen von 1 bis 100](/vokabeln/russische-zahlen-1-bis-100/).',
        ],
      },
      {
        h2: 'Wie Davaigo Anfänger an die Hand nimmt',
        inhalt: [
          'Der Davaigo-Kurs folgt genau dieser Reihenfolge: zuerst ein eigener Lesekurs für das Alphabet, dann 180 Lektionen in zehn Modulen bis zur Schwelle von B2. Jedes Wort und jeder Satz ist von Muttersprachlern vertont, der Vokabeltrainer wiederholt in Abständen, und in der Mediathek wartet echtes Russisch mit antippbaren Untertiteln.',
          'Der Lesekurs und die ersten beiden Module sind kostenlos – genug, um zu sehen, ob dir die Art zu lernen liegt.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Kann man Russisch ohne Vorkenntnisse lernen?',
        antwort:
          'Ja. Ein guter Kurs setzt nichts voraus und beginnt beim Alphabet. Erfahrung mit anderen Fremdsprachen hilft, ist aber nicht nötig.',
      },
      {
        frage: 'Wie lange brauche ich als Anfänger bis A1?',
        antwort:
          'Mit 20 bis 30 Minuten täglich etwa drei Monate. Mit weniger Zeit dauert es länger, aber der Weg ist derselbe.',
      },
      {
        frage: 'Soll ich mit Grammatik oder mit Vokabeln anfangen?',
        antwort:
          'Mit dem Alphabet, dann mit Wörtern und kurzen Sätzen. Grammatik kommt dazu, sobald du die ersten Sätze bauen willst – also ab etwa der dritten Woche.',
      },
    ],
    weiter: ['russisch-lernen-in-3-monaten', 'russisch-kostenlos-lernen'],
  },

  // ============================================================
  {
    slug: 'kyrillisch-lernen',
    ab: '2027-01-11',
    datum: '2027-01-11',
    cluster: 'alphabet',
    stichworte: ['Kyrillisch', 'kyrillische Alphabet', 'kyrillischen Buchstaben'],
    emoji: '🔤',
    lesezeit: 7,
    seitentitel: 'Kyrillisch lernen: In 2 Wochen lesen können',
    titel: 'Kyrillisch lernen – in zwei Wochen russische Wörter lesen',
    beschreibung:
      'Das kyrillische Alphabet in drei Gruppen statt 33 Einzelbuchstaben: welche Buchstaben du schon kennst, welche täuschen und wie du in zwei Wochen liest.',
    anreisser:
      'Das kyrillische Alphabet sieht nach viel aus: 33 Buchstaben, einige davon spiegelverkehrt. Tatsächlich kennst du ein Drittel schon, ein Drittel täuscht dich, und nur ein Drittel ist wirklich neu.',
    abschnitte: [
      {
        h2: 'Die drei Gruppen',
        inhalt: [
          { h3: 'Die ehrlichen Buchstaben' },
          '*А, К, М, О, Т* (und *Е*, das wie „je“ klingt) sehen aus wie lateinische Buchstaben und klingen auch fast so. Damit liest du schon *кот* (Kater), *мама*, *Том*.',
          { h3: 'Die falschen Freunde' },
          'Diese Buchstaben sind die eigentliche Hürde, weil dein Auge sie automatisch lateinisch liest:',
          {
            kopf: ['Buchstabe', 'sieht aus wie', 'klingt wie', 'Beispiel'],
            tabelle: [
              ['*В*', 'B', 'W', '*вино* – Wein'],
              ['*Р*', 'P', 'R (gerollt)', '*рыба* – Fisch'],
              ['*С*', 'C', 'S', '*сок* – Saft'],
              ['*Н*', 'H', 'N', '*нос* – Nase'],
              ['*У*', 'y', 'U', '*суп* – Suppe'],
              ['*Х*', 'X', 'Ch wie in „Bach“', '*хлеб* – Brot'],
            ],
          },
          { h3: 'Die neuen Buchstaben' },
          '*Б, Г, Д, Ж, З, И, Й, Л, П, Ф, Ц, Ч, Ш, Щ, Ы, Э, Ю, Я* und die Zeichen *Ъ, Ь*. Sie sind zwar neu, aber gerade deshalb leicht: Das Auge stolpert über sie und merkt sie sich.',
        ],
      },
      {
        h2: 'So lernst du das Alphabet in zwei Wochen',
        inhalt: [
          {
            nummern: [
              '**Tag 1–2:** die ehrlichen Buchstaben und die ersten Wörter (*мама, кот, там*).',
              '**Tag 3–5:** die falschen Freunde, jeder mit drei Beispielwörtern. Laut lesen!',
              '**Tag 6–10:** die neuen Buchstaben, fünf pro Tag, immer in Wörtern, nie isoliert.',
              '**Tag 11–14:** nur lesen: Schilder, Speisekarten, Markennamen, kurze Sätze. Bekannte Wörter wie *ресторан, такси, музей* geben schnelle Erfolgserlebnisse.',
            ],
          },
          {
            kasten: [
              'Lies jedes neue Wort laut. Wer *ресторан* still als „pectopah“ liest, hat die falschen Freunde noch nicht im Griff. Laut gelesen klingt es sofort nach „Restaurant“.',
            ],
            titel: 'Der wichtigste Trick',
          },
        ],
      },
      {
        h2: 'Lesen ist nicht gleich aussprechen',
        inhalt: [
          'Wenn du die Buchstaben kennst, kannst du jedes Wort entziffern. Wie es klingt, verrät die Schrift aber nur zum Teil: Unbetontes *о* wird zu einem a-Laut (*молоко* klingt wie „malakó“), und am Wortende werden stimmhafte Konsonanten stimmlos (*хлеб* klingt wie „chljep“).',
          'Deshalb gehört zum Lesenlernen von Anfang an das Hören. Jedes Wort, das du liest, solltest du auch gehört haben.',
        ],
      },
      {
        h2: 'Teste dich',
        inhalt: [
          'Kannst du die falschen Freunde schon sicher lesen? In der [Übung Kyrillisch lesen](/uebungen/kyrillisch-lesen-uebung/) wählst du zu zwölf Übersetzungen das passende russische Wort – mit Lösung und Erklärung zu jedem Buchstaben.',
        ],
      },
      {
        h2: 'Kyrillisch lernen mit Davaigo',
        inhalt: [
          'Davaigo hat für das Alphabet einen eigenen, kostenlosen Lesekurs: Buchstabe für Buchstabe, immer mit echten Wörtern und Audio, bis zur ersten kurzen Geschichte. Eine zuschaltbare Lautschrift hilft in den ersten Wochen – und lässt sich abschalten, sobald du sie nicht mehr brauchst.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie lange dauert es, Kyrillisch zu lernen?',
        antwort:
          'Alle 33 Buchstaben erkennen die meisten nach ein bis zwei Wochen. Flüssig lesen dauert vier bis sechs Wochen tägliches Üben.',
      },
      {
        frage: 'Muss ich auch die russische Schreibschrift lernen?',
        antwort:
          'Für den Anfang nicht. Lies zuerst Druckschrift sicher. Die Schreibschrift wird wichtig, wenn du handschriftliche Notizen lesen oder selbst schreiben willst.',
      },
      {
        frage: 'Welche Buchstaben sind am schwierigsten?',
        antwort:
          'Die falschen Freunde *В, Р, С, Н, У, Х*, weil das Auge sie lateinisch liest. Bei den Lauten sind es *Ы* und die Zischlaute *Ш, Щ, Ж*.',
      },
    ],
    weiter: ['russisch-lernen-fuer-anfaenger', 'russisch-lernen-app'],
  },

  // ============================================================
  {
    slug: 'russische-faelle-einfach-erklaert',
    ab: '2027-01-18',
    datum: '2027-01-18',
    cluster: 'grammatik',
    stichworte: ['russischen Fälle', 'sechs Fälle', 'Kasus'],
    emoji: '🧩',
    lesezeit: 9,
    seitentitel: 'Die russischen Fälle einfach erklärt',
    titel: 'Die sechs russischen Fälle einfach erklärt – mit Fragen und Beispielen',
    beschreibung:
      'Nominativ, Genitiv, Dativ, Akkusativ, Instrumental, Präpositiv: wofür jeder russische Fall da ist, mit Fragewort, Beispiel und der besten Lernreihenfolge.',
    anreisser:
      'Sechs Fälle klingen nach Grammatik-Albtraum. Aber du kennst aus dem Deutschen schon vier davon – und jeder Fall hat eine klare Aufgabe, die man an einer Frage erkennt.',
    abschnitte: [
      {
        h2: 'Was ein Fall überhaupt ist',
        inhalt: [
          'Im Deutschen ändert sich vor allem der Artikel: *der Bruder, des Bruders, dem Bruder, den Bruder*. Russisch hat keine Artikel – deshalb ändert sich das Wort selbst: *брат, брата, брату, брата, братом, о брате*.',
          'Klingt nach mehr Arbeit, ist aber logisch: Die Endung zeigt die Rolle im Satz. Deshalb ist die Wortstellung im Russischen auch so frei.',
        ],
      },
      {
        h2: 'Die sechs Fälle im Überblick',
        inhalt: [
          {
            kopf: ['Fall', 'Frage', 'wofür', 'Beispiel'],
            tabelle: [
              ['Nominativ', 'wer? was?', 'Subjekt', '*Это **книга**.*'],
              ['Genitiv', 'wessen? wovon?', 'Besitz, „kein“, Menge', '*У меня нет **книги**.*'],
              ['Dativ', 'wem?', 'Empfänger, Alter, Gefallen', '*Я дам **маме** книгу.*'],
              ['Akkusativ', 'wen? was? wohin?', 'direktes Objekt, Richtung', '*Я читаю **книгу**.*'],
              ['Instrumental', 'womit? mit wem? als was?', 'Mittel, Begleitung, Beruf', '*Я пишу **ручкой**.*'],
              ['Präpositiv', 'wo? worüber?', 'Ort, Thema', '*Я думаю о **книге**.*'],
            ],
          },
        ],
      },
      {
        h2: 'Jeder Fall in einem Satz',
        inhalt: [
          { h3: 'Nominativ – die Grundform' },
          'So steht das Wort im Wörterbuch. Wer handelt, steht im Nominativ: *Мама работает.*',
          { h3: 'Präpositiv – wo und worüber' },
          'Der einfachste Fall und der beste Einstieg: nach *в*, *на* und *о*, Endung fast immer *-е*. *в Москве, на работе, о брате*.',
          { h3: 'Akkusativ – was du tust' },
          'Das direkte Objekt: *Я люблю маму.* Gute Nachricht: Männliche Sachen und alle sächlichen Wörter ändern sich gar nicht (*Я вижу дом*). Bei weiblichen Wörtern wird *-а* zu *-у*.',
          { h3: 'Genitiv – der Vielseitige' },
          'Besitz (*машина брата* – das Auto des Bruders), Verneinung (*нет времени* – keine Zeit), Mengen (*много людей* – viele Leute) und nach Zahlen ab fünf. Der häufigste Fall nach dem Nominativ.',
          { h3: 'Dativ – für wen' },
          'Wem du etwas gibst, und überraschend oft „mir“: *Мне 30 лет* (ich bin 30), *Мне нравится* (mir gefällt), *Мне холодно* (mir ist kalt).',
          { h3: 'Instrumental – womit und als was' },
          'Das Werkzeug (*ручкой* – mit dem Stift), die Begleitung (*с другом* – mit einem Freund) und der Beruf: *Я работаю врачом* – ich arbeite als Arzt.',
        ],
      },
      {
        h2: 'In welcher Reihenfolge lernen?',
        inhalt: [
          {
            nummern: [
              '**Präpositiv** – weil er einfach ist und sofort nützt: „Ich wohne in …“, „Ich bin bei der Arbeit“.',
              '**Akkusativ** – weil du ihn in jedem zweiten Satz brauchst.',
              '**Genitiv** – zuerst mit *у меня нет* und Mengen, Besitz danach.',
              '**Dativ** – mit den festen Ausdrücken *мне нравится, мне холодно, мне 30 лет*.',
              '**Instrumental** – mit *с* (mit) und Berufen.',
            ],
          },
          {
            kasten: [
              'Lern keine leeren Tabellen, sondern ganze Sätze. *Я живу в Москве* bleibt hängen, „Präpositiv feminin Singular -е“ nicht.',
            ],
            titel: 'Der wichtigste Tipp',
          },
        ],
      },
      {
        h2: 'Zum Üben',
        inhalt: [
          'Bevor es mit den Fällen losgeht, sollte das Genus sitzen – denn die Endungen hängen davon ab. Dafür gibt es die Übung [мой, моя oder моё?](/uebungen/moj-moja-mojo-uebung/). Der erste „Fall-Satz“, den die meisten lernen, ist *у меня есть* – dazu die [Übung zu у меня есть](/uebungen/u-menja-jest-uebung/).',
        ],
      },
      {
        h2: 'Die Fälle in Davaigo',
        inhalt: [
          'Im Davaigo-Kurs kommen die Fälle einzeln und in genau dieser Reihenfolge – jeder mit kurzen Erklärungen, vielen vertonten Beispielsätzen und Übungen, die nicht abfragen, sondern anwenden lassen. Die Tabellen brauchst du am Ende nur noch zum Nachschlagen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie viele Fälle hat Russisch?',
        antwort:
          'Sechs: Nominativ, Genitiv, Dativ, Akkusativ, Instrumental und Präpositiv. Vier davon gibt es auch im Deutschen.',
      },
      {
        frage: 'Welcher russische Fall ist am schwersten?',
        antwort:
          'Für die meisten der Genitiv, weil er so viele Aufgaben hat und im Plural viele Endungen. Am leichtesten ist der Präpositiv.',
      },
      {
        frage: 'Muss ich alle Endungen auswendig lernen?',
        antwort:
          'Nicht als Tabelle. Wer genug Beispielsätze gehört und gelesen hat, erkennt die Endungen wie im Deutschen am Klang. Tabellen sind zum Nachschlagen da.',
      },
    ],
    weiter: ['russisch-lernen-fuer-anfaenger', 'russische-vokabeln-lernen'],
  },

  // ============================================================
  {
    slug: 'russische-aussprache-betonung',
    ab: '2027-01-25',
    datum: '2027-01-25',
    cluster: 'sprechen',
    stichworte: ['Aussprache', 'Betonung', 'russische Aussprache'],
    emoji: '🗣️',
    lesezeit: 7,
    seitentitel: 'Russische Aussprache und Betonung: Die 6 Regeln',
    titel: 'Russische Aussprache und Betonung – sechs Regeln, die sofort helfen',
    beschreibung:
      'Warum молоко wie „malakó“ klingt: die sechs wichtigsten Regeln der russischen Aussprache, von Betonung über das harte Ы bis zu stummen Buchstaben.',
    anreisser:
      'Russisch wird fast so gelesen, wie es geschrieben wird – mit einer großen Ausnahme: der Betonung. Sie bestimmt, wie ein Wort klingt, und sie steht nicht im Text.',
    abschnitte: [
      {
        h2: 'Regel 1: Die Betonung ist beweglich',
        inhalt: [
          'Im Russischen kann jede Silbe betont sein, und die Betonung wechselt manchmal sogar innerhalb eines Wortes: *рука́* (Hand), aber *ру́ки* (Hände). In normalen Texten ist sie nicht markiert – nur in Lehrbüchern und Wörterbüchern mit einem Akzent.',
          'Deshalb gilt: Lern jedes Wort mit seinem Klang. Wer es nur gelesen hat, betont es mit fünfzig Prozent Wahrscheinlichkeit falsch.',
        ],
      },
      {
        h2: 'Regel 2: Unbetontes О klingt wie A',
        inhalt: [
          'Das ist die wichtigste Regel überhaupt (Fachwort: *Akanje*). Nur das betonte *о* klingt wie o, jedes unbetonte wird zu einem kurzen a-Laut:',
          {
            liste: [
              '*молоко́* (Milch) – „malakó“',
              '*хорошо́* (gut) – „charaschó“',
              '*спаси́бо* (danke) – „spaßíba“',
              '*Москва́* – „Maskwá“',
            ],
          },
        ],
      },
      {
        h2: 'Regel 3: Unbetontes Е und Я werden zu I',
        inhalt: [
          'Auch *е* und *я* werden schwächer, wenn sie unbetont vor der betonten Silbe stehen: *сестра́* (Schwester) klingt eher wie „ßistrá“, *язы́к* (Sprache) wie „jisýk“.',
        ],
      },
      {
        h2: 'Regel 4: Am Wortende wird es stimmlos',
        inhalt: [
          'Wie im Deutschen („Hund“ klingt wie „Hunt“) werden stimmhafte Konsonanten am Wortende stimmlos: *хлеб* (Brot) klingt wie „chljep“, *город* (Stadt) wie „górat“, *муж* (Ehemann) wie „musch“.',
        ],
      },
      {
        h2: 'Regel 5: Ы ist ein eigener Laut',
        inhalt: [
          '*Ы* gibt es im Deutschen nicht. So findest du ihn: Sag „i“ und zieh die Zunge dabei ein Stück nach hinten, ohne die Lippen zu bewegen. Der Unterschied ist wichtig: *был* (war) und *бил* (schlug) sind zwei verschiedene Wörter.',
        ],
      },
      {
        h2: 'Regel 6: Weich und hart',
        inhalt: [
          'Fast jeder russische Konsonant kommt in zwei Versionen vor: hart und weich. Weich wird er vor *е, ё, и, ю, я* und vor dem Weichheitszeichen *ь*. Dabei hebt sich die Zunge, als wolltest du gleich ein „j“ sagen: *мат* (Matt) gegen *мать* (Mutter).',
          {
            kasten: [
              'Perfekt muss es nicht sein. Russen verstehen dich auch mit Akzent – solange die Betonung stimmt. Wenn du dich auf eine Regel konzentrierst, dann auf die Betonung.',
            ],
            titel: 'Was wirklich zählt',
          },
        ],
      },
      {
        h2: 'So übst du die Aussprache',
        inhalt: [
          {
            nummern: [
              '**Hören vor Sprechen.** Jedes neue Wort zuerst hören, dann nachsprechen.',
              '**Shadowing.** Kurze Sätze gleichzeitig mit der Aufnahme mitsprechen – Tempo und Melodie inklusive.',
              '**Dich selbst aufnehmen.** Klingt unangenehm, hilft enorm: Du hörst, was du beim Sprechen überhörst.',
              '**Mit festen Sätzen anfangen.** Begrüßungen wie *Здравствуйте* oder *Очень приятно* sagst du so oft, dass sie sitzen müssen.',
            ],
          },
          'Die passenden Sätze zum Üben stehen in der Liste [Hallo auf Russisch](/vokabeln/begruessung-auf-russisch/).',
        ],
      },
      {
        h2: 'Aussprache üben mit Davaigo',
        inhalt: [
          'In Davaigo ist jedes Wort und jeder Satz von Muttersprachlern vertont – über 4.000 Aufnahmen. Im Trainer hörst du jedes Wort, bevor du es schreibst, und mit Katja sprichst du ganze Sätze laut. Die zuschaltbare Lautschrift zeigt dir am Anfang, wie ein Wort klingt.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Woher weiß ich, wo ein russisches Wort betont wird?',
        antwort:
          'Aus dem Wörterbuch, aus Lehrbüchern mit Betonungszeichen oder – am besten – durch Hören. Eine einfache Regel gibt es leider nicht.',
      },
      {
        frage: 'Warum klingt „спасибо“ wie „spaßiba“?',
        antwort:
          'Weil das letzte *о* unbetont ist und deshalb wie ein kurzes a klingt. Betont ist die zweite Silbe: *спаси́бо*.',
      },
      {
        frage: 'Ist die russische Aussprache schwer?',
        antwort:
          'Für Deutschsprachige mittel. Die meisten Laute gibt es auch im Deutschen. Schwierig sind *ы*, das gerollte *р* und die weichen Konsonanten – und vor allem die Betonung.',
      },
    ],
    weiter: ['russisch-sprechen-ueben-ki', 'russisch-lernen-mit-videos'],
  },
]
