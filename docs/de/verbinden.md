# MCP-Client verbinden

[English](../en/connect.md)

Endpunkt: `https://streaming-app.multimediafabrik.com/api/mcp` (Streamable HTTP, POST, zustandslos)

Anmeldung: ein Schlüssel aus **MCP keys** in der App, gesendet als `Authorization: Bearer <Schlüssel>` oder `X-Api-Key: <Schlüssel>`. Alle Beispiele nennen nur die Umgebungsvariable `STREAMING_APP_API_KEY`. Der Schlüssel selbst steht nie in einer Datei.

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

Richtet den MCP-Server und die vier Skills ein. Später aktualisieren mit `claude plugin marketplace update multimediafabrik`.

## Claude Code (Befehl)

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

## Codex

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
| 401 `invalid_token` | Schlüssel fehlt, ist falsch oder widerrufen. Prüf die Variable in der Shell, die den Client startet. |
| 403 bei einem Client im Browser | Browser-Herkünfte sind standardmäßig gesperrt (Schutz gegen DNS-Rebinding). Nimm einen Desktop- oder Kommandozeilen-Client. |
| 429 | Aufruf-Grenze erreicht. Die Grenzen pro Minute stehen unter `/api/mcp/info`. |
| Tools fehlen nach der Plugin-Installation | Neue Sitzung starten oder `/reload-plugins` ausführen. Prüf, ob `STREAMING_APP_API_KEY` gesetzt ist. |

Noch kein Konto? [30 Tage testen](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=docs&utm_campaign=verbinden).
