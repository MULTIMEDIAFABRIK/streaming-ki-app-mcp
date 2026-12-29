# Rechte und Tools

[English](../en/permissions-and-tools.md)

Ein Schlüssel kann nie mehr als sein Besitzer. Jeder Schlüssel ist zusätzlich durch die Rolle im Konto und die Rechte je Bibliothek begrenzt. Die aktuelle Liste mit allen Grenzen steht unter `/api/mcp/info`, diese Seite ist eine Übersicht.

| Recht | Was es erlaubt | Beispiele für Tools |
|---|---|---|
| `read` (immer an) | Suchen, auflisten, lesen und prüfen, ohne etwas zu ändern | `search_content`, `list_items`, `get_item`, `list_collections`, `get_brand`, `check_asset_against_brand`, `check_layout` |
| `create` | Neue Einträge und Entwürfe | `create_item`, `render_layout`, `render_layout_series`, `create_print_pdf`, `render_newsletter`, `submit_for_review` |
| `update` | Neue Versionen, Metadaten, Tags, Veröffentlichen | `publish_asset`, `replace_item_file`, `update_item`, `set_item_tags` |
| `collections` | Sammlungen, Ordner, ZIP-Pakete | `create_collection`, `add_items_to_collection`, `create_collection_folder`, `delete_collection_folder`, `create_collection_zip` |
| `delete` | Papierkorb und Wiederherstellen, mit Bestätigung in zwei Schritten | `request_delete`, `confirm_delete`, `restore_items` |
| `brand_draft` | Marken-Entwürfe anlegen und vorschlagen | `create_brand`, `propose_brand_draft` |
| `brand_manage` | Markenschriften hochladen, Marken-Assets und Bibliotheken verknüpfen | `upload_brand_font`, `link_brand_asset`, `assign_brand_library` |
| `newsletter_push` | Nach Freigabe durch einen Menschen eine inaktive Newsletter-Vorlage in Brevo anlegen; verschickt nie Mails | `push_newsletter_to_brevo` |

## Collections und Ordner löschen

- **Ordner:** `delete_collection_folder` braucht das Recht `collections`. Der Ordner wird sofort gelöscht, ohne zweiten Schritt. Die Collections darin bleiben erhalten und liegen danach in keinem Ordner.
- **Collection:** `request_delete` mit `libraryId` und `collectionId` aufrufen, die Zusammenfassung zeigen und nach dem Ja des Menschen `confirm_delete` mit dem Token aufrufen. Die Collection liegt dann 180 Tage im Papierkorb. Ihre Einträge bleiben in der Bibliothek. `restore_items` holt sie zurück.
- **Nur mit API-Schlüssel:** `request_delete` und `confirm_delete` brauchen das Recht `delete`. Die Anmeldung per OAuth vergibt es nie. Nimm dafür einen API-Schlüssel aus **MCP keys** mit dem Recht `delete`.

## Code-Modus

`search` findet Tools, `docs` liefert die TypeScript-Beschreibungen, und `execute` führt einen kurzen TypeScript-Ablauf in einer abgeschotteten Umgebung aus. Innere Aufrufe laufen mit denselben Rechten, Grenzen und Protokollen wie direkte Aufrufe. Löschende Tools gibt es im Code-Modus nicht. `search` zeigt sie trotzdem an, mit dem Hinweis, sie direkt aufzurufen.

## Was kein Tool kann

- Eine Markenversion, ein Layout, einen Newsletter oder ein Datenblatt freigeben. Freigaben machen Menschen in der App.
- Mails verschicken.
- Schriftdateien oder Schrift-Links auslesen oder Schriften löschen. Hochladen geht mit `upload_brand_font`, nachdem ein Mensch die Schriftlizenz bestätigt hat.
- Über die Bibliotheken hinausgehen, auf die ein Schlüssel beschränkt ist.

## Empfohlene Schlüssel

| Einsatz | Rechte |
|---|---|
| Recherche- und Such-Assistent | `read` |
| Agent fürs Content-Team | `read`, `create`, `update`, `collections` |
| Marke mit einem Agenten einrichten | `read`, `brand_draft` |
| Aufräum-Agent (selten) | `delete` nur für die Zeit dazunehmen, in der du es brauchst |
