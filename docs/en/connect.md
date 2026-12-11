# Connect your MCP client

[Deutsch](../de/verbinden.md)

Endpoint: `https://streaming-app.multimediafabrik.com/api/mcp` (Streamable HTTP, POST, stateless)

Authentication: an API key from **MCP keys** in the app, sent as `Authorization: Bearer <key>` or `X-Api-Key: <key>`. All snippets name only the environment variable `STREAMING_APP_API_KEY`; the key itself never appears in a file.

```bash
export STREAMING_APP_API_KEY="<paste your key here>"      # macOS, Linux
```
```powershell
$env:STREAMING_APP_API_KEY = "<paste your key here>"     # Windows PowerShell
```

## Claude Code plugin (recommended)

```bash
claude plugin marketplace add MULTIMEDIAFABRIK/streaming-ki-app-mcp
claude plugin install streaming-ki-app@multimediafabrik
```

Installs the MCP server and the four skills. Update later with `claude plugin marketplace update multimediafabrik`.

## Claude Code (command)

```bash
claude mcp add --transport http streaming-app https://streaming-app.multimediafabrik.com/api/mcp --header 'Authorization: Bearer ${STREAMING_APP_API_KEY}'
```

The single quotes keep the variable name in the stored configuration; Claude Code reads the key when it connects.

## Claude Code (.mcp.json in your project)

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

`.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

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

`~/.codex/config.toml` (or `.codex/config.toml` in a trusted project):

```toml
[mcp_servers.streaming-app]
url = "https://streaming-app.multimediafabrik.com/api/mcp"
bearer_token_env_var = "STREAMING_APP_API_KEY"
```

## Other clients

Any client with remote HTTP servers and custom headers:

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

Use your client's own syntax for environment variables. The [Agent Plugins](https://agent-plugins.org) manifest in `plugins/streaming-ki-app/` declares the server URL; authentication is handled by your client.

## Skills without the plugin

Copy `plugins/streaming-ki-app/skills/*` into your agent's skills folder, for example `~/.claude/skills/` for Claude Code.

## Check the connection

Ask your agent: *"Call list_libraries and tell me which permissions my key has."*

## Troubleshooting

| Symptom | Cause |
|---|---|
| 401 `invalid_token` | Key missing, mistyped or revoked. Check the variable in the shell that starts the client. |
| 403 from a browser-based client | Browser origins are blocked by default (DNS rebinding protection). Use a desktop or CLI client. |
| 429 | Rate limit. Limits per minute are listed at `/api/mcp/info`. |
| Tools missing after plugin install | Start a new session or run `/reload-plugins`. Check that `STREAMING_APP_API_KEY` is set. |

No account yet? [Request a 30-day trial](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=docs&utm_campaign=connect).
