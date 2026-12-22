# Fire Trail Allgäu – Website

Nuxt 3 + Bulma 1. Startseite als Gabel zu den beiden Orten (`pages/index.vue`, Layout `gabel` aus dem Layer), dazu die Unterseiten
`pages/nesselwang/*` und `pages/immenstadt/*`. Deren Layouts (`layouts/nesselwang.vue`, `layouts/immenstadt.vue`) enthalten nur,
was je Ort anders ist (Bild, Button, Partner). Das Gemeinsame steht in `components/OrtLayout.vue`, das auf `CompetitionsLayout` aus dem Layer aufsetzt.
Dev-Server nur über Docker: `docker compose up app` → Port 5900. Kein npm/node auf dem Host.
Gerüst und Bausteine kommen aus dem [Competitions-Layer](https://github.com/steffkes/competitions-layer/tree/competitions-template)
(Branch `competitions-template`), Anleitung in dessen README. Liegt er lokal unter `layers/competitions-layer`,
gilt dessen Stand und nicht der von GitHub (siehe `nuxt.config.ts`).

Das Vorschaubild `public/og.jpg` entsteht nach den Vorgaben im README des Layers, Abschnitt „Vorschaubild“.
Die Unterseiten der Orte (`public/nesselwang/og.jpg`, `public/immenstadt/og.jpg`) nutzen die Variante Ort.
Ausnahme ist das bestehende Bild der Startseite: beide Orte nebeneinander, Logo oben.

## Grundregeln fürs Bauen

1. **Komponente vor Eigenbau.** Was auf mehr als einer Seite vorkommt, ist eine Komponente in `components/` –
   Unterschiede laufen über Props, nicht über kopiertes Markup. Vor neuem Markup erst nachsehen, was es schon gibt:
   im Projekt, im Layer und in den Schwesterseiten (vor allem Eskalation Frankfurt). Passt etwas fast, die Komponente
   um eine Prop erweitern statt eine zweite Version zu bauen.
2. **Bulma vor eigenem CSS.** Wofür Bulma etwas mitbringt (columns, grid, level, tags, notification, image, button,
   Abstände, Text- und Farb-Helfer …), wird Bulma genommen. Eigenes CSS nur, wo Bulma nichts hat – dann `scoped`
   in der Komponente. Akzentfarbe über `--bulma-primary`, nicht als fester Farbwert.
3. **Daten an einer Stelle.** Angaben zur ganzen Serie stehen in `event.js`, die der Orte in `event-nesselwang.js`
   und `event-immenstadt.js` (Datum, Ort, Preise unter `offers`, sobald sie feststehen). Seiten holen sie über `composables/useEvent.js`
   und rechnen nichts selbst nach. Die Navigation der Orte steht in `components/OrtLayout.vue`.
   Die Tabs für den Ortswechsel stehen in `app.config.ts` (`hero.tabs`).
4. **Texte** folgen dem Styleguide `../../eskalation-frankfurt/styleguide-kommunikation.md`.

## Komponenten

Keine zentrale Liste – die veraltet. Jede Komponente beschreibt sich selbst im Kommentar ganz oben
in der Datei: wofür sie da ist und welche Props sie nimmt. Wer eine Komponente ändert, hält diesen
Kopf mit aktuell; neue Komponenten bekommen ihn von Anfang an. Ältere Komponenten haben ihn noch nicht,
dann stehen die Props in `defineProps`.

Vor neuem Markup die Köpfe aller Komponenten lesen, z.B.:

```bash
head -6 components/*.vue components/*/*.vue
```
