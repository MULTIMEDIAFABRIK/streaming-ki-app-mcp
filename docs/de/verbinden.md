# MCP-Client verbinden

[English](../en/connect.md)

Endpunkt: `https://streaming-app.multimediafabrik.com/api/mcp` (Streamable HTTP, POST, zustandslos)

Es gibt zwei Wege:

- **Anmelden (OAuth), empfohlen.** Du trägst nur die Adresse ein. Dein Client öffnet ein Browserfenster, du meldest dich bei der Streaming KI APP an und bestätigst die Rechte. Kein Schlüssel zum Kopieren. Geht in Claude (Web, Desktop, Claude Code), ChatGPT und Codex.
- **API-Schlüssel.** Für Cursor, Skripte und Clients ohne OAuth: ein Schlüssel aus **MCP keys** in der App, gesendet als `Authorization: Bearer <Schlüssel>` oder `X-Api-Key: <Schlüssel>`. Alle Beispiele nennen nur die Umgebungsvariable `STREAMING_APP_API_KEY`. Der Schlüssel selbst steht nie in einer Datei.

## Mit OAuth anmelden

**Claude (claude.ai, Claude Desktop):** Einstellungen, Konnektoren, *Benutzerdefinierten Konnektor hinzufügen*, `https://streaming-app.multimediafabrik.com/api/mcp` einfügen, dann *Verbinden* und anmelden.

**ChatGPT:** Einstellungen, Konnektoren (Entwicklermodus), Konnektor mit der Adresse oben anlegen und anmelden.

**Claude Code:**

```bash
claude mcp add --transport http streaming-app https://streaming-app.multimediafabrik.com/api/mcp
```

Dann in einer Sitzung `/mcp` ausführen, `streaming-app` wählen und *Authenticate* anklicken.

**Codex:**

```bash
codex mcp add streaming-app --url https://streaming-app.multimediafabrik.com/api/mcp
codex mcp login streaming-app
```

Dateien aus deiner Shell hochladen (`publish_asset`) braucht weiterhin `STREAMING_APP_API_KEY`, weil der Upload-Befehl außerhalb des KI-Clients läuft. Setz den Schlüssel einmal, wenn dein Agent hochladen soll.

## API-Schlüssel

```bash
export STREAMING_APP_API_KEY="<hier deinen Schlüssel einfügen>"      # macOS, Linux
```
```powershell
$env:STREAMING_APP_API_KEY = "<hier deinen Schlüssel einfügen>"     # Windows PowerShell
```

## Claude-Code-Plugin (empfohlen)

```bash
claude plugin marketplace add MULTIMEDIAFABRIK/streaming-ki-app-mcp
claude plugin install streaming-ki-app@multimediafabrik
```

Richtet den MCP-Server und die vier Skills ein. Beim ersten Start `/mcp` ausführen und mit *Authenticate* anmelden. Später aktualisieren mit `claude plugin marketplace update multimediafabrik`.

## Claude Code mit API-Schlüssel (Befehl)

```bash
claude mcp add --transport http streaming-app https://streaming-app.multimediafabrik.com/api/mcp --header 'Authorization: Bearer ${STREAMING_APP_API_KEY}'
```

Die einfachen Anführungszeichen halten den Variablennamen in der gespeicherten Einstellung. Claude Code liest den Schlüssel erst beim Verbinden.

## Claude Code (.mcp.json im Projekt)

```json
{
  "mcpServers": {
    "streaming-app": {
      "type": "http",
      "url": "https://streaming-app.multimediafabrik.com/api/mcp",
      "headers": { "Authorization": "Bearer ${STREAMING_APP_API_KEY}" }
    }
  }
}
```

## Cursor

Cursor nutzt den API-Schlüssel.

`.cursor/mcp.json` (Projekt) oder `~/.cursor/mcp.json` (global):

```json
{
  "mcpServers": {
    "streaming-app": {
      "url": "https://streaming-app.multimediafabrik.com/api/mcp",
      "headers": { "Authorization": "Bearer ${env:STREAMING_APP_API_KEY}" }
    }
  }
}
```

## Codex mit API-Schlüssel

`~/.codex/config.toml` (oder `.codex/config.toml` in einem vertrauenswürdigen Projekt):

```toml
[mcp_servers.streaming-app]
url = "https://streaming-app.multimediafabrik.com/api/mcp"
bearer_token_env_var = "STREAMING_APP_API_KEY"
```

## Andere Clients

Jeder Client mit Remote-HTTP-Servern und eigenen Headern:

```json
{
  "mcpServers": {
    "streaming-app": {
      "url": "https://streaming-app.multimediafabrik.com/api/mcp",
      "headers": { "Authorization": "Bearer ${STREAMING_APP_API_KEY}" }
    }
  }
}
```

Nimm die Schreibweise deines Clients für Umgebungsvariablen. Das [Agent-Plugins](https://agent-plugins.org)-Manifest in `plugins/streaming-ki-app/` nennt die Server-Adresse, die Anmeldung übernimmt dein Client.

## Skills ohne Plugin

Kopier `plugins/streaming-ki-app/skills/*` in den Skill-Ordner deines Agenten, bei Claude Code zum Beispiel `~/.claude/skills/`.

## Verbindung prüfen

Frag deinen Agenten: *„Ruf list_libraries auf und sag mir, welche Rechte mein Schlüssel hat.“*

## Fehlersuche

| Meldung | Ursache |
|---|---|
| 401 `invalid_token` | Schlüssel fehlt, ist falsch oder widerrufen, oder die Anmeldung ist abgelaufen. Prüf die Variable in der Shell, die den Client startet, oder melde dich neu an (`/mcp` in Claude Code). |
| 403 bei einem Client im Browser | Browser-Herkünfte sind standardmäßig gesperrt (Schutz gegen DNS-Rebinding). Nimm einen Desktop- oder Kommandozeilen-Client. |
| 429 | Aufruf-Grenze erreicht. Die Grenzen pro Minute stehen unter `/api/mcp/info`. |
| Tools fehlen nach der Plugin-Installation | Neue Sitzung starten oder `/reload-plugins` ausführen. `/mcp` ausführen und `streaming-app` anmelden. |

Noch kein Konto? [30 Tage testen](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=docs&utm_campaign=verbinden).
