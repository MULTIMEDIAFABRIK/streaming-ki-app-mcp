# Plugin: streaming-ki-app

[Deutsch](README.de.md)

Connects AI agents to the Streaming KI APP through its hosted MCP server at `https://streaming-app.multimediafabrik.com/api/mcp`. This plugin contains no server code and no secrets.

| File | Purpose |
|---|---|
| `.claude-plugin/plugin.json` | Claude Code plugin manifest |
| `.mcp.json` | MCP server for Claude Code, key read from `STREAMING_APP_API_KEY` |
| `plugin.json` | [Agent Plugins](https://agent-plugins.org) manifest |
| `mcp.json` | Agent Plugins MCP declaration (URL only; your client handles authentication) |
| `skills/` | Four Agent Skills |

Install with Claude Code:

```bash
claude plugin marketplace add MULTIMEDIAFABRIK/streaming-ki-app-mcp
claude plugin install streaming-ki-app@multimediafabrik
```

The plugin connects only to `streaming-app.multimediafabrik.com`. Read, write and delete tools act on the libraries your key allows, so start with a key that has `read` only.
