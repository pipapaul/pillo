# Pillo 4.1

Tagesplan für Supplemente. Eine Datei, keine Abhängigkeiten, offline nutzbar, alle Daten
auf dem Gerät.

## Start

`index.html` lokal öffnen oder den Ordner auf einen statischen Hoster laden
(GitHub Pages, Netlify, Vercel, klassischer Webspace). Für die Installation auf dem
Homescreen und für den Service Worker muss die Seite über HTTPS laufen.

Benötigte Dateien:

```
index.html
service-worker.js
manifest.webmanifest
assets/icon-192.png
assets/icon-512.png
assets/favicon.png
```

`assets/mascot.png` wird nicht mehr gebraucht. Das Maskottchen steckt jetzt als SVG in
`index.html` und zeichnet sich aus denselben Farbwerten wie der Rest der App.

## Aufbau

Ein Screen mit zwei Modi, dazu ein Sheet für die Einstellungen. Der Umschalter Tag/Woche
sitzt oben rechts, die gewählte Ansicht bleibt gespeichert.

Die Tagesansicht zeigt einen Tag als Zeitachse: Uhrzeiten links, Einträge rechts,
dazwischen eine durchgehende Linie. Bei heutigem Datum liegt eine Jetzt-Marke an der
richtigen Stelle zwischen den Slots; vergangene Slots sind zurückgenommen, überfällige
Einträge tragen die Marke „fällig“.

Mit den Pfeilen im Kopf oder den Pfeiltasten wechselst du den Tag, in der Wochenansicht
die Woche. Vergangene Tage lassen sich nachtragen, künftige Tage sind Vorschau und nicht
abhakbar. Der 30-Tage-Streifen zeigt die Quote je Tag und dient zugleich als
Sprungnavigation.

Verlauf, Plan und Heute sind damit dieselbe Ansicht — die frühere Drei-Tab-Navigation
entfällt.

## Wochenübersicht

Eine Matrix: Zeilen sind die Supplemente, Spalten die sieben Wochentage, ein Punkt ist
eine Einnahme. Mehrere Einnahmen am selben Tag stehen als mehrere Punkte nebeneinander,
ab vier als Punkt mit Zahl. Die Punkte tragen die Farbe des Supplements, damit sich die
Zeilen beim Befüllen einer Wochenbox auseinanderhalten lassen.

Unter der Matrix steht die Summe je Wochentag und darunter die Gesamtzahl der Einheiten
in der Woche — das sind die Zahlen, die man beim Vorsortieren braucht. Ein Tipp auf einen
Wochentag öffnet ihn in der Tagesansicht.

Die Wochenansicht zeigt den Plan, nicht den Abhakstand; den trägt die Zeile im Kopf.

## Das Maskottchen

Die Kapsel links neben dem Schriftzug ist zugleich Wortmarke und Statusanzeige. Sie zeigt
den Stand des angezeigten Zeitraums auf zwei Wegen: sie füllt sich von links mit dem
Anteil, der genommen ist, und wird bei 100 % vollflächig; und ihr Gesicht schläft in der
Vorschau und an leeren Tagen, blickt normal bei offenen Einträgen, reißt die Augen auf,
sobald etwas überfällig ist, und lächelt am Ende.

Antippen lässt sie nicken und blendet den genauen Stand als kurze Meldung ein.
Zwischendurch blinzelt sie; bei aktiviertem `prefers-reduced-motion` unterbleibt das.

## Was sich gegenüber Version 2 geändert hat

Funktion:

- Zeitbezug in der Tagesansicht: Jetzt-Marke, vergangene Slots gedimmt, „fällig“ für
  überfällige Einträge
- beliebiger Tag statt nur heute, damit Nachtragen möglich ist
- Verlauf mit Quote je Tag über 30 Tage
- Wochenübersicht als Matrix zum Vorsortieren, mit Summen je Wochentag
- Export und Import als JSON, inklusive Nachzügler-Status und Einstellungen
- Undo für Löschen, Import und Abhaken statt Bestätigungsdialogen
- neue Einträge entstehen erst beim Speichern, nicht schon beim Anlegen
- Tageswechsel um Mitternacht und die Jetzt-Marke werden im laufenden Betrieb nachgezogen
- Update-Hinweis, wenn eine neue Version im Cache liegt

Daten:

- ein Schlüssel für den Verlauf (`pillo.v3.log`) statt eines Schlüssels pro Erledigung
- Bestand aus Version 2 wird beim ersten Start automatisch übernommen, inklusive der
  bereits abgehakten Tage

Bedienung und Barrierefreiheit:

- Abhaken als `role="checkbox"` mit `aria-checked`, Trefferfläche 44 px
- sichtbarer Tastaturfokus, Escape schließt Editor und Sheet, Fokus wandert zurück
- Größen in `rem`, damit die Schriftgröße des Systems greift
- Dark Mode, `prefers-reduced-motion`, Statusmeldungen über `aria-live`
- Kontraste durchgehend über 4,5:1

Gestaltung:

- Dekoration entfernt; Farbe trägt jetzt Information statt Zierde
- Maskottchen als Wortmarke und Zustandsanzeige im Kopf statt als statisches PNG
- Instrument Sans für Text, IBM Plex Mono für alle Zahlen und Zeiten
- flache Risofarben statt Verläufe und Schatten, keine magischen Offsets im Layout

## Stil und Ansicht

Zwei unabhängige Einstellungen, beide werden gespeichert.

Stil bestimmt Form und Lautstärke:

- Arcade — NES-Logik. Gesättigte Volltöne, 3 px Kontur an allem, harte Schatten,
  Pixelschrift, Viren in den Kontrollfeldern, Bildschirmblitz und Banner beim vollen Tag.
- Riso — flacher Druck. Gedeckte Farben, Haarlinien statt Rahmen, keine Schatten,
  Monoschrift für Zahlen, schlichte Kästchen statt Viren, kein Banner.

Ansicht bestimmt hell oder dunkel: Tag, Nacht oder Auto. Auto folgt dem Gerät — wer sein
Telefon dauerhaft auf Dunkel stehen hat, bekam vorher nie die helle Variante zu sehen.

Beide Achsen lassen sich frei kombinieren, es gibt also vier Erscheinungsbilder. Die
Statusleiste des Systems übernimmt jeweils die tatsächliche Papierfarbe.

Technisch liegt der Unterschied fast vollständig in Token: Rahmenstärke, Schattenversatz,
Radien, Schriftfamilien, Größen und Mischungsanteile. Der Riso-Stil überschreibt diese
Werte und ergänzt rund fünfzig Regeln für die strukturellen Abweichungen. Beide Stile
teilen sich dasselbe Markup und dieselbe Logik.

## Farbsystem

Beschrieben ist hier der Arcade-Stil; Riso benutzt dieselbe Systematik mit gedeckten
Farben und ohne Konturen.

Die Palette folgt der NES-Logik: gesättigte Volltöne, jedes Element mit durchgehender
Kontur von 3 px, harte Schatten ohne Weichzeichner, kein einziger Verlauf. Dazu eine
Pixelschrift für alle kurzen Beschriftungen und Zahlen (Press Start 2P) und eine fette
Grotesk für die Namen. Jede Farbe hat eine Aufgabe, keine ist Dekoration.

- Supplemente tragen je eine der sieben Farben, sichtbar als zweifarbige Kapsel in der
  Tagesliste, in der Wochenmatrix und in den Einstellungen
- die Uhrzeit auf der Zeitachse ist nach Tageszeit getönt: Morgen gelb, Mittag orange,
  Nachmittag türkis, Abend violett, Nacht blau
- der Fortschrittsbalken ist eine Reihe von Strichen, einer je Einnahme; genommene
  wachsen auf volle Höhe und nehmen die Farbe ihres Supplements an
- der 30-Tage-Streifen färbt vollständige Tage grün, teilweise erledigte gelb
- Pink markiert ausschließlich das Jetzt, Orange das Überfällige, Blau das Anklickbare,
  Rot nur das Löschen
- das Häkchen füllt sich mit einer hellen Tönung der Supplementfarbe, damit der Haken
  darin auf jeder Farbe lesbar bleibt
- eine erledigte Zeile bekommt dieselbe Farbe als Hintergrundtönung und einen 8 px
  breiten Balken auf der Zeitachse; die Achse füllt sich also über den Tag

Der Zustand hängt nie allein an der Farbe: offene und genommene Striche unterscheiden
sich zusätzlich in der Höhe, überfällige Einträge tragen ein Wort, und jeder Wert steht
auch als Zahl im Kopf. Alle Text-Hintergrund-Paare liegen in beiden Modi über 4,5:1.

## Viren

Nur im Arcade-Stil. Jede offene Einnahme ist ein Virus im Kontrollfeld, gezeichnet in der Farbe des
Supplements, mit wippender Leerlaufbewegung. Abhaken räumt das Feld: der Virus
verschwindet, das Feld füllt sich mit der Farbe und zeigt einen fetten Haken. Was noch zu
tun ist, sieht man damit an den Gegnern, die noch auf dem Feld stehen.

## Animationen beim Abhaken

Das Vokabular kommt aus Dr. Mario: Aufblinken vor dem Verschwinden, fallende Kapseln,
Vierteldrehungen, Pixelfunken, Kettenreaktionen. Timings laufen in Stufen statt in
weichen Kurven — das Ruckeln gehört zum Stil.

Beim Abhaken spielt eine von fünf Varianten, zufällig gewählt und nie zweimal
hintereinander dieselbe:

- clear — die Kapsel blinkt dreimal, verschwindet für einen Frame und kommt zurück
- drop — sie fällt von oben herein und staucht beim Aufsetzen
- spin — vier Vierteldrehungen, wie der Drehknopf im Spiel
- flip — zwei Umdrehungen um die Querachse
- jitter — NES-Rütteln nach links und rechts, dann ein Aufblitzen

Gespielt wird sie auf einer eigenen Ebene über der gesamten App: eine große Kapsel,
mittig, gut die halbe Bildschirmbreite, mit doppelt so vielen Pixelfunken, die weit
auseinanderfliegen, und einem kurzen Farbschleier in der Farbe des Supplements. Nach
720 ms räumt sich die Ebene selbst ab; sie nimmt keine Klicks entgegen, man kann also
während der Animation weiter abhaken — der nächste Haken übernimmt die Bühne sofort.

In der Zeile läuft parallel dieselbe Variante in klein, dazu der Zeilenblitz. Das
Vibrationsmuster wechselt mit der Variante. Im Fortschrittsbalken fällt das neu gefüllte
Segment von oben ein.

Im Riso-Stil ist die Bühne ein Drittel so groß, ohne Schlagschatten und ohne
Farbschleier.

Beim Abhaken fegt zusätzlich ein Farbblitz vom Haken nach links über die Zeile und
verklingt in die bleibende Tönung.

Zwei Ereignisse darüber hinaus: ist ein ganzer Zeitslot abgehakt, blitzt der Uhrzeit-Chip
sechsmal magenta — die Kettenreaktion. Ist der Tag vollständig, hüpft die Kapsel im Kopf,
der Bildschirm blitzt grün auf, und ein Banner „TAG GESCHAFFT“ fällt ein. Bildschirmblitz
und Banner bleiben dem Arcade-Stil vorbehalten; im Riso-Stil laufen dieselben
Kapselanimationen, nur kleiner und ohne Konturen.

Das Abwählen wird nicht gefeiert, es setzt nur zurück. Bei aktiviertem
`prefers-reduced-motion` entfallen sämtliche Animationen und Funken; die App bleibt
vollständig bedienbar.

## Nachzügler

Nicht tägliche Einnahmen sind es wert, nachgetragen zu werden — eine Wochendosis holt man
nach, die Tablette von gestern Abend meist nicht mehr. Die App behandelt beide Fälle
verschieden.

Wochen- und Intervalleinnahmen, deren letzter Termin vor heute weder abgehakt noch
ausgelassen wurde, erscheinen als Karte über der Tagesliste: „Verpasst“, darunter die
Zahl der nicht abgehakten Einnahmen. Je Supplement eine Zeile mit Wochentag, Datum und
Uhrzeit des verpassten Termins, dazu zwei Knöpfe:

- Nachholen — trägt den verpassten Termin als genommen nach. Bei Intervalleinnahmen fragt
  die App vorher, ob das Intervall angepasst werden soll (siehe unten).
- Auslassen — markiert den verpassten Termin als ausgelassen

Beides ist rückgängig zu machen. Die Karte erscheint nur in der Tagesansicht und nur am
heutigen Datum; der Rückblick reicht 30 Tage.

Angeboten wird nur der letzte Termin vor heute, und nur solange der nächste Termin noch
nicht erreicht ist. Ist heute wieder Fälligkeitstag, entfällt die Karte: dann gilt die
heutige Einnahme, nachholen wäre eine doppelte Dosis. Ältere offene Termine erscheinen
nie, weil nach ihnen schon ein weiterer Termin lag.

Tägliche Einnahmen bekommen stattdessen nur einen Hinweis am heutigen Eintrag:
„gestern nicht abgehakt“. Kein Knopf, keine Aktion — er verschwindet von selbst.

Einträge merken sich ihr Anlagedatum. Eine frische Installation oder ein neu angelegtes
Supplement zeigt deshalb keine Nachzügler aus der Zeit davor. Für Einträge aus der Zeit
vor diesem Feld wird das Datum aus dem ersten Tag des Verlaufs abgeleitet und einmalig
festgeschrieben.

## Intervall nach dem Nachholen

Beim Nachholen einer Intervalleinnahme erscheint die Rückfrage „Intervall anpassen?“,
darunter der nächste Termin mit und ohne Anpassung:

- Anpassen — die Einnahme wird auf heute gebucht, der Rhythmus zählt ab heute neu. Wer D3
  alle fünf Tage nimmt und zwei Tage zu spät dran ist, hat danach wieder fünf volle Tage
  bis zum nächsten Mal.
- Nicht anpassen — die Einnahme zählt für den verpassten Termin, der ursprüngliche Takt
  bleibt stehen.

Escape oder ein Tipp neben das Fenster bricht ab, ohne etwas einzutragen. Würde die
Anpassung am nächsten Termin nichts ändern, entfällt die Frage. Wochentagseinnahmen
werden ohne Rückfrage nachgetragen.

Technisch wird der Anker nicht überschrieben, sondern eine Verschiebung mit Datum
gespeichert. Tage vor der Verschiebung rechnen weiter mit dem alten Anker, der Verlauf
bleibt also stimmig. Ein im Editor geändertes Startdatum ersetzt Anker und
Verschiebungen.

## Absichtlich nicht enthalten

- Erinnerungen und Push: die App ist zum Nachsehen gedacht
- Cloud-Sync und Konten: Speicherung nur lokal, Sicherung über den JSON-Export
- Einnahmehinweise zu Tageszeit oder Wechselwirkungen

## Grenzen der lokalen Speicherung

`localStorage` gehört zum Browserprofil. Browserdaten löschen, Profil zurücksetzen oder
die PWA deinstallieren löscht auch den Verlauf. iOS räumt Daten von Websites nach
längerer Nichtnutzung auf; als installierte PWA ist das seltener, aber nicht
ausgeschlossen. Deshalb der Export.
