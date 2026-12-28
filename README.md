# PrayerTracker-Docs

Die Webseite zu **Prayer Tracker** — einer iOS-App, mit der du die fünf täglichen Gebete verfolgst.

**→ [abduelhamit01.github.io/PrayerTracker-Docs](https://abduelhamit01.github.io/PrayerTracker-Docs/)**

| Seite | Deutsch | English |
|---|---|---|
| Startseite | [/de/](https://abduelhamit01.github.io/PrayerTracker-Docs/de/) | [/](https://abduelhamit01.github.io/PrayerTracker-Docs/) |
| Support | [/de/support.html](https://abduelhamit01.github.io/PrayerTracker-Docs/de/support.html) | [/support.html](https://abduelhamit01.github.io/PrayerTracker-Docs/support.html) |
| Datenschutz | [/privacy.html#deutsch](https://abduelhamit01.github.io/PrayerTracker-Docs/privacy.html#deutsch) | [/privacy.html](https://abduelhamit01.github.io/PrayerTracker-Docs/privacy.html) |

Die App gibt es kostenlos im [App Store](https://apps.apple.com/us/app/prayer-tracker-track-prayers/id6758096588).

## Fehler melden & Fragen

Der Quellcode der App liegt in einem privaten Repository — **dieses Repo hier ist die öffentliche Anlaufstelle**. Bug-Reports und Feature-Wünsche gehören also in die [Issues dieses Repos](https://github.com/Abduelhamit01/PrayerTracker-Docs/issues).

Hilfreich für einen Bug-Report: iPhone-Modell, iOS-Version, App-Version und was genau passiert ist. Lieber per Mail? [abduelhamit.o@protonmail.com](mailto:abduelhamit.o@protonmail.com)

## Aufbau

Statisches HTML und CSS, kein Framework und kein Build-Step. Ausgeliefert über GitHub Pages aus `main` / `/ (root)`.

```
index.html · support.html · privacy.html    Englisch
de/index.html · de/support.html             Deutsch
style.css                                   gemeinsames Stylesheet
film.js                                     Titelfilm abspielen und anhalten
fonts/                                      Plus Jakarta Sans für Überschriften (OFL)
images/                                     Icon, Titelfilm, Bilder der App (de-, en-), App-Store-Badges
.nojekyll                                   schaltet Jekyll-Verarbeitung ab
```

Deutsch und Englisch liegen als getrennte Dateien statt als Umschaltung per JavaScript — mehr Dateien, dafür keine Logik und saubere URLs. Dark Mode läuft über `prefers-color-scheme`, das Layout ist ab 768px einspaltig.

Zum lokalen Ansehen genügt ein beliebiger statischer Server:

```bash
python3 -m http.server 8000
```

## Lizenz & Quellen

Die App-Store-Badges unter `images/` gehören Apple und unterliegen deren [Marketing-Richtlinien](https://developer.apple.com/app-store/marketing/guidelines/). Die Gebetszeiten in der App stammen von [Diyanet İşleri Başkanlığı — AwqatSalah](https://awqatsalah.diyanet.gov.tr).
