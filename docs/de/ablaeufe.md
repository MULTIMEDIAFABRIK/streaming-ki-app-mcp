# Abläufe und Aufträge

[English](../en/workflows.md)

Der [Hauptskill](../../plugins/streaming-ki-app/skills/using-streaming-ki-app/SKILL.md) enthält alle Abläufe. Die [Tour](../../plugins/streaming-ki-app/skills/using-streaming-ki-app/references/de.md) startet nur auf „Zeig mir, was du kannst“ oder eine ähnliche Bitte. Sie zeigt dir dein Konto, eine Filmszene mit belegter Sprungzeit, eine Markenprüfung und eine Sammlung. Dabei ändert sich nichts.

## Kundentermin vorbereiten

> „Zeig mir die Szene, in der man die LED-Wand vor vollem Publikum sieht.“

Der Agent prüft mit `list_libraries` deine Rechte und sucht nach dem Motiv. Für die Inhaltssuche (aktuell `search_content`) gilt die aktuelle Toolbeschreibung. Du bekommst einen Ergebnissatz, höchstens fünf Treffer als Liste und einen nächsten Schritt. Fehlt eine belegte Sprungzeit, sagt dir der Agent das.

> „Prüf die Broschüre und leg sie mit dem ausgewählten Film in eine neue private Sammlung. Zeig mir die Sammlung.“

Der Agent prüft die Marke, legt die Sammlung privat an und prüft den Inhalt. Du siehst den Film mit Sprungzeit und die Broschüre. Nur Menschen geben in der App frei und veröffentlichen.

## 1. Aktuelle Version eines Dokuments finden

> „Such unser aktuelles Hotel-TV-Datenblatt als PDF und gib mir den Link.“

`search_content` → `get_item` → Antwort mit dem festen Link. Der Link bleibt gleich, auch wenn später eine neue Version kommt.

## 2. Neue Version hochladen, ohne Links zu brechen

> „Ersetz das PDF ‚Preisliste 2027‘ durch ./preisliste.pdf.“

Wähle die vorhandene Datei in der App und lade eine neue Version hoch. Bei einem vorbereiteten Upload führst nur du den Befehl aus. Bestätige danach die Übertragung. Schlüssel bleiben außerhalb des Chats.

## 3. Design gegen die Marke prüfen

> „Prüf ./flyer.pdf gegen unsere Marke.“

Datei wählen, Marke mit `get_brand` lesen und mit `check_asset_against_brand` prüfen. Du siehst zuerst den wichtigsten Befund mit einer konkreten Korrektur.

## 4. Social-Post-Serie aus einer Tabelle

> „Mach aus den fünf Posts in ./posts.csv Instagram-Bilder in unserer Marke. Zuerst einen Probelauf.“

Marke und Vorlage auswählen, Probelauf prüfen und Fehler korrigieren. Die Ergebnisse bleiben Entwürfe.

## 5. Paket für Kunden

> „Leg alle aktuellen Hotel-TV-PDFs und -Videos in eine Sammlung ‚Hotel TV, Vertrieb‘ und erstell ein ZIP.“

Prüf die Auswahl. Der Agent ergänzt fehlende Dateien in der gewünschten privaten Sammlung oder legt sie privat an. Er prüft das ZIP, bevor du den Link bekommst.

## 6. Newsletter-Entwurf

> „Bereite einen Newsletter-Entwurf zu unserer neuen LED-Wand mit den drei neuesten Fotos vor.“

Der Agent liest die Marke, wählt passende Bausteine und zeigt dir den Entwurf. Er verschickt niemals Newsletter.

## 7. Einbettungs-Code für eine Webseite

> „Gib mir den Einbettungs-Code für unser neuestes Produktvideo.“

`search_content` → `get_item` → iframe-Code aus [einbetten.md](einbetten.md).
