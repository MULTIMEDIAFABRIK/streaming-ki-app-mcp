# Connect your MCP client

[Deutsch](../de/verbinden.md)

Endpoint: `https://streaming-app.multimediafabrik.com/api/mcp` (Streamable HTTP, POST, stateless)

You can connect in two ways:

- **Sign in (OAuth), recommended.** Add only the URL. Your client opens a browser window, you sign in to the Streaming KI APP and approve the permissions. No key to copy. Works in Claude (web, desktop, Claude Code), ChatGPT and Codex.
- **API key.** For Cursor, scripts and clients without OAuth: a key from **MCP keys** in the app, sent as `Authorization: Bearer <key>` or `X-Api-Key: <key>`. All snippets name only the environment variable `STREAMING_APP_API_KEY`; the key itself never appears in a file.

## Sign in with OAuth

**Claude (claude.ai, Claude Desktop):** Settings, Connectors, *Add custom connector*, paste `https://streaming-app.multimediafabrik.com/api/mcp`, then *Connect* and sign in.

**ChatGPT:** Settings, Connectors (developer mode), add a connector with the URL above and sign in.

**Claude Code:**

```bash
claude mcp add --transport http streaming-app https://streaming-app.multimediafabrik.com/api/mcp
```

Then run `/mcp` in a session, pick `streaming-app` and choose *Authenticate*.

**Codex:**

```bash
codex mcp add streaming-app --url https://streaming-app.multimediafabrik.com/api/mcp
codex mcp login streaming-app
```

Uploading files from your shell (`publish_asset`) still uses `STREAMING_APP_API_KEY`, because the upload command runs outside the AI client. Set the key once if you want your agent to upload.

## API key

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

Installs the MCP server and the four skills. On first use, run `/mcp` and choose *Authenticate* to sign in. Update later with `claude plugin marketplace update multimediafabrik`.

## Claude Code with an API key (command)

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

Cursor uses the API key.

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

## Codex with an API key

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
| 401 `invalid_token` | Key missing, mistyped or revoked, or the sign-in expired. Check the variable in the shell that starts the client, or sign in again (`/mcp` in Claude Code). |
| 403 from a browser-based client | Browser origins are blocked by default (DNS rebinding protection). Use a desktop or CLI client. |
| 429 | Rate limit. Limits per minute are listed at `/api/mcp/info`. |
| Tools missing after plugin install | Start a new session or run `/reload-plugins`. Run `/mcp` and authenticate `streaming-app`. |

No account yet? [Request a 30-day trial](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=docs&utm_campaign=connect).
