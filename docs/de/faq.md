# Häufige Fragen

[English](../en/faq.md)

**Ist die Streaming KI APP Open Source?**
Nein. Die Plattform ist ein gehosteter Dienst. In diesem Repo stehen Plugin, Skills, Einstellungen und Doku unter der MIT-Lizenz.

**Kann ich sie selbst betreiben?**
Nein. Du nutzt sie als Dienst mit deinen eigenen Bibliotheken, Marken und Schlüsseln.

**Welche KI-Clients funktionieren?**
Jeder Client, der Remote-MCP-Server über Streamable HTTP kann. Claude (Web, Desktop, Claude Code), ChatGPT und Codex melden sich per OAuth an, Cursor und andere Clients nutzen einen API-Schlüssel im Header.

**Was sieht der Agent?**
Nur die Bibliotheken und Rechte des Schlüssels oder der Anmeldung. Nie mehr als sein Besitzer.

**Kann der Agent selbst löschen oder freigeben?**
Freigaben macht nur ein Mensch in der App. Löschen braucht das Recht `delete` und eine Bestätigung in zwei Schritten. Die Anmeldung per OAuth enthält `delete` nie, das geht nur mit einem API-Schlüssel. Vergib `delete` selten. Ausnahme ist `delete_collection_folder`: Es braucht nur `collections`, hat keinen zweiten Schritt und behält die Collections. Siehe [Rechte und Tools](rechte-und-tools.md#collections-und-ordner-löschen).

**Wo melde ich einen Fehler in dieser Anleitung?**
Mach ein Issue in diesem Repo auf. Fragen zum Produkt gehen über das [Anfrage-Formular](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=faq-de).

**Wie bekomme ich ein Konto?**
[30 Tage testen](https://apps.multimediafabrik.com/testen?utm_source=github&utm_medium=faq-de&utm_campaign=trial) oder eine Vorführung anfragen, online oder in Koblach.
