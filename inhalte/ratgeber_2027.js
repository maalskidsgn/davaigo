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
  // ============================================================ März
  {
    slug: 'russische-bewegungsverben',
    ab: '2027-03-01',
    datum: '2027-03-01',
    cluster: 'grammatik',
    stichworte: ['Bewegungsverben', 'идти oder ходить', 'идти und ехать'],
    emoji: '🚶',
    lesezeit: 9,
    seitentitel: 'Russische Verben der Bewegung einfach erklärt',
    titel: 'Russische Bewegungsverben: идти, ходить, ехать, ездить einfach erklärt',
    beschreibung:
      'Warum „gehen“ auf Russisch vier Verben hat: идти und ходить, ехать und ездить verständlich erklärt – mit Faustregeln, Beispielen und den typischen Fehlern.',
    anreisser:
      'Im Deutschen geht man einfach. Im Russischen muss man sich bei jedem Weg zweimal entscheiden: zu Fuß oder mit einem Fahrzeug – und einmal in eine Richtung oder hin und her. Das klingt kompliziert, folgt aber zwei klaren Fragen.',
    abschnitte: [
      {
        h2: 'Frage 1: zu Fuß oder mit Verkehrsmittel?',
        inhalt: [
          'Russisch unterscheidet streng: **идти / ходить** heißt „gehen“ – zu Fuß. **ехать / ездить** heißt „fahren“ – mit Bus, Auto, Zug, Metro. Wer *Я иду в Москву* sagt, will nach Moskau laufen.',
          {
            kasten: [
              'Wenn ein Fahrzeug im Spiel ist, immer *ехать / ездить*: *Я еду на работу на метро.* – Ich fahre mit der Metro zur Arbeit. Auch wenn man im Deutschen sagt „Ich gehe zur Arbeit“.',
            ],
            titel: 'Die häufigste Falle',
          },
        ],
      },
      {
        h2: 'Frage 2: eine Richtung oder hin und her?',
        inhalt: [
          '**идти / ехать** beschreiben eine Bewegung in **eine Richtung, jetzt gerade**: *Я иду домой.* – Ich bin auf dem Heimweg. **ходить / ездить** beschreiben Bewegung **hin und zurück, regelmäßig oder allgemein**: *Я хожу в спортзал.* – Ich gehe (regelmäßig) ins Fitnessstudio.',
          {
            kopf: ['', 'eine Richtung, jetzt', 'hin und her, regelmäßig'],
            tabelle: [
              ['zu Fuß', '*идти*: *Куда ты идёшь?* – Wohin gehst du (gerade)?', '*ходить*: *Я часто хожу в кино.* – Ich gehe oft ins Kino.'],
              ['mit Fahrzeug', '*ехать*: *Мы едем в Сочи.* – Wir fahren (gerade) nach Sotschi.', '*ездить*: *Летом мы ездим на дачу.* – Im Sommer fahren wir (immer) zur Datscha.'],
            ],
          },
        ],
      },
      {
        h2: 'Die Formen im Präsens',
        inhalt: [
          {
            kopf: ['', 'идти', 'ходить', 'ехать', 'ездить'],
            tabelle: [
              ['я', '*иду*', '*хожу*', '*еду*', '*езжу*'],
              ['ты', '*идёшь*', '*ходишь*', '*едешь*', '*ездишь*'],
              ['он / она', '*идёт*', '*ходит*', '*едет*', '*ездит*'],
              ['мы', '*идём*', '*ходим*', '*едем*', '*ездим*'],
              ['вы', '*идёте*', '*ходите*', '*едете*', '*ездите*'],
              ['они', '*идут*', '*ходят*', '*едут*', '*ездят*'],
            ],
          },
          'In der Vergangenheit: *шёл, шла, шли* (идти) und *ходил, ходила* (ходить). *Вчера я ходил в театр* heißt: Ich war gestern im Theater – und bin wieder zurück.',
        ],
      },
      {
        h2: 'Wohin? Mit dem Akkusativ',
        inhalt: [
          'Nach Bewegungsverben steht bei *в / на* der Akkusativ (wohin?), nicht der Präpositiv (wo?): *Я иду в школу* – aber *Я в школе*. Den Unterschied übst du in der [Akkusativ-Übung](/uebungen/russischer-akkusativ-uebung/) und der [Übung zu в und на](/uebungen/praepositiv-v-na-uebung/).',
          'Zu Personen geht man mit *к* + Dativ: *Я иду к врачу.* – Ich gehe zum Arzt.',
        ],
      },
      {
        h2: 'Die typischen Fehler',
        inhalt: [
          {
            liste: [
              '*Я иду в Берлин на поезде* → richtig: *Я еду в Берлин на поезде* (Fahrzeug).',
              '*Каждый день я иду на работу* → richtig: *Каждый день я хожу на работу* (regelmäßig).',
              '*Я хожу домой сейчас* → richtig: *Я иду домой* (eine Richtung, jetzt).',
            ],
          },
          'Auch hier gilt: Ein falsches Bewegungsverb macht dich fast nie unverständlich. Mit der Zeit sitzt das Gefühl – vor allem, wenn du viel hörst.',
        ],
      },
      {
        h2: 'Bewegungsverben in Davaigo',
        inhalt: [
          'In Davaigo lernst du *идти* und *ехать* zuerst in Alltagssätzen – auf dem Weg zur Arbeit, in der Metro, auf Reisen –, bevor *ходить* und *ездить* dazukommen. Jeder Satz ist vertont, und mit Katja übst du, über deine Wege und Gewohnheiten zu sprechen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Was ist der Unterschied zwischen идти und ходить?',
        antwort:
          '*идти* = in eine Richtung gehen, jetzt gerade. *ходить* = hin und her, regelmäßig oder allgemein gehen. Beide heißen „gehen“ – zu Fuß.',
      },
      {
        frage: 'Wann benutze ich ехать?',
        antwort:
          'Immer, wenn ein Verkehrsmittel im Spiel ist: Auto, Bus, Zug, Metro, Fahrrad. *Я еду домой на автобусе.* – Ich fahre mit dem Bus nach Hause.',
      },
      {
        frage: 'Gibt es noch mehr Bewegungsverben?',
        antwort:
          'Ja, etwa *лететь / летать* (fliegen), *плыть / плавать* (schwimmen) und *бежать / бегать* (rennen). Sie folgen demselben Prinzip.',
      },
    ],
    weiter: ['russischer-verbaspekt', 'russische-faelle-einfach-erklaert'],
  },

  // ============================================================
  {
    slug: 'ist-russisch-schwer',
    ab: '2027-03-08',
    datum: '2027-03-08',
    cluster: 'start',
    stichworte: ['schwer', 'Schwierigkeit', 'wie schwer'],
    emoji: '🧗',
    lesezeit: 7,
    seitentitel: 'Ist Russisch schwer? Eine ehrliche Antwort',
    titel: 'Ist Russisch schwer zu lernen? Eine ehrliche Antwort',
    beschreibung:
      'Wie schwer ist Russisch für Deutschsprachige wirklich? Was leicht ist, was schwer ist, wie lange es dauert – und warum das Alphabet die kleinste Hürde ist.',
    anreisser:
      'Russisch hat den Ruf, eine der schwersten Sprachen zu sein. Das stimmt nur halb. Manches ist für Deutschsprachige erstaunlich leicht, manches wirklich anspruchsvoll – und wer weiß, was was ist, kann seine Kraft richtig einteilen.',
    abschnitte: [
      {
        h2: 'Was leichter ist, als du denkst',
        inhalt: [
          {
            liste: [
              '**Das Alphabet.** 33 Buchstaben, viele davon bekannt. In ein bis zwei Wochen kannst du langsam lesen.',
              '**Die Aussprache.** Fast alle Laute gibt es im Deutschen, und die Schreibung ist regelmäßiger als die englische.',
              '**Die Zeiten.** Nur drei: Gegenwart, Vergangenheit, Zukunft. Die Vergangenheit hat ganze vier Endungen.',
              '**Kein Artikel.** Kein *der, die, das*, kein *ein, eine*. *Дом* heißt „Haus“, „das Haus“ und „ein Haus“.',
              '**Kein „sein“ im Präsens.** *Я студент.* – Ich (bin) Student.',
              '**Fälle sind nichts Neues.** Wer Deutsch spricht, kennt das Prinzip schon.',
            ],
          },
        ],
      },
      {
        h2: 'Was wirklich anspruchsvoll ist',
        inhalt: [
          {
            liste: [
              '**Sechs Fälle** mit vielen Endungen – mehr dazu in [Russische Fälle einfach erklärt](/ratgeber/russische-faelle-einfach-erklaert/).',
              '**Die Betonung**, die man nicht sieht und die sich in Wortformen verschiebt.',
              '**Der Verbaspekt** – fast jedes Verb gibt es doppelt, siehe [Der russische Verbaspekt](/ratgeber/russischer-verbaspekt/).',
              '**Der Wortschatz**: Anfangs erkennst du weniger Wörter als in romanischen Sprachen.',
              '**Bewegungsverben**: vier Verben für „gehen“ und „fahren“.',
            ],
          },
          {
            kasten: [
              'Die Schwierigkeit verteilt sich: Russisch ist am Anfang ungewohnt (Schrift) und in der Mitte anspruchsvoll (Fälle, Aspekt). Wer die Mitte durchhält, wird mit einer sehr logischen Sprache belohnt.',
            ],
            titel: 'Gut zu wissen',
          },
        ],
      },
      {
        h2: 'Wie lange dauert es?',
        inhalt: [
          'Das Foreign Service Institute der USA ordnet Russisch für englische Muttersprachler in Kategorie III ein – mit rund 1.100 Unterrichtsstunden bis zur sicheren Berufssprache. Für Deutschsprachige ist es etwas leichter, weil Fälle bekannt sind.',
          {
            kopf: ['Ziel', 'bei 20–30 Min. täglich'],
            tabelle: [
              ['lesen, sich vorstellen, einkaufen (A1)', '2–4 Monate'],
              ['einfache Alltagsgespräche (A2)', '6–12 Monate'],
              ['Gespräche über vieles, Serien mit Untertiteln (B1)', '1,5–2,5 Jahre'],
            ],
          },
        ],
      },
      {
        h2: 'So wird Russisch leichter',
        inhalt: [
          {
            nummern: [
              '**Erst lesen lernen**, dann alles andere – der Rest ist ohne sicheres Kyrillisch doppelt so schwer.',
              '**Jedes Wort mit Ton**, damit du die Betonung von Anfang an mitlernst.',
              '**Fälle nacheinander**, nicht alle auf einmal.',
              '**Täglich kurz** statt wöchentlich lang.',
              '**Früh sprechen**, auch mit Fehlern.',
            ],
          },
          'Den Einstieg erleichtern [Kyrillisch lernen](/ratgeber/kyrillisch-lernen/) und der [Fahrplan für Anfänger](/ratgeber/russisch-lernen-fuer-anfaenger/).',
        ],
      },
      {
        h2: 'Russisch mit Davaigo',
        inhalt: [
          'Davaigo nimmt die Schwierigkeiten in der richtigen Reihenfolge: zuerst der Lesekurs, dann 180 Lektionen in zehn Modulen, in denen Fälle und Aspekt Schritt für Schritt kommen. Über 4.000 Audios von Muttersprachlern sorgen dafür, dass du die Betonung von Anfang an hörst. Der Lesekurs und die ersten beiden Module sind kostenlos.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ist Russisch schwerer als Englisch?',
        antwort:
          'Ja, vor allem wegen der Fälle, der Betonung und des neuen Wortschatzes. Dafür ist die Aussprache regelmäßiger und die Zeitformen sind einfacher.',
      },
      {
        frage: 'Ist das kyrillische Alphabet schwer?',
        antwort:
          'Nein – es ist die kleinste Hürde. Mit täglichem Üben kannst du nach ein bis zwei Wochen alle Buchstaben lesen.',
      },
      {
        frage: 'Kann man Russisch allein lernen?',
        antwort:
          'Ja, mit einem strukturierten Kurs, viel Hören und regelmäßigem Sprechen – mit Menschen oder einer KI. Wichtiger als der Weg ist die tägliche Routine.',
      },
    ],
    weiter: ['russisch-lernen-fuer-anfaenger', 'russisch-lernen-in-3-monaten'],
  },

  // ============================================================
  {
    slug: 'russisch-lernen-mit-serien',
    ab: '2027-03-15',
    datum: '2027-03-15',
    cluster: 'hoeren',
    stichworte: ['Serien', 'russische Serien', 'Filme'],
    emoji: '📺',
    lesezeit: 7,
    seitentitel: 'Russisch lernen mit Serien und Filmen',
    titel: 'Russisch lernen mit Serien und Filmen – welche sich lohnen und wie',
    beschreibung:
      'Mit Serien Russisch lernen: welche Serien, Filme und Zeichentrickserien für welches Niveau passen, wie du Untertitel richtig einsetzt und wie aus Schauen echtes Lernen wird.',
    anreisser:
      'Serien sind Lernmaterial, das man freiwillig anschaut. Aber eine Folge nebenbei mit deutschen Untertiteln bringt fast nichts. Mit ein paar Regeln wird der Serienabend zum besten Hörtraining der Woche.',
    abschnitte: [
      {
        h2: 'Warum Serien so gut funktionieren',
        inhalt: [
          'Serien liefern echtes Tempo, echte Umgangssprache und Situation dazu. Du hörst, wie *Как дела?* wirklich klingt, wie Russen sich streiten, trösten, verabschieden. Und du willst wissen, wie es weitergeht.',
          {
            kasten: [
              'Eine Folge dreimal schauen bringt mehr als drei verschiedene Folgen. Beim dritten Mal verstehst du Sätze, die beim ersten Mal nur Rauschen waren.',
            ],
            titel: 'Die wichtigste Regel',
          },
        ],
      },
      {
        h2: 'Was für welches Niveau passt',
        inhalt: [
          {
            kopf: ['Niveau', 'geeignet', 'warum'],
            tabelle: [
              ['Anfänger (A1–A2)', 'Zeichentrick: *Маша и Медведь*, *Смешарики*', 'kurz, langsam, einfacher Wortschatz, viel Wiederholung'],
              ['Grundstufe (A2–B1)', 'Sitcoms wie *Кухня*, alte Familienfilme', 'Alltagssituationen, viel Dialog'],
              ['Mittelstufe (B1–B2)', 'Klassiker: *Ирония судьбы*, *Москва слезам не верит*', 'deutliche Aussprache, Kulturwissen dazu'],
              ['Fortgeschritten (B2+)', 'aktuelle Dramaserien und Krimis', 'schnell, viel Slang, viele Stimmen'],
            ],
          },
          'Was gerade auf welcher Plattform läuft, wechselt. Viele russische Klassiker gibt es legal und kostenlos auf den offiziellen YouTube-Kanälen der Filmstudios, etwa Mosfilm.',
        ],
      },
      {
        h2: 'So schaust du richtig',
        inhalt: [
          {
            nummern: [
              '**Russischer Ton, russische Untertitel.** Deutsche Untertitel höchstens beim ersten Durchgang.',
              '**Kurze Abschnitte.** Fünf Minuten konzentriert statt 45 Minuten nebenbei.',
              '**Pausieren und nachsprechen.** Ein Satz gefällt dir? Stoppen, laut nachsagen, weiter.',
              '**Fünf Ausdrücke pro Folge** notieren – mit Betonung, so wie du sie gehört hast.',
              '**Bei einer Serie bleiben.** Du gewöhnst dich an die Stimmen und verstehst jede Folge besser.',
            ],
          },
        ],
      },
      {
        h2: 'Vorbereitung fürs Ohr',
        inhalt: [
          'Serien sind leichter, wenn die häufigsten Wörter in ihrer gesprochenen Form sitzen. Warum Russisch anders klingt als es geschrieben wird und wie du das trainierst, steht in [Russisch Hörverstehen verbessern](/ratgeber/russisch-hoerverstehen-verbessern/). Die ersten Sätze jedes Gesprächs findest du in [Begrüßung auf Russisch](/vokabeln/begruessung-auf-russisch/).',
        ],
      },
      {
        h2: 'Hörtraining mit Davaigo',
        inhalt: [
          'Davaigo ist die Brücke zur ersten Serie: über 4.000 Audios von Muttersprachlern, Dialoge in natürlichem Tempo und Übungen, in denen du erst hörst und dann schreibst. Mit Katja trainierst du das Verstehen im Gespräch – sie wiederholt, so oft du willst.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Kann man mit Serien Russisch lernen?',
        antwort:
          'Als Hörtraining sehr gut. Grundwortschatz und Grammatik solltest du aber zusätzlich strukturiert lernen – sonst verstehst du die Handlung, aber nicht die Sätze.',
      },
      {
        frage: 'Welche russische Serie ist gut für Anfänger?',
        antwort:
          'Zeichentrick wie *Маша и Медведь* oder *Смешарики*: kurze Folgen, klare Sprache, einfacher Wortschatz. Danach Sitcoms wie *Кухня*.',
      },
      {
        frage: 'Mit oder ohne Untertitel?',
        antwort:
          'Mit russischen Untertiteln, nicht mit deutschen. Später ganz ohne.',
      },
    ],
    weiter: ['russisch-hoerverstehen-verbessern', 'russisch-lernen-mit-videos'],
  },

  // ============================================================
  {
    slug: 'russisch-lernen-ab-50',
    ab: '2027-03-22',
    datum: '2027-03-22',
    cluster: 'motivation',
    stichworte: ['ab 50', 'im Alter', 'zu alt'],
    emoji: '🌳',
    lesezeit: 7,
    seitentitel: 'Russisch lernen ab 50: Es ist nie zu spät',
    titel: 'Russisch lernen ab 50 – warum es nie zu spät ist',
    beschreibung:
      'Ist man mit 50, 60 oder 70 zu alt für Russisch? Nein. Was Erwachsene beim Sprachenlernen besser können als Kinder – und ein Plan, der zu deinem Alltag passt.',
    anreisser:
      'Viele wollen Russisch lernen, seit sie es in der Schule hatten, seit der ersten Reise nach Sankt Petersburg oder seit die Enkel zweisprachig aufwachsen. Und viele glauben, dafür sei es jetzt zu spät. Ist es nicht.',
    abschnitte: [
      {
        h2: 'Was Erwachsene besser können',
        inhalt: [
          'Kinder lernen Aussprache nebenbei. Erwachsene lernen dafür vieles schneller: Sie verstehen Regeln, erkennen Muster und wissen, wie sie lernen. Gerade bei Russisch mit seinen Fällen ist das ein Vorteil – das Prinzip kennst du aus dem Deutschen.',
          {
            kasten: [
              'Wer in der DDR Russisch in der Schule hatte, ist oft überrascht, wie viel zurückkommt: das Alphabet, Lieder, ganze Sätze. Auffrischen geht viel schneller als neu lernen.',
            ],
            titel: 'Schulrussisch zählt',
          },
        ],
      },
      {
        h2: 'Was anders ist – und wie du damit umgehst',
        inhalt: [
          {
            liste: [
              '**Das Gedächtnis braucht mehr Wiederholung.** Kurze, tägliche Einheiten und Wiederholung in Abständen gleichen das aus.',
              '**Die Aussprache wird selten perfekt.** Muss sie nicht – entscheidend ist die richtige Betonung.',
              '**Die Angst vor Fehlern ist größer.** Russen freuen sich über jeden Versuch und helfen gern.',
            ],
          },
        ],
      },
      {
        h2: 'Der Plan, der funktioniert',
        inhalt: [
          {
            nummern: [
              '**Täglich 15 bis 20 Minuten**, zur festen Zeit.',
              '**Zuerst sicher lesen** – das ist die Grundlage für alles.',
              '**Mit Ton lernen**, damit Betonung und Klang von Anfang an stimmen.',
              '**Ein persönliches Ziel**: ein Brief an die Familie, ein Gespräch mit der Schwiegertochter, eine Reise.',
              '**Früh sprechen** – mit Menschen oder einer KI, die geduldig ist.',
            ],
          },
          'Wer Russisch für die Familie lernt, findet Tipps in [Russisch lernen für den Partner und die Familie](/ratgeber/russisch-lernen-fuer-partner/). Die Wörter, um über Gefühle zu sprechen, stehen in [Gefühle auf Russisch](/vokabeln/gefuehle-auf-russisch/).',
        ],
      },
      {
        h2: 'Gut fürs Gehirn',
        inhalt: [
          'Sprachenlernen gilt als eines der besten Trainings für das Gehirn: Gedächtnis, Aufmerksamkeit und Konzentration werden gleichzeitig gefordert. Und eine neue Schrift lesen zu können, macht einfach Freude.',
        ],
      },
      {
        h2: 'Davaigo – auch für Späteinsteiger',
        inhalt: [
          'Davaigo ist für kurze tägliche Einheiten gebaut: übersichtliche Lektionen, ein eigener Lesekurs für das Alphabet, jedes Wort vertont. Die optionale Lautschrift hilft in den ersten Wochen, und mit Katja übst du Sprechen in Ruhe. Der Lesekurs und die ersten beiden Module sind kostenlos.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Bin ich mit 60 zu alt, um Russisch zu lernen?',
        antwort:
          'Nein. Erwachsene lernen anders als Kinder, aber nicht schlechter – oft am Anfang sogar schneller, weil sie Regeln und Muster verstehen.',
      },
      {
        frage: 'Ich hatte Russisch in der Schule. Lohnt sich das Auffrischen?',
        antwort:
          'Unbedingt. Alphabet und Grundwortschatz kommen meist schnell zurück. Nach wenigen Wochen bist du oft weiter, als du denkst.',
      },
      {
        frage: 'Wie viel Zeit brauche ich täglich?',
        antwort:
          '15 bis 20 Minuten reichen für stetigen Fortschritt. Wichtiger als die Dauer ist die Regelmäßigkeit.',
      },
    ],
    weiter: ['russisch-lernen-fuer-anfaenger', 'ist-russisch-schwer'],
  },

  // ============================================================
  {
    slug: 'russisch-15-minuten-am-tag',
    ab: '2027-03-29',
    datum: '2027-03-29',
    cluster: 'motivation',
    stichworte: ['15 Minuten', 'wenig Zeit', 'jeden Tag'],
    emoji: '⏱️',
    lesezeit: 6,
    seitentitel: 'Russisch mit 15 Minuten am Tag: Was realistisch ist',
    titel: 'Russisch mit 15 Minuten am Tag – was realistisch ist',
    beschreibung:
      'Reichen 15 Minuten täglich, um Russisch zu lernen? Was du damit in drei, sechs und zwölf Monaten schaffen kannst – und wie eine optimale Viertelstunde aussieht.',
    anreisser:
      'Die meisten Menschen haben keine Stunde am Tag für Russisch. Aber fast jeder hat 15 Minuten. Die gute Nachricht: Eine gut genutzte Viertelstunde täglich bringt mehr als zwei Stunden am Wochenende.',
    abschnitte: [
      {
        h2: 'Warum kurz und täglich besser ist',
        inhalt: [
          'Das Gedächtnis lernt durch Wiederholung über die Zeit, nicht durch Masse auf einmal. Wer jeden Tag kurz übt, holt Wörter immer wieder hervor – genau das verankert sie. Wer einmal pro Woche lange lernt, vergisst zwischendurch das meiste.',
          {
            kasten: [
              '15 Minuten an 25 Tagen im Monat sind gut sechs Stunden – verteilt auf 25 Wiederholungsgelegenheiten. Das schlägt einen sechsstündigen Kurs-Samstag deutlich.',
            ],
            titel: 'Die Rechnung',
          },
        ],
      },
      {
        h2: 'Was in 15 Minuten realistisch ist',
        inhalt: [
          {
            kopf: ['Nach', 'du kannst …'],
            tabelle: [
              ['1 Monat', 'Kyrillisch lesen, dich vorstellen, bis 100 zählen'],
              ['3 Monate', 'einfache Sätze über dich, Familie, Arbeit; im Café bestellen'],
              ['6 Monate', 'kurze Alltagsgespräche, einfache Texte lesen, über Vergangenes sprechen'],
              ['12 Monate', 'Gespräche über viele Themen, Lernvideos verstehen'],
            ],
          },
        ],
      },
      {
        h2: 'Die perfekte Viertelstunde',
        inhalt: [
          {
            nummern: [
              '**3 Minuten Wiederholung** – fällige Vokabeln aus dem Trainer.',
              '**7 Minuten Neues** – eine kurze Lektion mit Ton.',
              '**3 Minuten laut sprechen** – die neuen Sätze nachsagen oder kurz mit einer KI üben.',
              '**2 Minuten Hören** – ein kurzer Dialog, ein Lied, ein Clip.',
            ],
          },
          'Was du in den ersten Wochen lernen solltest, steht in [Russischer Grundwortschatz](/ratgeber/russischer-grundwortschatz/). Für Abwechslung sorgen die Übungen, etwa zur [Vergangenheit mit был und была](/uebungen/russische-vergangenheit-uebung/).',
        ],
      },
      {
        h2: 'So findest du die 15 Minuten',
        inhalt: [
          {
            liste: [
              '**An eine Gewohnheit koppeln**: nach dem ersten Kaffee, in der Bahn, vor dem Abendessen.',
              '**Handy statt Buch**: In der Bahn oder Warteschlange ist die App schneller zur Hand.',
              '**Die Zwei-Tage-Regel**: Ein Tag Pause ist okay, zwei hintereinander nicht.',
            ],
          },
        ],
      },
      {
        h2: '15 Minuten mit Davaigo',
        inhalt: [
          'Davaigo ist genau dafür gebaut: Lektionen von 10 bis 15 Minuten, eine Lernserie, die jeden Tag zählt, und ein Vokabeltrainer, der dir nur die Wörter zeigt, die gerade fällig sind. Mit Katja übst du in den letzten Minuten das Sprechen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Reichen 15 Minuten am Tag, um Russisch zu lernen?',
        antwort:
          'Für stetigen Fortschritt ja. Nach drei Monaten sind einfache Gespräche möglich, nach einem Jahr Gespräche über viele Alltagsthemen.',
      },
      {
        frage: 'Was ist besser: täglich 15 Minuten oder einmal pro Woche zwei Stunden?',
        antwort:
          'Täglich 15 Minuten. Das Gedächtnis braucht regelmäßige Wiederholung über die Zeit.',
      },
      {
        frage: 'Was mache ich an Tagen ohne Zeit?',
        antwort:
          'Zwei Minuten Vokabelwiederholung reichen, um die Serie zu halten. Hauptsache, die Kette reißt nicht.',
      },
    ],
    weiter: ['russisch-lernen-in-3-monaten', 'russischer-grundwortschatz'],
  },
  // ============================================================ April
  {
    "slug": "russisch-selbst-lernen",
    "ab": "2027-04-05",
    "datum": "2027-04-05",
    "cluster": "start",
    "stichworte": [
      "selbst lernen",
      "ohne Kurs",
      "Selbststudium"
    ],
    "emoji": "🧭",
    "lesezeit": 8,
    "seitentitel": "Russisch selbst lernen: Der Plan ohne Kurs",
    "titel": "Russisch selbst lernen – ohne Kurs, mit Plan",
    "beschreibung": "Russisch im Selbststudium: was du brauchst, in welcher Reihenfolge du lernst, wie du ohne Lehrer sprechen übst – und die häufigsten Fehler beim Selbstlernen.",
    "anreisser": "Kein Kurstermin, kein Lehrer, keine Volkshochschule in der Nähe: Viele lernen Russisch allein. Das klappt – wenn der Plan die richtige Reihenfolge hat und das Sprechen nicht vergisst.",
    "abschnitte": [
      {
        "h2": "Geht Russisch ohne Kurs?",
        "inhalt": [
          "Ja. Was ein Kurs bietet – Struktur, Aussprache, Rückmeldung, Gesprächspartner –, kannst du dir heute selbst zusammenstellen. Bei Russisch ist die Reihenfolge wichtiger als bei vielen anderen Sprachen: Wer zu früh mit Grammatik anfängt, bevor er sicher liest, kommt doppelt so langsam voran.",
          {
            "kasten": [
              "Das größte Risiko beim Selbstlernen ist fehlende Struktur. Wer jeden Tag neu überlegt, *was* er lernt, hört nach drei Wochen auf."
            ],
            "titel": "Gut zu wissen"
          }
        ]
      },
      {
        "h2": "Die richtige Reihenfolge",
        "inhalt": [
          {
            "nummern": [
              "**Kyrillisch lesen** – ein bis zwei Wochen. Ohne das geht nichts. Wie es schnell klappt, steht in [Kyrillisch lernen](/ratgeber/kyrillisch-lernen/).",
              "**Grundwortschatz mit Ton** – die häufigsten Wörter und Sätze, immer mit Betonung gehört.",
              "**Präsens und erste Fälle** – Präpositiv und Akkusativ zuerst, die anderen nacheinander.",
              "**Vergangenheit und Aspekt** – sobald du über gestern sprechen willst.",
              "**Bewegungsverben und die restlichen Fälle** – ab A2."
            ]
          }
        ]
      },
      {
        "h2": "Die vier Bausteine",
        "inhalt": [
          {
            "kopf": [
              "Baustein",
              "womit",
              "wie oft"
            ],
            "tabelle": [
              [
                "Wortschatz",
                "Vokabeltrainer mit Wiederholung in Abständen",
                "täglich"
              ],
              [
                "Grammatik",
                "Kurs mit fester Reihenfolge, kurze Übungen",
                "3–4× pro Woche"
              ],
              [
                "Hören",
                "Dialoge, Lernvideos, Lieder",
                "täglich ein paar Minuten"
              ],
              [
                "Sprechen",
                "laut nachsprechen, KI-Gespräche, Tandem",
                "mindestens 3× pro Woche"
              ]
            ]
          },
          "Kurze Übungen mit Lösungen gibt es hier auf der Seite, etwa zu [хотеть](/uebungen/russisch-hotet-uebung/) oder zur [Vergangenheit](/uebungen/russische-vergangenheit-uebung/)."
        ]
      },
      {
        "h2": "Sprechen ohne Lehrer",
        "inhalt": [
          {
            "liste": [
              "**Laut nachsprechen**: jeden Satz aus der Lektion – das trainiert Betonung und Mundmotorik.",
              "**Selbstgespräche**: Beschreibe auf Russisch, was du gerade tust: *Я пью кофе. Сейчас я иду на работу.*",
              "**KI-Gespräche**: geduldig, rund um die Uhr, ohne Publikum.",
              "**Tandem**: Viele Russischsprachige lernen Deutsch und tauschen gern."
            ]
          },
          "Mehr dazu in [Russisch sprechen üben mit KI](/ratgeber/russisch-sprechen-ueben-ki/)."
        ]
      },
      {
        "h2": "Die häufigsten Fehler",
        "inhalt": [
          {
            "liste": [
              "**Mit Lautschrift statt Kyrillisch lernen** – auf Dauer langsamer und frustrierend.",
              "**Betonung ignorieren** – dann verstehen dich Muttersprachler schwer.",
              "**Alle Fälle auf einmal** – lieber einen Fall nach dem anderen, mit vielen Beispielen.",
              "**Jede Woche eine neue Methode** – bleib drei Monate bei einem Weg."
            ]
          }
        ]
      },
      {
        "h2": "Selbst lernen mit Davaigo",
        "inhalt": [
          "Davaigo nimmt dir die Planung ab: erst der Lesekurs, dann 180 Lektionen in zehn Modulen in fester Reihenfolge, über 4.000 Audios von Muttersprachlern, ein Vokabeltrainer mit Wiederholung in Abständen und **Katja** als KI-Gesprächspartnerin. Der Lesekurs und die ersten beiden Module sind kostenlos."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Kann man Russisch ohne Kurs lernen?",
        "antwort": "Ja – mit einem strukturierten Plan, der mit dem Alphabet beginnt, viel Hören einbaut und regelmäßiges Sprechen vorsieht."
      },
      {
        "frage": "Wie lange dauert es, Russisch selbst zu lernen?",
        "antwort": "Mit 20–30 Minuten täglich ist A2 – einfache Alltagsgespräche – nach etwa sechs bis zwölf Monaten realistisch."
      },
      {
        "frage": "Womit soll ich anfangen?",
        "antwort": "Mit dem kyrillischen Alphabet. Nach ein bis zwei Wochen kannst du langsam lesen – dann wird alles andere leichter."
      }
    ],
    "weiter": [
      "russisch-lernen-fuer-anfaenger",
      "russisch-15-minuten-am-tag"
    ]
  },
  {
    "slug": "russisch-fuer-den-urlaub",
    "ab": "2027-04-12",
    "datum": "2027-04-12",
    "cluster": "reise",
    "stichworte": [
      "Urlaub",
      "Reise",
      "Reisewortschatz"
    ],
    "emoji": "🧳",
    "lesezeit": 8,
    "seitentitel": "Russisch für den Urlaub: Die wichtigsten Sätze",
    "titel": "Russisch für den Urlaub – die Sätze, die du wirklich brauchst",
    "beschreibung": "Russisch für die Reise: Begrüßung, Restaurant, Einkaufen, Weg, Verkehrsmittel und Notfall – die wichtigsten Sätze, sortiert nach Situation, und wie du in vier Wochen reisefit wirst.",
    "anreisser": "Ob Baltikum, Kaukasus, Zentralasien oder ein Besuch bei der Familie: Russisch öffnet in vielen Ländern Türen. Mit ein paar Dutzend Sätzen kommst du erstaunlich weit – und erntest fast immer ein Lächeln.",
    "abschnitte": [
      {
        "h2": "Wo Russisch auf Reisen hilft",
        "inhalt": [
          "Russisch wird nicht nur in Russland gesprochen. In Kasachstan, Kirgisistan, Usbekistan, Georgien, Armenien, im Baltikum und in vielen Familien in Deutschland ist es Alltags- oder Verkehrssprache. Wer ein paar Sätze kann, kommt leichter ins Gespräch – besonders mit der älteren Generation.",
          {
            "kasten": [
              "Lies die Lage vor Ort: In manchen Ländern ist Russisch politisch sensibel. Die Landessprache mit *Hallo* und *Danke* zu begrüßen, kommt immer gut an."
            ],
            "titel": "Gut zu wissen"
          }
        ]
      },
      {
        "h2": "Die ersten Sätze",
        "inhalt": [
          {
            "kopf": [
              "Russisch",
              "Deutsch"
            ],
            "tabelle": [
              [
                "*Здравствуйте!*",
                "Guten Tag! (höflich)"
              ],
              [
                "*Спасибо! / Пожалуйста.*",
                "Danke! / Bitte."
              ],
              [
                "*Извините.*",
                "Entschuldigung."
              ],
              [
                "*Я не понимаю.*",
                "Ich verstehe nicht."
              ],
              [
                "*Вы говорите по-английски?*",
                "Sprechen Sie Englisch?"
              ],
              [
                "*Медленнее, пожалуйста.*",
                "Langsamer, bitte."
              ]
            ]
          },
          "Alle Begrüßungen mit Beispielen findest du in [Begrüßung auf Russisch](/vokabeln/begruessung-auf-russisch/)."
        ]
      },
      {
        "h2": "Restaurant und Einkaufen",
        "inhalt": [
          {
            "liste": [
              "*Меню, пожалуйста.* – Die Speisekarte, bitte.",
              "*Мне, пожалуйста, …* – Für mich bitte …",
              "*Счёт, пожалуйста.* – Die Rechnung, bitte.",
              "*Сколько стоит?* – Wie viel kostet das?",
              "*Можно картой?* – Kann ich mit Karte zahlen?"
            ]
          },
          "Mehr in [Im Restaurant auf Russisch](/vokabeln/im-restaurant-auf-russisch/) und [Russische Zahlen 1 bis 100](/vokabeln/russische-zahlen-1-bis-100/)."
        ]
      },
      {
        "h2": "Unterwegs",
        "inhalt": [
          {
            "liste": [
              "*Где метро?* – Wo ist die Metro?",
              "*Как пройти к …?* – Wie komme ich zu …?",
              "*Один билет до …, пожалуйста.* – Eine Fahrkarte nach …, bitte.",
              "*Остановите здесь, пожалуйста.* – Halten Sie bitte hier (im Taxi)."
            ]
          },
          "Die Wörter dazu: [Nach dem Weg fragen](/vokabeln/nach-dem-weg-fragen-russisch/) und [Verkehrsmittel auf Russisch](/vokabeln/verkehrsmittel-auf-russisch/)."
        ]
      },
      {
        "h2": "Für den Notfall",
        "inhalt": [
          {
            "kopf": [
              "Russisch",
              "Deutsch"
            ],
            "tabelle": [
              [
                "*Помогите!*",
                "Hilfe!"
              ],
              [
                "*Мне нужен врач.*",
                "Ich brauche einen Arzt."
              ],
              [
                "*Где аптека?*",
                "Wo ist eine Apotheke?"
              ],
              [
                "*Я потерял(а) паспорт.*",
                "Ich habe meinen Pass verloren."
              ]
            ]
          },
          "Notrufnummer in Russland: **112** (vom Handy)."
        ]
      },
      {
        "h2": "In vier Wochen reisefit",
        "inhalt": [
          {
            "nummern": [
              "**Woche 1**: Kyrillisch lesen – Schilder, Speisekarten, Metrostationen.",
              "**Woche 2**: Begrüßen, bedanken, Zahlen bis 100.",
              "**Woche 3**: Restaurant und Einkaufen.",
              "**Woche 4**: Weg, Verkehrsmittel, Notfall – und jeden Satz laut sprechen."
            ]
          },
          {
            "kasten": [
              "Wer Kyrillisch lesen kann, ist auf Reisen klar im Vorteil: Viele Schilder sind Wörter, die du kennst – *ресторан, аптека, такси, кафе*."
            ],
            "titel": "Der größte Hebel"
          }
        ]
      },
      {
        "h2": "Reisevorbereitung mit Davaigo",
        "inhalt": [
          "Mit Davaigo lernst du zuerst lesen und dann die Sätze, die du unterwegs brauchst – jeder davon von Muttersprachlern vertont. Mit **Katja** übst du die Situationen vorher im Gespräch: bestellen, nach dem Weg fragen, bezahlen. Der Lesekurs und die ersten beiden Module sind kostenlos."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Wie viel Russisch brauche ich für den Urlaub?",
        "antwort": "Mit Kyrillisch lesen und 50 bis 100 Sätzen für Begrüßung, Restaurant, Einkaufen und Weg kommst du gut durch."
      },
      {
        "frage": "Wie lange brauche ich, um für die Reise genug Russisch zu lernen?",
        "antwort": "Mit 15–20 Minuten täglich reichen etwa vier bis acht Wochen für die wichtigsten Situationen."
      },
      {
        "frage": "Wo wird außer in Russland Russisch gesprochen?",
        "antwort": "Unter anderem in Belarus, Kasachstan, Kirgisistan, Usbekistan, im Kaukasus und im Baltikum – als Muttersprache oder Verkehrssprache."
      }
    ],
    "weiter": [
      "kyrillisch-lernen",
      "russisch-lernen-fuer-anfaenger"
    ]
  },
  {
    "slug": "russisch-lernen-mit-podcasts",
    "ab": "2027-04-19",
    "datum": "2027-04-19",
    "cluster": "hoeren",
    "stichworte": [
      "Podcasts",
      "Podcast"
    ],
    "emoji": "🎧",
    "lesezeit": 7,
    "seitentitel": "Russisch lernen mit Podcasts: Tipps für jedes Niveau",
    "titel": "Russisch lernen mit Podcasts – für jedes Niveau",
    "beschreibung": "Mit Podcasts Russisch lernen: welche Arten von Podcasts für Anfänger, Mittelstufe und Fortgeschrittene passen, wie du aktiv statt nebenbei hörst – und wie viel es wirklich bringt.",
    "anreisser": "Beim Pendeln, Kochen oder Joggen: Podcasts machen tote Zeit zu Hörtraining. Gerade bei Russisch, das gesprochen anders klingt als geschrieben, ist das Gold wert – wenn Niveau und Methode stimmen.",
    "abschnitte": [
      {
        "h2": "Warum Podcasts bei Russisch so viel bringen",
        "inhalt": [
          "Russisch hat eine starke Vokalreduktion: *молоко* klingt eher wie „malakó“. Das lernt man nicht aus Büchern, sondern nur durch Hören. Podcasts liefern viele Stunden gesprochenes Russisch, ohne Bildschirm, mit echten Stimmen.",
          {
            "kasten": [
              "Verstehst du weniger als die Hälfte, ist der Podcast zu schwer. Ideal sind 70–80 %: genug, um zu folgen, und genug Neues, um zu lernen."
            ],
            "titel": "Die 70-Prozent-Regel"
          }
        ]
      },
      {
        "h2": "Was für welches Niveau passt",
        "inhalt": [
          {
            "kopf": [
              "Niveau",
              "Art von Podcast",
              "Woran du ihn erkennst"
            ],
            "tabelle": [
              [
                "Anfänger (A1–A2)",
                "Lernpodcasts mit Erklärungen auf Deutsch oder Englisch",
                "kurze Folgen, langsames Russisch, Transkript"
              ],
              [
                "Mittelstufe (B1)",
                "Podcasts in „einfachem Russisch“ für Lernende",
                "ganz auf Russisch, langsam und deutlich"
              ],
              [
                "Obere Mittelstufe (B2)",
                "Geschichten-, Wissens- und Interviewpodcasts",
                "natürliches Tempo, klare Sprecher"
              ],
              [
                "Fortgeschritten (C1)",
                "Talk-, Nachrichten- und Comedy-Podcasts",
                "schnell, Umgangssprache, mehrere Stimmen"
              ]
            ]
          },
          "Suche in deiner Podcast-App nach *русский язык для иностранцев*, *slow Russian* oder *Russisch lernen* – und achte darauf, ob es ein Transkript gibt."
        ]
      },
      {
        "h2": "Aktiv hören statt nebenbei",
        "inhalt": [
          {
            "nummern": [
              "**Erst ohne Text hören.** Worum geht es? Welche Wörter erkennst du?",
              "**Dann mit Transkript.** Mitlesen, fünf neue Ausdrücke markieren – mit Betonung, so wie du sie gehört hast.",
              "**Ein drittes Mal ohne Text.** Jetzt verstehst du deutlich mehr.",
              "**Shadowing**: einen Abschnitt halblaut mitsprechen – trainiert Betonung und Tempo."
            ]
          },
          "Mehr Methoden stehen in [Russisch Hörverstehen verbessern](/ratgeber/russisch-hoerverstehen-verbessern/)."
        ]
      },
      {
        "h2": "Podcasts und Wortschatz verbinden",
        "inhalt": [
          "Lernpodcasts drehen sich oft um Alltagsthemen. Wer die passenden Wörter vorher kennt – etwa aus [Wetter auf Russisch](/vokabeln/wetter-auf-russisch/) oder [Gefühle auf Russisch](/vokabeln/gefuehle-auf-russisch/) –, versteht die Folge sofort besser."
        ]
      },
      {
        "h2": "Hörtraining mit Davaigo",
        "inhalt": [
          "Davaigo bereitet dich auf deinen ersten Podcast vor: über 4.000 Audios von Muttersprachlern, Dialoge in natürlichem Tempo und Übungen, in denen du erst hörst und dann schreibst. Mit **Katja** trainierst du das Verstehen im Gespräch – sie wiederholt, so oft du willst."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Kann man mit Podcasts Russisch lernen?",
        "antwort": "Als Hörtraining sehr gut. Alphabet, Wortschatz und Grammatik solltest du zusätzlich strukturiert lernen."
      },
      {
        "frage": "Welche Podcasts sind gut für Anfänger?",
        "antwort": "Lernpodcasts mit Erklärungen, langsamem Russisch, kurzen Folgen und Transkript."
      },
      {
        "frage": "Bringt Nebenbeihören etwas?",
        "antwort": "Ein wenig – für Melodie und Rhythmus. Echte Fortschritte kommen vom aktiven Hören mit Transkript und Wiederholung."
      }
    ],
    "weiter": [
      "russisch-hoerverstehen-verbessern",
      "russisch-lernen-mit-serien"
    ]
  },
  {
    "slug": "russisch-konversation-ueben",
    "ab": "2027-04-26",
    "datum": "2027-04-26",
    "cluster": "sprechen",
    "stichworte": [
      "Konversation",
      "Tandem",
      "sprechen üben"
    ],
    "emoji": "💬",
    "lesezeit": 7,
    "seitentitel": "Russisch Konversation üben: 6 Wege, auch allein",
    "titel": "Russisch Konversation üben – auch ohne Tandempartner",
    "beschreibung": "Russisch sprechen üben, auch ohne Tandempartner: sechs Methoden vom Selbstgespräch bis zum KI-Gespräch, Sätze, die jedes Gespräch retten, und wie du die Angst vor Fehlern verlierst.",
    "anreisser": "Viele verstehen nach einem Jahr Russisch schon einiges – und bekommen trotzdem kaum einen Satz heraus. Die Fälle, die Endungen, die Betonung: Im Kopf ist alles da, im Mund noch nicht. Das ändert nur eines – sprechen.",
    "abschnitte": [
      {
        "h2": "Warum Sprechen bei Russisch extra Training braucht",
        "inhalt": [
          "Beim Sprechen musst du in Echtzeit den richtigen Fall wählen, die Endung bilden und das Wort richtig betonen. Das schafft niemand durch Lesen allein. Aber: Jeder Satz, den du oft laut gesagt hast, kommt im Gespräch wie von selbst.",
          {
            "kasten": [
              "Lern ganze Sätze statt einzelner Wörter: *Можно мне …? Я хотел бы … Как сказать по-русски …?* Dann musst du im Gespräch keine Endungen „berechnen“."
            ],
            "titel": "Der Trick"
          }
        ]
      },
      {
        "h2": "Sechs Wege, Sprechen zu üben",
        "inhalt": [
          {
            "nummern": [
              "**Laut nachsprechen**: jeden Lektionssatz, jeden Dialog – mit Betonung.",
              "**Selbstgespräche**: *Сейчас я готовлю ужин. Потом я буду смотреть фильм.*",
              "**Sprachnachrichten an dich selbst**: eine Minute über deinen Tag, später anhören.",
              "**KI-Gespräche**: rund um die Uhr, ohne Publikum, im eigenen Tempo.",
              "**Tandem**: Viele Russischsprachige lernen Deutsch – online findest du schnell Partner.",
              "**Familie und Bekannte**: Wer russischsprachige Verwandte hat, sollte sie um fünf Minuten Russisch am Tag bitten."
            ]
          }
        ]
      },
      {
        "h2": "Sätze, die jedes Gespräch retten",
        "inhalt": [
          {
            "kopf": [
              "Russisch",
              "Deutsch"
            ],
            "tabelle": [
              [
                "*Повторите, пожалуйста.*",
                "Wiederholen Sie bitte."
              ],
              [
                "*Говорите медленнее, пожалуйста.*",
                "Sprechen Sie bitte langsamer."
              ],
              [
                "*Как сказать по-русски …?*",
                "Wie sagt man auf Russisch …?"
              ],
              [
                "*Я не знаю, как это сказать.*",
                "Ich weiß nicht, wie man das sagt."
              ],
              [
                "*То есть …*",
                "Das heißt …"
              ],
              [
                "*Ну, как сказать …*",
                "Na ja, wie soll ich sagen … (Zeit gewinnen)"
              ]
            ]
          },
          "Für den Anfang reichen Themen wie Familie, Arbeit, Hobbys und was dir gefällt – mit [мне нравится](/uebungen/mne-nravitsja-uebung/) kommst du schon weit."
        ]
      },
      {
        "h2": "Die Angst vor Fehlern verlieren",
        "inhalt": [
          {
            "liste": [
              "**Falsche Endungen machen dich fast nie unverständlich.** Russen verstehen *Я иду в школа* trotzdem.",
              "**Russischsprachige freuen sich**, wenn jemand ihre Sprache lernt – oft mehr, als du erwartest.",
              "**Klein anfangen**: Ein KI-Gespräch ohne Publikum ist ein sicherer erster Schritt."
            ]
          },
          "Mehr dazu in [Russisch sprechen üben mit KI](/ratgeber/russisch-sprechen-ueben-ki/)."
        ]
      },
      {
        "h2": "Sprechen mit Katja",
        "inhalt": [
          "In Davaigo übst du mit **Katja**, der KI-Gesprächspartnerin: Du sprichst einfach los, sie antwortet mit Stimme auf Russisch, fängt bei A1 mit kurzen Sätzen an und hilft, wenn du nicht weiterkommst. 10 Minuten im Monat sind kostenlos."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Wie übe ich Russisch sprechen, wenn ich niemanden kenne?",
        "antwort": "Mit lautem Nachsprechen, Selbstgesprächen, Sprachnachrichten an dich selbst und einem KI-Gesprächspartner. Später kommt ein Online-Tandem dazu."
      },
      {
        "frage": "Ab wann sollte ich Russisch sprechen?",
        "antwort": "Ab der ersten Woche – schon *Привет, меня зовут …* laut zu sagen trainiert Aussprache und Selbstvertrauen."
      },
      {
        "frage": "Was, wenn ich den richtigen Fall nicht weiß?",
        "antwort": "Sprich trotzdem. Eine falsche Endung stört das Verständnis kaum. Mit der Zeit kommen die richtigen Formen von allein."
      }
    ],
    "weiter": [
      "russisch-sprechen-ueben-ki",
      "russisch-lernen-fuer-anfaenger"
    ]
  },
  // ============================================================ Mai
  {
    "slug": "russische-verben-konjugieren",
    "ab": "2027-05-03",
    "datum": "2027-05-03",
    "cluster": "grammatik",
    "stichworte": [
      "Konjugation",
      "e-Konjugation",
      "i-Konjugation"
    ],
    "emoji": "🔤",
    "lesezeit": 8,
    "seitentitel": "Russische Verben konjugieren: Die zwei Muster",
    "titel": "Russische Verben konjugieren – die zwei Muster, die fast alles abdecken",
    "beschreibung": "Russische Konjugation einfach erklärt: e-Konjugation und i-Konjugation im Präsens, die Vergangenheit mit nur vier Endungen und die wichtigsten unregelmäßigen Verben.",
    "anreisser": "Wer zum ersten Mal *я читаю, ты читаешь, он читает* sieht, denkt an endlose Tabellen. Dabei folgen fast alle russischen Verben einem von nur zwei Mustern. Und die Vergangenheit ist sogar einfacher als im Deutschen.",
    "abschnitte": [
      {
        "h2": "Die zwei Muster im Präsens",
        "inhalt": [
          "Russische Verben gehören fast alle zur **e-Konjugation** (Typ *читать*) oder zur **i-Konjugation** (Typ *говорить*). Erkennen kannst du sie oft an der Endung des Infinitivs: *-ать, -ять* meist e-Konjugation, *-ить* meist i-Konjugation.",
          {
            "kopf": [
              "",
              "e-Konjugation: читать",
              "i-Konjugation: говорить"
            ],
            "tabelle": [
              [
                "я",
                "*читаю*",
                "*говорю*"
              ],
              [
                "ты",
                "*читаешь*",
                "*говоришь*"
              ],
              [
                "он / она",
                "*читает*",
                "*говорит*"
              ],
              [
                "мы",
                "*читаем*",
                "*говорим*"
              ],
              [
                "вы",
                "*читаете*",
                "*говорите*"
              ],
              [
                "они",
                "*читают*",
                "*говорят*"
              ]
            ]
          },
          {
            "kasten": [
              "Merke dir die ты-Form: Sie verrät das Muster. *-ешь* → e-Konjugation, *-ишь* → i-Konjugation. Daraus ergeben sich alle anderen Formen."
            ],
            "titel": "Der Trick"
          }
        ]
      },
      {
        "h2": "Stammwechsel in der ich-Form",
        "inhalt": [
          "Bei vielen i-Verben ändert sich in der ich-Form der letzte Konsonant: *ходить → хожу*, *видеть → вижу*, *любить → люблю*, *сидеть → сижу*. Die anderen Formen bleiben regelmäßig: *ходишь, ходит*.",
          "Üben kannst du beide Muster in den Übungen zur [Konjugation](/uebungen/russische-verben-konjugation-uebung/) und zu den [Verben auf -ить](/uebungen/russische-verben-auf-it-uebung/)."
        ]
      },
      {
        "h2": "Die Vergangenheit: nur vier Endungen",
        "inhalt": [
          "Für die Vergangenheit nimmst du den Infinitiv ohne *-ть* und hängst eine Endung nach Geschlecht und Zahl an – die Person spielt keine Rolle:",
          {
            "kopf": [
              "",
              "Endung",
              "читать",
              "говорить"
            ],
            "tabelle": [
              [
                "männlich",
                "*-л*",
                "*читал*",
                "*говорил*"
              ],
              [
                "weiblich",
                "*-ла*",
                "*читала*",
                "*говорила*"
              ],
              [
                "sächlich",
                "*-ло*",
                "*читало*",
                "*говорило*"
              ],
              [
                "Plural",
                "*-ли*",
                "*читали*",
                "*говорили*"
              ]
            ]
          },
          "Eine Frau sagt also *я читала*, ein Mann *я читал*. Mehr dazu in der [Übung zur Vergangenheit](/uebungen/russische-vergangenheit-uebung/)."
        ]
      },
      {
        "h2": "Die wichtigsten unregelmäßigen Verben",
        "inhalt": [
          {
            "kopf": [
              "Infinitiv",
              "я",
              "ты",
              "они"
            ],
            "tabelle": [
              [
                "*хотеть* (wollen)",
                "*хочу*",
                "*хочешь*",
                "*хотят*"
              ],
              [
                "*мочь* (können)",
                "*могу*",
                "*можешь*",
                "*могут*"
              ],
              [
                "*есть* (essen)",
                "*ем*",
                "*ешь*",
                "*едят*"
              ],
              [
                "*дать* (geben)",
                "*дам*",
                "*дашь*",
                "*дадут*"
              ],
              [
                "*идти* (gehen)",
                "*иду*",
                "*идёшь*",
                "*идут*"
              ],
              [
                "*жить* (leben)",
                "*живу*",
                "*живёшь*",
                "*живут*"
              ]
            ]
          },
          "Zu *хотеть* und *мочь* gibt es eigene Übungen: [хотеть](/uebungen/russisch-hotet-uebung/) und [мочь](/uebungen/russisch-moch-uebung/)."
        ]
      },
      {
        "h2": "Die Zukunft",
        "inhalt": [
          "Unvollendete Verben bilden die Zukunft mit *буду* + Infinitiv: *Я буду читать.* Vollendete Verben benutzen einfach ihre Präsensform als Zukunft: *Я прочитаю.* Wann welcher Aspekt passt, erklärt [Der russische Verbaspekt](/ratgeber/russischer-verbaspekt/)."
        ]
      },
      {
        "h2": "Konjugation üben mit Davaigo",
        "inhalt": [
          "In Davaigo lernst du Verben in ganzen, vertonten Sätzen statt in Tabellen – erst *читать* und *говорить*, dann Schritt für Schritt die Sonderfälle. Der Vokabeltrainer fragt die Formen ab, und mit **Katja** benutzt du sie im Gespräch."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Wie viele Konjugationen gibt es im Russischen?",
        "antwort": "Zwei Hauptmuster: die e-Konjugation (*читаешь*) und die i-Konjugation (*говоришь*), dazu eine Handvoll unregelmäßiger Verben."
      },
      {
        "frage": "Woran erkenne ich die Konjugation?",
        "antwort": "An der ты-Form: *-ешь/-ёшь* = e-Konjugation, *-ишь* = i-Konjugation. Der Infinitiv gibt oft einen Hinweis, ist aber nicht immer eindeutig."
      },
      {
        "frage": "Ist die russische Vergangenheit schwer?",
        "antwort": "Nein, sie hat nur vier Endungen (*-л, -ла, -ло, -ли*), die sich nach Geschlecht und Zahl richten, nicht nach der Person."
      }
    ],
    "weiter": [
      "russischer-verbaspekt",
      "russische-faelle-einfach-erklaert"
    ]
  },
  {
    "slug": "russisch-niveaus-a1-bis-c2",
    "ab": "2027-05-10",
    "datum": "2027-05-10",
    "cluster": "start",
    "stichworte": [
      "Sprachniveau",
      "Niveaustufen",
      "TORFL"
    ],
    "emoji": "📶",
    "lesezeit": 7,
    "seitentitel": "Russisch-Niveaus A1 bis C2: Was du wann kannst",
    "titel": "Russisch-Niveaus A1 bis C2 – was du auf welcher Stufe kannst",
    "beschreibung": "A1 bis C2 im Russischen: was du auf jeder Stufe kannst, welche Grammatik dazugehört, wie lange du brauchst und welche Prüfung (TRKI/TORFL) es gibt.",
    "anreisser": "„Ich kann ein bisschen Russisch“ – das kann alles heißen. Der Gemeinsame Europäische Referenzrahmen macht es messbar: sechs Stufen von A1 bis C2. Wer weiß, wo er steht, plant sein nächstes Ziel viel gezielter.",
    "abschnitte": [
      {
        "h2": "Die sechs Stufen im Überblick",
        "inhalt": [
          {
            "kopf": [
              "Niveau",
              "Du kannst …",
              "Zeit bei 20–30 Min./Tag"
            ],
            "tabelle": [
              [
                "A1",
                "Kyrillisch lesen, dich vorstellen, einkaufen, einfache Fragen",
                "2–4 Monate"
              ],
              [
                "A2",
                "über Alltag, Familie, Arbeit und Vergangenes sprechen",
                "6–12 Monate"
              ],
              [
                "B1",
                "die meisten Alltagssituationen meistern, Meinungen begründen",
                "1,5–2,5 Jahre"
              ],
              [
                "B2",
                "fließend mit Muttersprachlern sprechen, Serien mit Untertiteln",
                "3–4 Jahre"
              ],
              [
                "C1",
                "Studium und Beruf auf Russisch",
                "5+ Jahre"
              ],
              [
                "C2",
                "nahezu muttersprachlich",
                "viele Jahre"
              ]
            ]
          },
          {
            "kasten": [
              "Russisch braucht für dieselbe Stufe etwa doppelt so viel Zeit wie Spanisch – vor allem wegen Fällen, Aspekt und Wortschatz. Das ist normal, kein Zeichen mangelnden Talents."
            ],
            "titel": "Gut zu wissen"
          }
        ]
      },
      {
        "h2": "A1 und A2: die Grundstufe",
        "inhalt": [
          "Auf A1 lernst du lesen, die wichtigsten 500 Wörter, das Präsens und die ersten Fälle (Präpositiv, Akkusativ). Auf A2 kommen Vergangenheit, Zukunft, Genitiv, Dativ und Instrumental in häufigen Wendungen und der Verbaspekt dazu.",
          "Passende Übungen: [Präpositiv mit в und на](/uebungen/praepositiv-v-na-uebung/), [Akkusativ](/uebungen/russischer-akkusativ-uebung/), [Vergangenheit](/uebungen/russische-vergangenheit-uebung/)."
        ]
      },
      {
        "h2": "B1 und B2: die Mittelstufe",
        "inhalt": [
          "Auf B1 sitzen alle sechs Fälle in Singular und Plural, die Bewegungsverben mit Vorsilben und der Aspekt im Alltag. B2 ist das Niveau, auf dem Gespräche locker werden und du russische Filme wirklich genießen kannst.",
          {
            "kasten": [
              "Zwischen A2 und B1 liegt beim Russischen der größte Sprung – hier kommen viele Endungen zusammen. Wer dranbleibt, merkt danach, wie das System „klick“ macht."
            ],
            "titel": "Der große Sprung"
          }
        ]
      },
      {
        "h2": "C1 und C2: die Oberstufe",
        "inhalt": [
          "C1 brauchst du für ein Studium oder anspruchsvolle Arbeit auf Russisch, C2 ist praktisch muttersprachlich."
        ]
      },
      {
        "h2": "Prüfungen: TRKI / TORFL",
        "inhalt": [
          {
            "liste": [
              "**TRKI** (*ТРКИ*, englisch TORFL): die offizielle staatliche Prüfung, Stufen von A1 (*элементарный*) bis C2.",
              "Die Stufen heißen anders: *ТЭУ* (A1), *ТБУ* (A2), *ТРКИ-1* (B1), *ТРКИ-2* (B2), *ТРКИ-3* (C1), *ТРКИ-4* (C2).",
              "Angeboten wird sie an Universitäten und einigen Prüfungszentren, auch außerhalb Russlands."
            ]
          }
        ]
      },
      {
        "h2": "Dein Niveau mit Davaigo",
        "inhalt": [
          "Davaigo führt dich mit Lesekurs und 180 Lektionen in zehn Modulen von den ersten Buchstaben bis in die Mittelstufe – in fester Reihenfolge, mit über 4.000 Audios. Der Lesekurs und die ersten beiden Module sind kostenlos, also ein guter Test, wo du gerade stehst."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Wie lange dauert es bis B1 in Russisch?",
        "antwort": "Mit 20–30 Minuten täglich etwa anderthalb bis zweieinhalb Jahre, mit Intensivkurs oder Aufenthalt deutlich schneller."
      },
      {
        "frage": "Welches Niveau brauche ich für die Reise?",
        "antwort": "Solides A1 mit Lesen und den wichtigsten Sätzen reicht für die meisten Situationen, A2 macht es entspannt."
      },
      {
        "frage": "Wie heißt die offizielle Russischprüfung?",
        "antwort": "TRKI (*ТРКИ*), international TORFL. Sie hat sechs Stufen von A1 bis C2."
      }
    ],
    "weiter": [
      "russisch-lernen-fuer-anfaenger",
      "ist-russisch-schwer"
    ]
  },
  {
    "slug": "russisch-lernen-mit-musik",
    "ab": "2027-05-17",
    "datum": "2027-05-17",
    "cluster": "hoeren",
    "stichworte": [
      "Musik",
      "russische Lieder",
      "Songs"
    ],
    "emoji": "🎵",
    "lesezeit": 6,
    "seitentitel": "Russisch lernen mit Musik: So klappt es",
    "titel": "Russisch lernen mit Musik – wie aus Liedern Wortschatz wird",
    "beschreibung": "Mit Musik Russisch lernen: warum Lieder so gut im Kopf bleiben, wie du ein Lied in eine Lektion verwandelst und welche Musik für welches Niveau passt – von Kinderliedern bis Rock.",
    "anreisser": "Ein Lied, das dir gefällt, hörst du freiwillig zwanzigmal. Das schafft kein Lehrbuchdialog. Mit ein paar Kniffen wird aus einem Ohrwurm Wortschatz, der bleibt – und ein Gefühl für die russische Betonung.",
    "abschnitte": [
      {
        "h2": "Warum Lieder so gut funktionieren",
        "inhalt": [
          "Melodie und Rhythmus sind Gedächtnisstützen: Was wir singen, behalten wir besser als das, was wir lesen. Bei Russisch kommt ein Bonus dazu: In Liedern hörst du die Betonung überdeutlich, weil sie oft auf den Taktschwerpunkt fällt.",
          {
            "kasten": [
              "Liedtexte sind keine Grammatikvorlage: Für Reim und Rhythmus wird Sprache gebogen, Wortstellung und Betonung können ungewöhnlich sein. Nimm Wörter und Wendungen mit, keine Regeln."
            ],
            "titel": "Gut zu wissen"
          }
        ]
      },
      {
        "h2": "So wird aus einem Lied eine Lektion",
        "inhalt": [
          {
            "nummern": [
              "**Erst nur hören.** Welche Wörter erkennst du?",
              "**Text lesen.** Suche den russischen Text und lies mit – ein gutes Training fürs Kyrillisch-Lesen.",
              "**Fünf Ausdrücke rauspicken.** Nicht alles übersetzen.",
              "**Mitsingen.** Erst mit Text, dann ohne – Singen ist Aussprachetraining.",
              "**Eine Woche dranbleiben.** Am Ende verstehst du das Lied ohne Text."
            ]
          }
        ]
      },
      {
        "h2": "Welche Musik für welches Niveau",
        "inhalt": [
          {
            "kopf": [
              "Niveau",
              "Probier",
              "Warum"
            ],
            "tabelle": [
              [
                "Anfänger",
                "Kinder- und Zeichentricklieder, etwa aus *Чебурашка* oder *Ну, погоди!*",
                "langsam, klar, einfache Wörter, viel Wiederholung"
              ],
              [
                "Grundstufe",
                "Klassiker zum Mitsingen wie *Катюша* oder Lieder aus sowjetischen Filmen",
                "bekannte Melodien, deutliche Aussprache"
              ],
              [
                "Mittelstufe",
                "Liedermacher wie Bulat Okudschawa, Pop und Rock der 80er und 90er",
                "reiche Sprache, Kulturwissen dazu"
              ],
              [
                "Fortgeschritten",
                "aktueller Rap und Indie",
                "schnell, Slang, Wortspiele"
              ]
            ]
          }
        ]
      },
      {
        "h2": "Lieder und Wortschatz verbinden",
        "inhalt": [
          "Lieder handeln von denselben Dingen wie dein Kurs: Liebe, Sehnsucht, Wetter, Nacht, Sommer. Die Liste [Gefühle auf Russisch](/vokabeln/gefuehle-auf-russisch/) passt zu erstaunlich vielen Refrains, [Wetter auf Russisch](/vokabeln/wetter-auf-russisch/) zu fast allen anderen. Mehr Hörmethoden stehen in [Russisch Hörverstehen verbessern](/ratgeber/russisch-hoerverstehen-verbessern/)."
        ]
      },
      {
        "h2": "Hörtraining mit Davaigo",
        "inhalt": [
          "Musik ist die Kür, Davaigo die Grundlage: über 4.000 Audios von Muttersprachlern, Dialoge in natürlichem Tempo, und mit **Katja** übst du das Sprechen. So erkennst du in Liedern immer mehr Wörter wieder."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Kann man mit Musik Russisch lernen?",
        "antwort": "Als Ergänzung sehr gut: für Wortschatz, Aussprache und Hörverstehen. Grammatik und Grundwortschatz lernst du besser strukturiert."
      },
      {
        "frage": "Welche russischen Lieder sind gut für Anfänger?",
        "antwort": "Kinder- und Zeichentricklieder und bekannte Klassiker wie *Катюша* – langsam, klar und mit einfachem Wortschatz."
      },
      {
        "frage": "Soll ich Liedtexte übersetzen?",
        "antwort": "Nicht Wort für Wort. Such dir fünf Ausdrücke aus, die dir gefallen, und lern sie mit Ton."
      }
    ],
    "weiter": [
      "russisch-hoerverstehen-verbessern",
      "russisch-lernen-mit-serien"
    ]
  },
  {
    "slug": "russische-schreibschrift",
    "ab": "2027-05-24",
    "datum": "2027-05-24",
    "cluster": "alphabet",
    "stichworte": [
      "Schreibschrift",
      "Handschrift",
      "kursiv"
    ],
    "emoji": "✍️",
    "lesezeit": 7,
    "seitentitel": "Russische Schreibschrift lesen und schreiben",
    "titel": "Russische Schreibschrift – so liest und schreibst du kyrillische Handschrift",
    "beschreibung": "Die russische Schreibschrift sieht anders aus als Druckschrift: welche Buchstaben sich stark unterscheiden (т, д, г, и), wie du Handschrift liest und ob du sie selbst lernen musst.",
    "anreisser": "Du kannst Kyrillisch lesen – und dann schreibt dir jemand eine Postkarte, und du erkennst kaum ein Wort. Die russische Schreibschrift (*пропись*) hat einige Buchstaben, die völlig anders aussehen. Mit diesem Überblick knackst du sie.",
    "abschnitte": [
      {
        "h2": "Warum es eine eigene Schreibschrift gibt",
        "inhalt": [
          "In Russland schreibt man von Hand fast immer in verbundener Schreibschrift – in der Schule, auf Formularen, in Glückwunschkarten. Auch die Kursivschrift in Büchern und manche Schilder lehnen sich daran an.",
          {
            "kasten": [
              "Lerne zuerst sicher die Druckschrift lesen. Die Schreibschrift baut darauf auf – siehe [Kyrillisch lernen](/ratgeber/kyrillisch-lernen/)."
            ],
            "titel": "Reihenfolge"
          }
        ]
      },
      {
        "h2": "Die Buchstaben, die sich stark unterscheiden",
        "inhalt": [
          {
            "kopf": [
              "Druck",
              "Schreibschrift sieht aus wie …",
              "Achtung"
            ],
            "tabelle": [
              [
                "*т*",
                "ein lateinisches *m*",
                "der häufigste Stolperstein"
              ],
              [
                "*д*",
                "ein *g* mit Schlaufe nach unten (oder *∂*)",
                "zwei Varianten üblich"
              ],
              [
                "*г*",
                "ein *s* oder umgedrehtes *z*",
                "rund statt eckig"
              ],
              [
                "*и*",
                "ein lateinisches *u*",
                "*й* = *u* mit Bogen"
              ],
              [
                "*п*",
                "ein lateinisches *n*",
                "nicht mit *и* verwechseln"
              ],
              [
                "*л, м*",
                "beginnen mit kleinem Haken unten",
                "immer mit Anstrich"
              ]
            ]
          },
          "Viele Russen setzen über *т* einen Strich und unter *ш* einen Strich, um sie von *m* und *и* zu unterscheiden."
        ]
      },
      {
        "h2": "So liest du Handschrift",
        "inhalt": [
          {
            "nummern": [
              "**Kurze, bekannte Wörter suchen**: *и, в, на, не, это* – sie geben dir Ankerpunkte.",
              "**Bogen zählen**: Bei *ш* sind es drei, bei *и* zwei, bei *т* (wie *m*) drei Bögen nach unten.",
              "**Den Kontext nutzen**: Glückwunschkarten haben feste Formeln, etwa *С днём рождения!*",
              "**Laut lesen**: Oft erkennt man das Wort erst am Klang."
            ]
          }
        ]
      },
      {
        "h2": "Musst du Schreibschrift selbst schreiben?",
        "inhalt": [
          "Für Reisen und Gespräche nicht. Wer aber mit Familie schreibt, in Russland lebt oder eine Prüfung ablegt, profitiert davon – und es geht schneller als Druckbuchstaben. Ein Kompromiss: Druckschrift schreiben, Schreibschrift lesen können."
        ]
      },
      {
        "h2": "Kyrillisch lernen mit Davaigo",
        "inhalt": [
          "Der **Lesekurs** in Davaigo bringt dir die kyrillischen Buchstaben Schritt für Schritt bei – mit Ton, Übungen und ersten Wörtern. Er ist komplett kostenlos und die beste Grundlage, um danach auch Handschrift zu entziffern."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Warum sieht das russische т in Schreibschrift wie m aus?",
        "antwort": "Die Schreibschrift hat sich aus schnellen, verbundenen Strichen entwickelt. Das kleine *т* wird als drei Bögen geschrieben – wie ein lateinisches *m*."
      },
      {
        "frage": "Muss ich russische Schreibschrift lernen?",
        "antwort": "Lesen können ist sehr nützlich, selbst schreiben nur, wenn du viel von Hand auf Russisch schreibst."
      },
      {
        "frage": "Wie lange dauert es, Schreibschrift lesen zu lernen?",
        "antwort": "Wer Druckschrift sicher liest, braucht meist nur ein paar Tage Übung für die abweichenden Buchstaben."
      }
    ],
    "weiter": [
      "kyrillisch-lernen",
      "russische-aussprache-betonung"
    ]
  },
  {
    "slug": "russische-namen-und-anrede",
    "ab": "2027-05-31",
    "datum": "2027-05-31",
    "cluster": "motivation",
    "stichworte": [
      "Vatersname",
      "Anrede",
      "russische Vornamen"
    ],
    "emoji": "🪪",
    "lesezeit": 7,
    "seitentitel": "Russische Namen und Anrede: Vatersname & Kosenamen",
    "titel": "Russische Namen und Anrede – Vatersname, Kosenamen, du und Sie",
    "beschreibung": "Wie spricht man Russen richtig an? Vorname, Vatersname und Familienname erklärt, warum aus Aleksandr „Sascha“ wird, und wann du ты oder вы sagst.",
    "anreisser": "Iwan Petrowitsch, Sascha, Mascha, Wowa: Russische Namen verwirren. Wer weiß, wie sie aufgebaut sind und wann man welche Form benutzt, macht im ersten Gespräch einen sehr guten Eindruck.",
    "abschnitte": [
      {
        "h2": "Drei Teile: Vorname, Vatersname, Familienname",
        "inhalt": [
          "Jeder Russe hat einen **Vornamen** (*имя*), einen **Vatersnamen** (*отчество*) und einen **Familiennamen** (*фамилия*): *Анна Сергеевна Иванова* – Anna, Tochter von Sergej, aus der Familie Iwanow.",
          {
            "kopf": [
              "Vater",
              "Sohn: -ович / -евич",
              "Tochter: -овна / -евна"
            ],
            "tabelle": [
              [
                "*Иван*",
                "*Иванович*",
                "*Ивановна*"
              ],
              [
                "*Сергей*",
                "*Сергеевич*",
                "*Сергеевна*"
              ],
              [
                "*Пётр*",
                "*Петрович*",
                "*Петровна*"
              ],
              [
                "*Никита*",
                "*Никитич*",
                "*Никитична*"
              ]
            ]
          },
          "Auch Familiennamen haben ein Geschlecht: *Иванов* (er), *Иванова* (sie); *Толстой*, *Толстая*."
        ]
      },
      {
        "h2": "Wann sagt man Vorname + Vatersname?",
        "inhalt": [
          "Die Kombination *Имя + Отчество* ist die respektvolle Anrede – für Lehrer, Vorgesetzte, ältere Menschen, die Schwiegereltern. *Анна Сергеевна, скажите, пожалуйста …*",
          {
            "kasten": [
              "„Herr“ und „Frau“ benutzt man im Alltag praktisch nicht. Statt *господин Иванов* sagt man *Иван Петрович*. Unter Kollegen und Jüngeren reicht oft der Vorname mit *вы*."
            ],
            "titel": "Kein „Herr Iwanow“"
          }
        ]
      },
      {
        "h2": "Kosenamen: aus Aleksandr wird Sascha",
        "inhalt": [
          {
            "kopf": [
              "Vorname",
              "Kurzform",
              "liebevoll"
            ],
            "tabelle": [
              [
                "*Александр / Александра*",
                "*Саша*",
                "*Сашенька*"
              ],
              [
                "*Мария*",
                "*Маша*",
                "*Машенька*"
              ],
              [
                "*Дмитрий*",
                "*Дима*",
                "*Димочка*"
              ],
              [
                "*Владимир*",
                "*Вова, Володя*",
                "*Вовочка*"
              ],
              [
                "*Екатерина*",
                "*Катя*",
                "*Катюша*"
              ],
              [
                "*Михаил*",
                "*Миша*",
                "*Мишенька*"
              ]
            ]
          },
          "Die Kurzform (*Саша*) ist unter Freunden normal. Formen auf *-енька, -очка* sind zärtlich – für Kinder, Partner, enge Freunde."
        ]
      },
      {
        "h2": "ты oder вы?",
        "inhalt": [
          {
            "liste": [
              "**вы**: Fremde, Ältere, Vorgesetzte, Kunden – und mehrere Personen.",
              "**ты**: Familie, Freunde, Kinder, Gleichaltrige in lockerer Runde.",
              "Den Wechsel bietet meist der Ältere an: *Давай на ты?* – Wollen wir uns duzen?"
            ]
          },
          "Die passenden Begrüßungen stehen in [Begrüßung auf Russisch](/vokabeln/begruessung-auf-russisch/), die Familienwörter in [Familie auf Russisch](/vokabeln/familie-auf-russisch/)."
        ]
      },
      {
        "h2": "Anrede üben mit Davaigo",
        "inhalt": [
          "In Davaigo lernst du die Anrede mit *ты* und *вы* von Anfang an in echten Dialogen. Mit **Katja** probierst du beides aus – und merkst schnell, welche Form wann passt."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Was ist ein Vatersname?",
        "antwort": "Der zweite Name nach dem Vornamen des Vaters: *Сергеевич* (Sohn von Sergej), *Сергеевна* (Tochter von Sergej)."
      },
      {
        "frage": "Wie spreche ich meine russische Schwiegermutter an?",
        "antwort": "Am Anfang mit Vorname und Vatersname und *вы*, etwa *Ольга Ивановна*. Ob ihr später zu *ты* wechselt, entscheidet meist sie."
      },
      {
        "frage": "Warum heißt Aleksandr „Sascha“?",
        "antwort": "*Саша* ist die übliche Kurzform von *Александр* und *Александра*. Fast jeder russische Vorname hat eine solche Kurzform."
      }
    ],
    "weiter": [
      "russisch-lernen-fuer-partner",
      "russisch-konversation-ueben"
    ]
  },
  // ============================================================ Juni
  {
    "slug": "russisch-im-restaurant",
    "ab": "2027-06-07",
    "datum": "2027-06-07",
    "cluster": "reise",
    "stichworte": [
      "Restaurant",
      "bestellen",
      "Speisekarte"
    ],
    "emoji": "🍽️",
    "lesezeit": 7,
    "seitentitel": "Russisch im Restaurant: Bestellen, Bezahlen, Trinkgeld",
    "titel": "Russisch im Restaurant – bestellen, bezahlen und was auf den Tisch kommt",
    "beschreibung": "Bestellen, Speisekarte, Rechnung und Trinkgeld auf Russisch: So läuft ein Restaurantbesuch ab – mit allen Sätzen, typischen Gerichten und kleinen Kulturtipps.",
    "anreisser": "Борщ, пельмени, блины – russische Speisekarten machen Appetit, wenn man sie lesen kann. Mit ein paar Sätzen bestellst du entspannt, fragst nach Empfehlungen und weißt, was beim Bezahlen üblich ist.",
    "abschnitte": [
      {
        "h2": "Ankommen und Platz finden",
        "inhalt": [
          {
            "kopf": [
              "Russisch",
              "Deutsch"
            ],
            "tabelle": [
              [
                "*Столик на двоих, пожалуйста.*",
                "Einen Tisch für zwei, bitte."
              ],
              [
                "*У вас есть свободный столик?*",
                "Haben Sie einen freien Tisch?"
              ],
              [
                "*Можно сесть у окна?*",
                "Können wir am Fenster sitzen?"
              ],
              [
                "*Меню, пожалуйста.*",
                "Die Speisekarte, bitte."
              ]
            ]
          },
          {
            "kasten": [
              "In vielen Restaurants gibt es mittags ein günstiges Mittagsmenü – *бизнес-ланч* oder *комплексный обед*: Suppe, Hauptgang, Getränk zum Festpreis."
            ],
            "titel": "Mittags sparen"
          }
        ]
      },
      {
        "h2": "Bestellen",
        "inhalt": [
          {
            "liste": [
              "**Я буду …** – Ich nehme …: *Я буду борщ.*",
              "**Мне, пожалуйста, …** – Für mich bitte …: *Мне, пожалуйста, чай.*",
              "**Что вы посоветуете?** – Was empfehlen Sie?",
              "**Без мяса / без лука** – ohne Fleisch / ohne Zwiebeln.",
              "**Ещё одно пиво, пожалуйста** – Noch ein Bier, bitte."
            ]
          },
          "Alle Wörter rund ums Essen findest du in [Im Restaurant auf Russisch](/vokabeln/im-restaurant-auf-russisch/), Obst und Gemüse in [Obst und Gemüse auf Russisch](/vokabeln/obst-und-gemuese-auf-russisch/)."
        ]
      },
      {
        "h2": "Was auf der Speisekarte steht",
        "inhalt": [
          {
            "kopf": [
              "Gericht",
              "Was es ist"
            ],
            "tabelle": [
              [
                "*борщ*",
                "Rote-Bete-Suppe, meist mit Schmand (*сметана*)"
              ],
              [
                "*пельмени*",
                "gefüllte Teigtaschen mit Fleisch"
              ],
              [
                "*вареники*",
                "Teigtaschen mit Kartoffel, Quark oder Kirschen"
              ],
              [
                "*блины*",
                "dünne Pfannkuchen, süß oder herzhaft"
              ],
              [
                "*салат оливье*",
                "Kartoffelsalat mit Erbsen, Ei und Gurke"
              ],
              [
                "*солянка*",
                "kräftige, säuerliche Suppe"
              ]
            ]
          }
        ]
      },
      {
        "h2": "Bezahlen und Trinkgeld",
        "inhalt": [
          "Die Rechnung bestellst du mit **Счёт, пожалуйста.** Mit Karte zahlen ist fast überall möglich: *Можно картой?* Getrennt zahlen heißt *раздельно*.",
          {
            "kasten": [
              "Rund 10 % Trinkgeld (*чаевые*) sind üblich, in einfachen Cafés rundet man auf. Oft legt man es einfach in die Rechnungsmappe."
            ],
            "titel": "Trinkgeld"
          }
        ]
      },
      {
        "h2": "Kleine Kulturtipps",
        "inhalt": [
          {
            "liste": [
              "Zum Anstoßen sagt man *За здоровье!* – häufiger aber einen kurzen Trinkspruch: *За нас! За встречу!*",
              "Brot gehört zu fast jeder Mahlzeit dazu.",
              "Zum Abschied vom Kellner: *Спасибо, было очень вкусно!*"
            ]
          },
          "Weitere Reisesätze stehen in [Russisch für den Urlaub](/ratgeber/russisch-fuer-den-urlaub/)."
        ]
      },
      {
        "h2": "Bestellen üben mit Davaigo",
        "inhalt": [
          "In Davaigo hörst du die Restaurantsätze in vertonten Dialogen und sprichst sie nach. Mit **Katja** spielst du das Gespräch mit dem Kellner frei durch, bis es sitzt."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Wie bestelle ich auf Russisch?",
        "antwort": "Mit *Я буду …* oder *Мне, пожалуйста, …*: *Я буду пельмени.*"
      },
      {
        "frage": "Wie frage ich nach der Rechnung?",
        "antwort": "*Счёт, пожалуйста.* Wenn du mit Karte zahlen willst: *Можно картой?*"
      },
      {
        "frage": "Gibt man in Russland Trinkgeld?",
        "antwort": "Ja, etwa 10 % im Restaurant; in Cafés rundet man auf."
      }
    ],
    "weiter": [
      "russisch-fuer-den-urlaub",
      "russischer-grundwortschatz"
    ]
  },
  {
    "slug": "russisch-kein-fortschritt",
    "ab": "2027-06-14",
    "datum": "2027-06-14",
    "cluster": "motivation",
    "stichworte": [
      "Plateau",
      "kein Fortschritt",
      "Mittelstufe"
    ],
    "emoji": "📈",
    "lesezeit": 7,
    "seitentitel": "Kein Fortschritt beim Russisch? So geht es weiter",
    "titel": "Kein Fortschritt mehr beim Russisch? So kommst du übers Plateau",
    "beschreibung": "Du lernst Russisch, kommst aber nicht mehr voran? Warum das Plateau entsteht, woran du es erkennst und sechs konkrete Wege, wieder Fortschritte zu machen.",
    "anreisser": "Erst das Alphabet, dann die ersten Sätze, die ersten Fälle – am Anfang geht es sichtbar voran. Irgendwann, oft zwischen A2 und B1, scheint alles stillzustehen. Das ist das Plateau – und es lässt sich überwinden.",
    "abschnitte": [
      {
        "h2": "Warum das Plateau entsteht",
        "inhalt": [
          "Beim Russischen kommt zwischen A2 und B1 viel zusammen: sechs Fälle im Plural, Aspekt, Bewegungsverben mit Vorsilben. Du lernst viel, siehst aber wenig Ergebnis, weil alles gleichzeitig reifen muss. Gleichzeitig kommst du im Alltag zurecht – und hörst auf, dich zu fordern.",
          {
            "kasten": [
              "Du verstehst Lehrbuchdialoge, aber keine echten Gespräche. Du sprichst, aber nur in sicheren Mustern. Die Endungen stimmen mal, mal nicht."
            ],
            "titel": "Typische Anzeichen"
          }
        ]
      },
      {
        "h2": "Sechs Wege aus dem Plateau",
        "inhalt": [
          {
            "nummern": [
              "**Echte Inhalte hören**: Serien, Podcasts, YouTube für Muttersprachler – Tipps in [Russisch lernen mit Podcasts](/ratgeber/russisch-lernen-mit-podcasts/).",
              "**Über neue Themen sprechen**: Arbeit, Pläne, Meinungen – nicht nur Familie und Hobbys.",
              "**Ganze Wendungen lernen**: *по-моему, кстати, в общем, на самом деле*.",
              "**Fälle gezielt üben**: [Dativ](/uebungen/russischer-dativ-uebung/), [Instrumental](/uebungen/instrumental-mit-s-uebung/), [Aspekt](/uebungen/russischer-aspekt-uebung/).",
              "**Dich aufnehmen**: einmal im Monat dieselbe Geschichte erzählen und vergleichen.",
              "**Lesen**: erst angepasste Texte, dann kurze Originale – Kurzgeschichten, Nachrichten, Liedtexte."
            ]
          }
        ]
      },
      {
        "h2": "Fortschritt anders messen",
        "inhalt": [
          "In der Mittelstufe zeigt sich Fortschritt in Fähigkeiten: ein Telefonat ohne Panik, eine Serienfolge mit russischen Untertiteln, eine Nachricht ohne Wörterbuch. Die Stufen dazu erklärt [Russisch-Niveaus A1 bis C2](/ratgeber/russisch-niveaus-a1-bis-c2/)."
        ]
      },
      {
        "h2": "Mit Davaigo übers Plateau",
        "inhalt": [
          "Davaigo baut die Mittelstufe in festen Schritten auf – Fälle, Aspekt und Bewegungsverben mit über 4.000 Audios. Mit **Katja** sprichst du frei über neue Themen und bekommst sofort Antwort. So wird aus Wissen wieder Können."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Warum mache ich beim Russisch keine Fortschritte mehr?",
        "antwort": "Meist das Plateau zwischen A2 und B1: Viele Regeln müssen gleichzeitig reifen. Das ist normal und vorübergehend."
      },
      {
        "frage": "Wie komme ich übers Plateau?",
        "antwort": "Mehr echtes Hören, freies Sprechen über neue Themen, ganze Wendungen und gezieltes Üben der Fälle."
      },
      {
        "frage": "Wie lange dauert das Plateau?",
        "antwort": "Mit bewussten Änderungen meist wenige Monate."
      }
    ],
    "weiter": [
      "russisch-konversation-ueben",
      "russisch-niveaus-a1-bis-c2"
    ]
  },
  {
    "slug": "russische-redewendungen",
    "ab": "2027-06-21",
    "datum": "2027-06-21",
    "cluster": "vokabeln",
    "stichworte": [
      "Redewendungen",
      "Sprichwörter",
      "Idiome"
    ],
    "emoji": "💬",
    "lesezeit": 7,
    "seitentitel": "Russische Redewendungen, die du wirklich hörst",
    "titel": "Russische Redewendungen, die du im Alltag wirklich hörst",
    "beschreibung": "Вешать лапшу на уши, ни пуха ни пера, когда рак на горе свистнет: 15 russische Redewendungen mit Bedeutung, Beispiel und deutschem Gegenstück.",
    "anreisser": "Russen lieben Redewendungen und Sprichwörter – im Gespräch, in Filmen, in Witzen. Wer ein paar davon kennt, versteht mehr zwischen den Zeilen und sorgt garantiert für ein Lächeln.",
    "abschnitte": [
      {
        "h2": "Die Klassiker",
        "inhalt": [
          {
            "kopf": [
              "Redewendung",
              "wörtlich",
              "bedeutet"
            ],
            "tabelle": [
              [
                "*вешать лапшу на уши*",
                "Nudeln auf die Ohren hängen",
                "jemandem einen Bären aufbinden"
              ],
              [
                "*ни пуха ни пера!*",
                "weder Flaum noch Feder",
                "Hals- und Beinbruch! (Antwort: *К чёрту!*)"
              ],
              [
                "*когда рак на горе свистнет*",
                "wenn der Krebs auf dem Berg pfeift",
                "wenn Ostern und Pfingsten auf einen Tag fallen"
              ],
              [
                "*бить баклуши*",
                "Holzklötze schlagen",
                "faulenzen"
              ],
              [
                "*как с гуся вода*",
                "wie Wasser von der Gans",
                "perlt ab, lässt kalt"
              ],
              [
                "*делать из мухи слона*",
                "aus einer Fliege einen Elefanten machen",
                "aus einer Mücke einen Elefanten machen"
              ],
              [
                "*медвежья услуга*",
                "Bärendienst",
                "Bärendienst"
              ],
              [
                "*не в своей тарелке*",
                "nicht auf seinem Teller",
                "sich unwohl fühlen"
              ]
            ]
          }
        ]
      },
      {
        "h2": "Kleine Wörter, große Wirkung",
        "inhalt": [
          {
            "kopf": [
              "Ausdruck",
              "Bedeutung"
            ],
            "tabelle": [
              [
                "*Ничего себе!*",
                "Wahnsinn! / Na so was!"
              ],
              [
                "*Да ладно!*",
                "Ach komm! / Echt jetzt?"
              ],
              [
                "*Без проблем.*",
                "Kein Problem."
              ],
              [
                "*Как бы …*",
                "irgendwie, sozusagen (Füllwort)"
              ],
              [
                "*Короче, …*",
                "Kurz gesagt, … (umgangssprachlich)"
              ],
              [
                "*Ну, …*",
                "Na ja, … / Also, …"
              ]
            ]
          },
          "Viele davon hörst du schon im ersten Smalltalk – Beispiele in [Smalltalk auf Russisch](/vokabeln/smalltalk-auf-russisch/)."
        ]
      },
      {
        "h2": "Sprichwörter, die jeder kennt",
        "inhalt": [
          {
            "liste": [
              "*Тише едешь – дальше будешь.* – Eile mit Weile.",
              "*Не имей сто рублей, а имей сто друзей.* – Freunde sind mehr wert als Geld.",
              "*Без труда не вытащишь и рыбку из пруда.* – Ohne Fleiß kein Preis.",
              "*Утро вечера мудренее.* – Morgen ist auch noch ein Tag / Darüber schlafen."
            ]
          }
        ]
      },
      {
        "h2": "So lernst du Redewendungen",
        "inhalt": [
          {
            "nummern": [
              "**Sammeln statt pauken**: Notier, was du in Serien und Liedern hörst – mehr dazu in [Russisch lernen mit Musik](/ratgeber/russisch-lernen-mit-musik/).",
              "**Mit Bild merken**: Nudeln auf den Ohren vergisst man nicht.",
              "**Sparsam benutzen**: Eine passende Redewendung wirkt besser als fünf erzwungene."
            ]
          }
        ]
      },
      {
        "h2": "Redewendungen hören mit Davaigo",
        "inhalt": [
          "In Davaigo begegnen dir typische Wendungen in vertonten Dialogen, und mit **Katja** probierst du sie im Gespräch aus – ohne Angst, danebenzuliegen."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Was bedeutet „вешать лапшу на уши“?",
        "antwort": "Jemandem einen Bären aufbinden – wörtlich „Nudeln auf die Ohren hängen“."
      },
      {
        "frage": "Was antwortet man auf „ни пуха ни пера“?",
        "antwort": "*К чёрту!* – das ist Tradition und bringt Glück."
      },
      {
        "frage": "Was heißt „Ничего себе!“?",
        "antwort": "Ausdruck von Staunen: Wahnsinn! Na so was!"
      }
    ],
    "weiter": [
      "russischer-grundwortschatz",
      "russische-vokabeln-lernen"
    ]
  },
  {
    "slug": "russische-zeiten-ueberblick",
    "ab": "2027-06-28",
    "datum": "2027-06-28",
    "cluster": "grammatik",
    "stichworte": [
      "Zeiten",
      "Zeitformen",
      "Vergangenheit",
      "Zukunft"
    ],
    "emoji": "⏳",
    "lesezeit": 8,
    "seitentitel": "Die russischen Zeiten im Überblick: nur drei",
    "titel": "Die russischen Zeiten im Überblick – warum drei reichen",
    "beschreibung": "Gegenwart, Vergangenheit, Zukunft: Das Russische hat nur drei Zeiten. Wie du sie bildest, wie der Aspekt sie ergänzt und welche Übungen dir weiterhelfen.",
    "anreisser": "Gute Nachricht für alle, die vor dem Spanischen oder Französischen mit seinen vielen Zeiten geflohen sind: Russisch hat nur drei. Die Feinheiten erledigt der Verbaspekt – und der ist logischer, als er aussieht.",
    "abschnitte": [
      {
        "h2": "Drei Zeiten, zwei Aspekte",
        "inhalt": [
          {
            "kopf": [
              "",
              "unvollendet (читать)",
              "vollendet (прочитать)"
            ],
            "tabelle": [
              [
                "Gegenwart",
                "*я читаю* – ich lese",
                "—"
              ],
              [
                "Vergangenheit",
                "*я читал* – ich las / habe gelesen",
                "*я прочитал* – ich habe (fertig) gelesen"
              ],
              [
                "Zukunft",
                "*я буду читать* – ich werde lesen",
                "*я прочитаю* – ich werde (fertig) lesen"
              ]
            ]
          },
          {
            "kasten": [
              "Vollendete Verben haben keine Gegenwart. Ihre „Präsensform“ ist automatisch Zukunft: *Я прочитаю книгу.* – Ich werde das Buch lesen."
            ],
            "titel": "Der wichtigste Trick"
          }
        ]
      },
      {
        "h2": "Die Gegenwart",
        "inhalt": [
          "Die Gegenwart bildest du mit den zwei Konjugationsmustern – erklärt in [Russische Verben konjugieren](/ratgeber/russische-verben-konjugieren/). Übungen: [Konjugation](/uebungen/russische-verben-konjugation-uebung/), [Verben auf -ить](/uebungen/russische-verben-auf-it-uebung/), [Verben mit -ся](/uebungen/russische-verben-mit-sja-uebung/)."
        ]
      },
      {
        "h2": "Die Vergangenheit",
        "inhalt": [
          "Infinitiv ohne *-ть* + **-л, -ла, -ло, -ли** – nach Geschlecht und Zahl, nicht nach Person: *он читал, она читала, они читали*. Unregelmäßig sind nur wenige: *идти → шёл, шла*; *мочь → мог, могла*. Übung: [russische Vergangenheit](/uebungen/russische-vergangenheit-uebung/)."
        ]
      },
      {
        "h2": "Die Zukunft",
        "inhalt": [
          {
            "liste": [
              "**Unvollendet**: *буду, будешь, будет …* + Infinitiv – *Я буду работать.* [Übung](/uebungen/russisch-zukunft-budu-uebung/)",
              "**Vollendet**: Präsensform des vollendeten Verbs – *Я позвоню завтра.*"
            ]
          },
          "Welcher Aspekt wann passt, erklärt [Der russische Verbaspekt](/ratgeber/russischer-verbaspekt/), üben kannst du ihn in der [Aspekt-Übung](/uebungen/russischer-aspekt-uebung/)."
        ]
      },
      {
        "h2": "Was das Deutsche anders macht",
        "inhalt": [
          "Russisch unterscheidet nicht zwischen „ich las“, „ich habe gelesen“ und „ich hatte gelesen“ – alles ist *я читал* oder *я прочитал*. Dafür musst du dich bei jedem Verb fragen: Geht es um den Vorgang oder das Ergebnis?"
        ]
      },
      {
        "h2": "Zeiten lernen mit Davaigo",
        "inhalt": [
          "Davaigo führt dich in 180 Lektionen von der Gegenwart über Vergangenheit und Zukunft bis zum Aspekt – mit vertonten Beispielsätzen statt Tabellen. Mit **Katja** erzählst du, was du gestern gemacht hast und morgen vorhast."
        ]
      }
    ],
    "faq": [
      {
        "frage": "Wie viele Zeiten hat das Russische?",
        "antwort": "Drei: Gegenwart, Vergangenheit und Zukunft. Feinheiten drückt der Verbaspekt aus."
      },
      {
        "frage": "Wie bildet man die russische Vergangenheit?",
        "antwort": "Infinitiv ohne *-ть* + *-л, -ла, -ло, -ли*: *читать → читал, читала*."
      },
      {
        "frage": "Warum haben vollendete Verben keine Gegenwart?",
        "antwort": "Weil sie ein abgeschlossenes Ergebnis ausdrücken – ihre Präsensform bezeichnet deshalb die Zukunft."
      }
    ],
    "weiter": [
      "russischer-verbaspekt",
      "russische-verben-konjugieren"
    ]
  },
]
