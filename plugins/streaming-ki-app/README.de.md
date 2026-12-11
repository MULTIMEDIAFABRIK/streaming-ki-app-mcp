# Plugin: streaming-ki-app

[English](README.md)

Verbindet KI-Agenten über den gehosteten MCP-Server unter `https://streaming-app.multimediafabrik.com/api/mcp` mit der Streaming KI APP. Das Plugin enthält keinen Server-Code und keine Geheimnisse.

| Datei | Zweck |
|---|---|
| `.claude-plugin/plugin.json` | Plugin-Manifest für Claude Code |
| `.mcp.json` | MCP-Server für Claude Code, Schlüssel aus `STREAMING_APP_API_KEY` |
| `plugin.json` | [Agent-Plugins](https://agent-plugins.org)-Manifest |
| `mcp.json` | MCP-Angabe nach Agent Plugins (nur Adresse, die Anmeldung macht dein Client) |
| `skills/` | Vier Agent Skills |

Installation mit Claude Code:

```bash
claude plugin marketplace add MULTIMEDIAFABRIK/streaming-ki-app-mcp
claude plugin install streaming-ki-app@multimediafabrik
```

Das Plugin verbindet sich nur mit `streaming-app.multimediafabrik.com`. Lesende, schreibende und löschende Tools wirken auf die Bibliotheken, die dein Schlüssel erlaubt. Fang deshalb mit einem Schlüssel an, der nur `read` hat.
