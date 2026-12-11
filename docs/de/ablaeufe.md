# Abläufe und Aufträge

[English](../en/workflows.md)

Jedes Beispiel zeigt einen Auftrag und die Reihenfolge der Tools, die ein sauber arbeitender Agent nimmt. Die Skills im Plugin bringen ihm genau diese Abläufe bei.

## 1. Aktuelle Version eines Dokuments finden

> „Such unser aktuelles Hotel-TV-Datenblatt als PDF und gib mir den Link.“

`search_content` → `get_item` → Antwort mit dem festen Link. Der Link bleibt gleich, auch wenn später eine neue Version kommt.

## 2. Neue Version hochladen, ohne Links zu brechen

> „Ersetz das PDF ‚Preisliste 2027‘ durch ./preisliste.pdf.“

`search_content` → `publish_asset` (prepare, `id` des bestehenden Eintrags, Dateiname, MIME-Typ, Größe) → zurückgegebenen Befehl ausführen → `publish_asset` (finish, Marken-Check).

## 3. Design gegen die Marke prüfen

> „Prüf ./flyer.pdf gegen unsere Marke.“

Hochladen oder Asset wählen → `check_asset_against_brand` → Befunde nach Schwere: Farben, Schriften, Wortwahl, Seitenzahl.

## 4. Social-Post-Serie aus einer Tabelle

> „Mach aus den fünf Posts in ./posts.csv Instagram-Bilder in unserer Marke. Zuerst einen Probelauf.“

`get_brand` → `list_layout_templates` → `render_layout_series` mit `dryRun: true` → Befunde beheben → erstellen → jedes Ergebnis wartet auf Freigabe in der App.

## 5. Paket für Kunden

> „Leg alle aktuellen Hotel-TV-PDFs und -Videos in eine Sammlung ‚Hotel TV, Vertrieb‘ und erstell ein ZIP.“

`search_content` → `create_collection` → `add_items_to_collection` → `create_collection_zip` → `get_zip_job`.

## 6. Newsletter-Entwurf

> „Bereite einen Newsletter-Entwurf zu unserer neuen LED-Wand mit den drei neuesten Fotos vor.“

`get_brand` → `list_newsletter_blocks` → `render_newsletter` → `submit_for_review`. Freigeben macht ein Mensch in der App.

## 7. Einbettungs-Code für eine Webseite

> „Gib mir den Einbettungs-Code für unser neuestes Produktvideo.“

`search_content` → `get_item` → iframe-Code aus [einbetten.md](einbetten.md).
