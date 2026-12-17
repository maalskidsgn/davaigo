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
  // ============================================================ Februar
  {
    slug: 'russischer-grundwortschatz',
    ab: '2027-02-01',
    datum: '2027-02-01',
    cluster: 'vokabeln',
    stichworte: ['Grundwortschatz', 'häufigsten Wörter', 'wichtigsten Wörter'],
    emoji: '📚',
    lesezeit: 8,
    seitentitel: 'Russischer Grundwortschatz: Die ersten 100 Wörter',
    titel: 'Russischer Grundwortschatz – die 100 Wörter, die du zuerst brauchst',
    beschreibung:
      'Welche russischen Wörter lohnen sich zuerst? Der Grundwortschatz nach Themen sortiert, mit den häufigsten Verben, kleinen Wörtern und einem Plan zum Lernen.',
    anreisser:
      'Russisch hat rund 150.000 Wörter. Für die ersten Gespräche brauchst du davon ein paar Hundert – und die ersten 100 tragen schon erstaunlich weit.',
    abschnitte: [
      {
        h2: 'Warum die ersten 100 Wörter so viel bringen',
        inhalt: [
          'Sprache ist ungleich verteilt: Eine kleine Gruppe von Wörtern taucht ständig auf, der Rest selten. Die 100 häufigsten russischen Wörter machen ungefähr die Hälfte eines normalen Textes aus – vor allem kleine Wörter wie *и* (und), *в* (in), *не* (nicht), *на* (auf), *я* (ich), *что* (was, dass).',
          'Das heißt nicht, dass du mit 100 Wörtern die Hälfte verstehst. Aber es heißt: Diese Wörter siehst und hörst du so oft, dass sich jede Minute lohnt, die du in sie steckst.',
          {
            kasten: [
              'Lern Wörter nie allein, sondern in einem kurzen Satz: nicht nur *хотеть* (wollen), sondern *Я хочу кофе* (Ich möchte einen Kaffee). Der Satz gibt dem Wort Halt – und du lernst die Grammatik nebenbei mit.',
            ],
            titel: 'Der wichtigste Tipp',
          },
        ],
      },
      {
        h2: 'Die kleinen Wörter, die überall stehen',
        inhalt: [
          {
            kopf: ['Russisch', 'Deutsch', 'Beispiel'],
            tabelle: [
              ['*и*', 'und', '*мама и папа*'],
              ['*а*', 'und, aber (Gegensatz)', '*Я дома, а ты?*'],
              ['*но*', 'aber', '*Дорого, но вкусно.*'],
              ['*не*', 'nicht', '*Я не знаю.*'],
              ['*в / на*', 'in / auf', '*в Москве, на работе*'],
              ['*что*', 'was; dass', '*Что это?*'],
              ['*это*', 'das (ist)', '*Это мой брат.*'],
              ['*тоже*', 'auch', '*Я тоже.*'],
              ['*очень*', 'sehr', '*Очень приятно!*'],
              ['*уже / ещё*', 'schon / noch', '*Уже поздно.*'],
            ],
          },
        ],
      },
      {
        h2: 'Die 15 Verben, mit denen du fast alles sagst',
        inhalt: [
          'Mit diesen Verben baust du die meisten Alltagssätze. Lern sie in der ich- und du-Form, dann kannst du sofort fragen und antworten:',
          {
            liste: [
              '*быть* (sein) – im Präsens fällt es meist weg: *Я дома.* – Ich bin zu Hause.',
              '*иметь* braucht man selten – „haben“ heißt *у меня есть*.',
              '*хотеть* (wollen) – *я хочу, ты хочешь*',
              '*мочь* (können) – *я могу, ты можешь*',
              '*знать* (wissen, kennen) – *я знаю, ты знаешь*',
              '*говорить* (sprechen, sagen) – *я говорю, ты говоришь*',
              '*понимать* (verstehen) – *я понимаю, ты понимаешь*',
              '*делать* (machen) – *я делаю, ты делаешь*',
              '*идти / ехать* (gehen / fahren) – *я иду, я еду*',
              '*жить* (wohnen, leben) – *я живу, ты живёшь*',
              '*любить* (lieben, mögen) – *я люблю, ты любишь*',
              '*работать* (arbeiten), *читать* (lesen), *смотреть* (schauen), *есть* (essen), *пить* (trinken)',
            ],
          },
          'Wie die Endungen funktionieren, zeigen die Übungen zur [Verbkonjugation](/uebungen/russische-verben-konjugation-uebung/) und zur zweiten Konjugation auf *-ить*.',
        ],
      },
      {
        h2: 'Die Themen für die ersten Wochen',
        inhalt: [
          'Nach den kleinen Wörtern und Verben kommen die Themen, die in jedem ersten Gespräch auftauchen. Zu jedem gibt es eine Vokabelliste mit Beispielsätzen:',
          {
            liste: [
              '**Begrüßen und Vorstellen:** [Begrüßung auf Russisch](/vokabeln/begruessung-auf-russisch/)',
              '**Zahlen und Preise:** [Russische Zahlen von 1 bis 100](/vokabeln/russische-zahlen-1-bis-100/)',
              '**Familie:** [Familie auf Russisch](/vokabeln/familie-auf-russisch/)',
              '**Essen und Trinken:** [Im Restaurant auf Russisch](/vokabeln/im-restaurant-auf-russisch/)',
              '**Zeit:** [Wochentage und Monate](/vokabeln/wochentage-und-monate-auf-russisch/)',
              '**Beschreiben:** [Farben auf Russisch](/vokabeln/farben-auf-russisch/)',
            ],
          },
        ],
      },
      {
        h2: 'So lernst du die ersten 100 Wörter in einem Monat',
        inhalt: [
          {
            nummern: [
              '**Fünf neue Wörter am Tag, nicht mehr.** Nach 20 Tagen sind es 100 – und sie sitzen.',
              '**Immer mit Ton.** Russisch wird nicht so gesprochen, wie es geschrieben wird. Wer Wörter nur liest, lernt sie falsch.',
              '**Wiederholen in Abständen.** Am nächsten Tag, nach drei Tagen, nach einer Woche. Ein Vokabeltrainer mit Wiederholungsplan nimmt dir das Zählen ab.',
              '**Laut sagen.** Ein Wort, das du einmal laut gesagt hast, findest du im Gespräch schneller wieder.',
            ],
          },
        ],
      },
      {
        h2: 'Der Grundwortschatz in Davaigo',
        inhalt: [
          'Davaigo baut den Wortschatz in genau dieser Reihenfolge auf: Die ersten Module drehen sich um Begrüßen, Zahlen, Familie und Essen, jedes Wort ist von Muttersprachlern vertont, und der Vokabeltrainer wiederholt Wörter, bevor du sie vergisst. Die ersten beiden Module und der Lesekurs sind kostenlos.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie viele Wörter brauche ich für ein einfaches Gespräch auf Russisch?',
        antwort:
          'Für einfache Alltagsgespräche reichen etwa 500 bis 800 Wörter. Die ersten 100 decken schon Begrüßung, Vorstellen, Zahlen und einfache Fragen ab.',
      },
      {
        frage: 'Was sind die häufigsten russischen Wörter?',
        antwort:
          'Kleine Funktionswörter: *и* (und), *в* (in), *не* (nicht), *на* (auf), *я* (ich), *что* (was, dass), *он* (er), *с* (mit), *это* (das), *а* (und, aber).',
      },
      {
        frage: 'Soll ich Vokabeln mit Karteikarten lernen?',
        antwort:
          'Ja, aber mit Satz und Ton statt Einzelwort. Und mit Wiederholung in wachsenden Abständen – digital geht das am einfachsten.',
      },
    ],
    weiter: ['russische-vokabeln-lernen', 'russisch-lernen-fuer-anfaenger'],
  },

  // ============================================================
  {
    slug: 'russisch-lernen-fuer-partner',
    ab: '2027-02-08',
    datum: '2027-02-08',
    cluster: 'motivation',
    stichworte: ['Partner', 'Partnerin', 'Schwiegereltern', 'russischsprachige Familie'],
    emoji: '💞',
    lesezeit: 7,
    seitentitel: 'Russisch lernen für den Partner: So klappt es',
    titel: 'Russisch lernen für den Partner und die Familie – so klappt es',
    beschreibung:
      'Dein Partner spricht Russisch, die Schwiegereltern nur Russisch? Womit du anfängst, welche Sätze am Familientisch zählen und wie ihr zu Hause zusammen übt, ohne zu streiten.',
    anreisser:
      'Viele lernen Russisch nicht für den Job oder die Reise, sondern aus Liebe: weil der Partner Russisch spricht, weil die Schwiegermutter kein Deutsch kann, weil die Kinder zweisprachig aufwachsen sollen. Das ist die beste Motivation, die es gibt – und sie braucht einen eigenen Plan.',
    abschnitte: [
      {
        h2: 'Warum es mit dem Partner oft nicht klappt',
        inhalt: [
          'Klingt ideal: ein Muttersprachler zu Hause, jeden Tag. In der Praxis wechseln die meisten Paare nach drei Sätzen ins Deutsche. Der Partner ist kein Lehrer, erklärt Grammatik intuitiv („sagt man halt so“) und korrigiert entweder gar nicht oder zu viel.',
          'Dazu kommt Druck: Vor dem Menschen, den man liebt, will man nicht stammeln. Und vor den Schwiegereltern erst recht nicht.',
          {
            kasten: [
              'Lern die Grundlagen allein – Alphabet, Aussprache, Grammatik, Wortschatz. Mit dem Partner übst du dann nur das, wofür ein Mensch unersetzlich ist: echte Gespräche, Familiensprache, Insider.',
            ],
            titel: 'Die Arbeitsteilung, die funktioniert',
          },
        ],
      },
      {
        h2: 'Die Sätze, die am Familientisch zählen',
        inhalt: [
          'Für den ersten Besuch brauchst du keine Grammatik, sondern ein Dutzend Sätze, die sitzen:',
          {
            liste: [
              '*Здравствуйте! Очень приятно.* – Guten Tag! Sehr angenehm.',
              '*Меня зовут …* – Ich heiße …',
              '*Я учу русский язык.* – Ich lerne Russisch.',
              '*Очень вкусно!* – Sehr lecker! (Der wichtigste Satz am russischen Tisch.)',
              '*Спасибо, я уже наелся / наелась.* – Danke, ich bin schon satt. (Wird trotzdem nicht akzeptiert.)',
              '*За вас!* – Auf euch! – beim Anstoßen. Wer einen kleinen Trinkspruch vorbereitet, gewinnt die Herzen.',
              '*Говорите, пожалуйста, медленнее.* – Sprechen Sie bitte langsamer.',
              '*Я не понял / не поняла.* – Ich habe nicht verstanden.',
            ],
          },
          'Die Wörter für die Verwandtschaft – von *тёща* (Schwiegermutter des Mannes) bis *свекровь* (Schwiegermutter der Frau) – stehen in der Liste [Familie auf Russisch](/vokabeln/familie-auf-russisch/).',
        ],
      },
      {
        h2: 'So übt ihr zu Hause, ohne zu streiten',
        inhalt: [
          {
            nummern: [
              '**Feste Russisch-Zeiten.** Zum Beispiel: Frühstück am Wochenende nur auf Russisch. Klare Regeln statt ständiger Verhandlung.',
              '**Korrigieren nur auf Wunsch.** Vereinbart, wann korrigiert wird – etwa nur am Ende des Gesprächs, nur drei Fehler.',
              '**Gemeinsame Rituale.** Ein russischer Film am Sonntag, ein Lied, ein Rezept der Schwiegermutter auf Russisch gelesen.',
              '**Der Partner spricht langsam, nicht einfach.** Normale Sätze, nur langsamer – keine Babysprache.',
              '**Kleine Siege feiern.** Das erste Telefonat mit der Schwiegermutter, ohne dass der Partner übersetzt, ist ein Meilenstein.',
            ],
          },
        ],
      },
      {
        h2: 'Wenn Kinder zweisprachig aufwachsen',
        inhalt: [
          'Wenn ein Elternteil mit den Kindern Russisch spricht, lohnt es sich doppelt mitzulernen: Du verstehst, was am Tisch gesagt wird, und die Kinder erleben Russisch als Familiensprache, nicht als Geheimsprache. Oft lernen Eltern und Kinder dann sogar gemeinsam die ersten Buchstaben.',
        ],
      },
      {
        h2: 'Russisch lernen mit Davaigo – auch für Paare',
        inhalt: [
          'Davaigo nimmt dir den Teil ab, für den der Partner nicht gemacht ist: Alphabet, Aussprache, Grammatik und Wortschatz in kurzen Lektionen, jedes Wort vertont. Mit Katja übst du Gespräche ohne Publikum – und bringst dann an den Familientisch, was schon sitzt.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Kann ich Russisch nur mit meinem Partner lernen?',
        antwort:
          'Für die Grundlagen eher nicht: Muttersprachler können Grammatik meist nicht erklären, und viele Paare wechseln schnell ins Deutsche. Als Ergänzung zu strukturiertem Lernen ist der Partner aber unbezahlbar.',
      },
      {
        frage: 'Wie lange dauert es, bis ich mit den Schwiegereltern sprechen kann?',
        antwort:
          'Für einfachen Smalltalk am Tisch reichen bei täglichem Lernen oft drei bis sechs Monate. Längere Gespräche brauchen ein bis zwei Jahre.',
      },
      {
        frage: 'Was sage ich, wenn ich nichts verstehe?',
        antwort:
          '*Извините, я не понял / не поняла. Повторите, пожалуйста.* – Entschuldigung, ich habe nicht verstanden. Wiederholen Sie bitte. Das wird immer freundlich aufgenommen.',
      },
    ],
    weiter: ['russisch-lernen-fuer-anfaenger', 'russisch-sprechen-ueben-ki'],
  },

  // ============================================================
  {
    slug: 'russischer-verbaspekt',
    ab: '2027-02-15',
    datum: '2027-02-15',
    cluster: 'grammatik',
    stichworte: ['Verbaspekt', 'Aspekt', 'vollendet', 'unvollendet'],
    emoji: '🔁',
    lesezeit: 9,
    seitentitel: 'Russischer Verbaspekt einfach erklärt',
    titel: 'Der russische Verbaspekt einfach erklärt – делать oder сделать?',
    beschreibung:
      'Warum fast jedes russische Verb zwei Formen hat: vollendeter und unvollendeter Aspekt verständlich erklärt, mit Signalwörtern, Beispielen und den häufigsten Paaren.',
    anreisser:
      'Fast jedes russische Verb gibt es doppelt: *делать* und *сделать*, *читать* und *прочитать*. Beide heißen „machen“ oder „lesen“. Der Unterschied heißt Aspekt – und er ist logischer, als sein Ruf vermuten lässt.',
    abschnitte: [
      {
        h2: 'Die Grundidee: Prozess oder Ergebnis',
        inhalt: [
          'Der **unvollendete Aspekt** (*делать*) schaut auf die Handlung selbst: dass sie stattfindet, wie lange, wie oft. Der **vollendete Aspekt** (*сделать*) schaut auf das Ergebnis: Es ist erledigt, einmal, abgeschlossen.',
          {
            kopf: ['unvollendet', 'vollendet'],
            tabelle: [
              ['*Я читал книгу.* – Ich habe (eine Weile) im Buch gelesen.', '*Я прочитал книгу.* – Ich habe das Buch (zu Ende) gelesen.'],
              ['*Я каждый день пишу письма.* – Ich schreibe jeden Tag Briefe.', '*Я напишу письмо.* – Ich werde den Brief schreiben (und fertig sein).'],
              ['*Что ты делал вчера?* – Was hast du gestern gemacht?', '*Ты сделал домашнее задание?* – Hast du die Hausaufgaben erledigt?'],
            ],
          },
          {
            kasten: [
              'Frag dich: Geht es um die Tätigkeit oder um das Ergebnis? Tätigkeit, Dauer, Wiederholung → unvollendet. Ein einmaliges, abgeschlossenes Ergebnis → vollendet.',
            ],
            titel: 'Die Faustregel',
          },
        ],
      },
      {
        h2: 'Signalwörter, die den Aspekt verraten',
        inhalt: [
          {
            kopf: ['unvollendet', 'vollendet'],
            tabelle: [
              ['*всегда, часто, обычно, каждый день* (immer, oft, normalerweise, jeden Tag)', '*вдруг* (plötzlich), *уже* (schon – im Sinn von „erledigt“)'],
              ['*долго, весь день, два часа* (lange, den ganzen Tag, zwei Stunden)', '*наконец* (endlich), *сразу* (sofort)'],
              ['*иногда, никогда* (manchmal, nie)', '*за час* (innerhalb einer Stunde)'],
            ],
          },
          'Ein Beispiel für „Dauer gegen Ergebnis“: *Я писал письмо два часа* (Ich habe zwei Stunden am Brief geschrieben) – aber *Я написал письмо за два часа* (Ich habe den Brief in zwei Stunden fertig geschrieben).',
        ],
      },
      {
        h2: 'Wie die Paare gebildet werden',
        inhalt: [
          { h3: 'Mit Vorsilbe (am häufigsten)' },
          '*делать → сделать* (machen), *читать → прочитать* (lesen), *писать → написать* (schreiben), *пить → выпить* (trinken), *есть → съесть* (essen), *смотреть → посмотреть* (schauen).',
          { h3: 'Mit anderer Endung' },
          '*решать → решить* (lösen), *покупать → купить* (kaufen), *отвечать → ответить* (antworten), *начинать → начать* (beginnen).',
          { h3: 'Ganz unterschiedlich' },
          '*говорить → сказать* (sagen), *брать → взять* (nehmen), *класть → положить* (legen). Diese Paare lernt man einzeln.',
          'Deshalb gilt: Lern jedes Verb gleich als Paar. Gute Wörterbücher und Kurse geben beide Formen an.',
        ],
      },
      {
        h2: 'Was es im Präsens und in der Zukunft bedeutet',
        inhalt: [
          'Vollendete Verben haben **kein Präsens**. Ihre Präsensform bedeutet Zukunft: *я сделаю* = ich werde (es) machen. Für die unvollendete Zukunft braucht man *буду* + Infinitiv: *я буду делать* = ich werde (dabei sein zu) machen.',
          {
            liste: [
              '*Завтра я буду читать.* – Morgen werde ich lesen (Tätigkeit).',
              '*Завтра я прочитаю эту книгу.* – Morgen lese ich dieses Buch durch (Ergebnis).',
            ],
          },
        ],
      },
      {
        h2: 'Keine Panik bei Fehlern',
        inhalt: [
          'Der Aspekt ist eine der Sachen, die Lernende am längsten begleiten. Die gute Nachricht: Ein falscher Aspekt macht einen Satz fast nie unverständlich. Wer *я читал книгу* statt *я прочитал книгу* sagt, wird verstanden – es klingt nur ein wenig anders.',
          'Für den Anfang reicht: in der Vergangenheit „was habe ich gemacht?“ unvollendet, „was habe ich erledigt?“ vollendet. Das Gefühl für den Rest kommt mit dem Hören.',
          'Die Grundlagen der Konjugation dafür übst du in der [Übung zur Verbkonjugation](/uebungen/russische-verben-konjugation-uebung/). Wenn dir die Fälle noch Kopfzerbrechen machen, hilft [Russische Fälle einfach erklärt](/ratgeber/russische-faelle-einfach-erklaert/).',
        ],
      },
      {
        h2: 'Der Aspekt in Davaigo',
        inhalt: [
          'In Davaigo kommt der Aspekt nicht als Theorieblock, sondern Schritt für Schritt: Zuerst lernst du Verben in einer Form, dann die wichtigsten Paare im Zusammenhang von Geschichten und Dialogen. Jeder Satz ist vertont – so entsteht das Gefühl für den Unterschied durchs Hören.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Was ist der Unterschied zwischen vollendetem und unvollendetem Aspekt?',
        antwort:
          'Der unvollendete Aspekt beschreibt die Handlung als Vorgang (Dauer, Wiederholung, Tätigkeit). Der vollendete beschreibt ein einmaliges, abgeschlossenes Ergebnis.',
      },
      {
        frage: 'Woran erkenne ich, welcher Aspekt ein Verb ist?',
        antwort:
          'Oft an einer Vorsilbe (*с-, про-, на-, по-*), die den vollendeten Aspekt anzeigt. Sicher ist nur das Wörterbuch – deshalb Verben immer als Paar lernen.',
      },
      {
        frage: 'Gibt es vollendete Verben im Präsens?',
        antwort:
          'Nein. Die „Präsens“-Form eines vollendeten Verbs bedeutet Zukunft: *я сделаю* – ich werde es machen.',
      },
    ],
    weiter: ['russische-faelle-einfach-erklaert', 'russisch-lernen-fuer-anfaenger'],
  },

  // ============================================================
  {
    slug: 'russisch-hoerverstehen-verbessern',
    ab: '2027-02-22',
    datum: '2027-02-22',
    cluster: 'hoeren',
    stichworte: ['Hörverstehen', 'Russisch verstehen', 'zu schnell'],
    emoji: '🎧',
    lesezeit: 7,
    seitentitel: 'Russisch Hörverstehen verbessern: 7 Methoden',
    titel: 'Russisch verstehen: So verbesserst du dein Hörverstehen',
    beschreibung:
      'Russen sprechen zu schnell? Warum gesprochenes Russisch so anders klingt als geschrieben – und sieben Methoden, mit denen du Schritt für Schritt mehr verstehst.',
    anreisser:
      'Du kannst lesen, kennst Hunderte Wörter – und verstehst im echten Gespräch trotzdem kaum etwas. Das ist normal. Hörverstehen ist eine eigene Fähigkeit, und sie lässt sich gezielt trainieren.',
    abschnitte: [
      {
        h2: 'Warum gesprochenes Russisch so schwer zu verstehen ist',
        inhalt: [
          {
            liste: [
              '**Betonung und Reduktion:** Unbetonte Vokale werden verschluckt. *Хорошо* klingt wie „charaschó“, *молоко* wie „malakó“.',
              '**Wortgrenzen verschwimmen:** *Что ты делаешь?* klingt im Alltag wie „schtydélisch“.',
              '**Endungen tragen Bedeutung:** Die Fallendung entscheidet, wer was tut – und genau sie ist unbetont und leise.',
              '**Umgangssprache:** *Щас* statt *сейчас* (jetzt), *чё* statt *что* (was), *здрасте* statt *здравствуйте*.',
            ],
          },
          {
            kasten: [
              'Das Gefühl „die sprechen zu schnell“ heißt meist: Das Ohr kennt die Wörter noch nicht in ihrer gesprochenen Form. Mit jedem Wort, das du gehört statt nur gelesen hast, wird das Russisch langsamer.',
            ],
            titel: 'Gut zu wissen',
          },
        ],
      },
      {
        h2: 'Sieben Methoden, die wirklich helfen',
        inhalt: [
          {
            nummern: [
              '**Jedes neue Wort mit Ton lernen.** Ein Wort, das du nur gelesen hast, erkennst du beim Hören nicht wieder.',
              '**Kurze Stücke, oft wiederholt.** Eine Minute Audio zehnmal hören bringt mehr als zehn Minuten einmal.',
              '**Erst ohne, dann mit, dann wieder ohne Untertitel.** So weißt du, was du verpasst hast – und hörst es beim dritten Mal.',
              '**Mitsprechen (Shadowing).** Sprich zeitgleich nach, was du hörst. Das schult Ohr und Mund zusammen.',
              '**Langsam anfangen.** Lerninhalte, Kinderserien, langsames Russisch – und erst dann Serien und Podcasts in normalem Tempo.',
              '**Vorhersagen.** Überleg vor dem Hören, welche Wörter vorkommen könnten. Im Restaurant: *меню, счёт, пожалуйста*.',
              '**Täglich ein bisschen.** 15 Minuten Hören jeden Tag schlagen zwei Stunden am Sonntag.',
            ],
          },
        ],
      },
      {
        h2: 'Was du auf welchem Niveau hören kannst',
        inhalt: [
          {
            kopf: ['Niveau', 'geeignet', 'Ziel'],
            tabelle: [
              ['Anfänger (A1)', 'vertonte Lektionen, Dialoge mit langsamem Tempo', 'einzelne Wörter und Sätze erkennen'],
              ['Grundstufe (A2)', 'Lernvideos mit Untertiteln, Kinderserien wie *Маша и Медведь*', 'den Gesprächsverlauf verstehen'],
              ['Mittelstufe (B1)', 'YouTube-Kanäle zu deinen Hobbys, Podcasts für Lernende', 'Inhalte verstehen, Details noch nicht'],
              ['Fortgeschritten (B2+)', 'Serien, Filme, Nachrichten', 'fast alles, auch Umgangssprache'],
            ],
          },
        ],
      },
      {
        h2: 'Mit welchen Wörtern du anfängst',
        inhalt: [
          'Am schnellsten verstehst du, was du oft hörst: Begrüßungen, Zahlen, Uhrzeiten. Die Listen [Begrüßung auf Russisch](/vokabeln/begruessung-auf-russisch/) und [Russische Zahlen von 1 bis 100](/vokabeln/russische-zahlen-1-bis-100/) haben zu jedem Wort einen Beispielsatz. Wie Betonung und Reduktion funktionieren, steht in [Russische Aussprache und Betonung](/ratgeber/russische-aussprache-betonung/).',
        ],
      },
      {
        h2: 'Hörverstehen trainieren mit Davaigo',
        inhalt: [
          'In Davaigo hörst du von der ersten Lektion an echte Stimmen: über 4.000 Audios von Muttersprachlern, Dialoge in natürlichem Tempo und Übungen, in denen du erst hörst und dann schreibst. Mit Katja trainierst du das Verstehen im Gespräch – sie wiederholt geduldig, so oft du willst.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Warum verstehe ich gesprochenes Russisch nicht, obwohl ich lesen kann?',
        antwort:
          'Weil Russisch anders klingt als es geschrieben wird: Unbetonte Vokale werden reduziert, Wörter verschmelzen. Das Ohr muss die gesprochene Form jedes Wortes einzeln kennenlernen.',
      },
      {
        frage: 'Wie lange dauert es, bis ich russische Serien verstehe?',
        antwort:
          'Mit täglichem Hören meist ein bis zwei Jahre bis zu Serien ohne Untertitel. Kinderserien und Lernvideos gehen schon nach wenigen Monaten.',
      },
      {
        frage: 'Soll ich mit oder ohne Untertitel schauen?',
        antwort:
          'Beides, nacheinander: erst ohne, dann mit russischen Untertiteln, dann wieder ohne. Deutsche Untertitel lenken eher ab.',
      },
    ],
    weiter: ['russisch-lernen-mit-videos', 'russische-aussprache-betonung'],
  },
]
