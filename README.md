<p align="center">
  <img src="assets/social-preview.png" alt="Streaming KI APP: connect your AI agent to your company's media library" width="100%">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.de.md">Deutsch</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-1F2730"></a>
  <a href="https://modelcontextprotocol.io"><img alt="MCP: Streamable HTTP" src="https://img.shields.io/badge/MCP-Streamable%20HTTP-1F2730"></a>
  <a href="#claude-code-plugin-one-command"><img alt="Claude Code plugin" src="https://img.shields.io/badge/Claude%20Code-plugin-1F2730"></a>
  <a href="plugins/streaming-ki-app/skills"><img alt="Agent Skills: 4" src="https://img.shields.io/badge/Agent%20Skills-4-1F2730"></a>
  <a href="https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=badge&utm_campaign=mcp"><img alt="30-day trial" src="https://img.shields.io/badge/30--day%20trial-request-E30613"></a>
</p>

# Streaming KI APP for AI agents

**Connect Claude Code, Cursor, Codex or any MCP client to your company's media library.**
Videos, images, PDFs and web pages in one place, every file versioned, searchable by meaning and checked against your brand.

> The file changes, the link stays, and everything appears in your brand.

This repository contains everything an AI agent needs to work with the Streaming KI APP: a Claude Code plugin, four Agent Skills, ready-to-copy configurations for other clients and a listing for the MCP Registry. The Streaming KI APP itself is a hosted service by MULTIMEDIAFABRIK from Koblach, Austria.

**[Request a 30-day trial](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=readme&utm_campaign=mcp)** · **[Book a demo, online or in Koblach](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=readme&utm_campaign=demo)**

---

## See it

<p align="center"><img src="assets/demo.gif" alt="Demo: switching between videos, PDFs, images and web pages, and the version list of a video" width="100%"></p>
<p align="center"><sub>Video, PDF, image and web page items in one library, with versions that keep the link.</sub></p>

<p align="center">
  <a href="https://streaming-app.multimediafabrik.com/delivery/f1557f7a-6abe-40a5-86fa-2c3008c67ff4"><img src="https://vz-89de0fc0-5fa.b-cdn.net/298a8c63-2ecd-4908-bf58-1ac4b8f5aa22/thumbnail_e12c3e4e.jpg" alt="Product video: Streaming KI APP in 1:45 minutes" width="48%"></a>
  <a href="https://streaming-app.multimediafabrik.com/asset/72923d96-e981-44cf-ba40-47814c234674"><img src="https://stream.multimediafabrik.com/241164/72923d96-e981-44cf-ba40-47814c234674/13/thumbs/thumb-b3d25dd0-b054-46dc-bec1-af51b9dfddd3.webp" alt="Product overview PDF, 4 pages" width="48%"></a>
</p>
<p align="center"><sub><a href="https://streaming-app.multimediafabrik.com/delivery/f1557f7a-6abe-40a5-86fa-2c3008c67ff4">Watch the product video (1:45)</a> · <a href="https://streaming-app.multimediafabrik.com/asset/72923d96-e981-44cf-ba40-47814c234674">Read the 4-page overview (PDF)</a></sub></p>

The library: videos, images, PDFs and web pages in one place, with versions and tags.

<p align="center"><img src="assets/screenshots/library-grid.jpg" alt="Library view with videos, versions, tags and collections" width="100%"></p>

The brand guidelines page: logos, colors, fonts and tone that your agent checks drafts against.

<p align="center"><img src="assets/screenshots/brand-guidelines-logos.jpg" alt="Brand guidelines page with logo variants and download buttons" width="100%"></p>

Every file keeps its versions. Upload a new one, pick which version is active, and the public link stays the same.

<p align="center"><img src="assets/screenshots/versions-active-link.jpg" alt="Version list of a PDF with the active version marked and a New version button" width="100%"></p>

PDFs, videos, images and web pages open in a detail view with description, tags and the original file.

<p align="center"><img src="assets/screenshots/pdf-detail.jpg" alt="PDF detail view with page preview, description and tags" width="100%"></p>

---

## Why teams use it

| Problem | With the Streaming KI APP and your agent |
|---|---|
| Five versions of the same datasheet in mails, drives and websites | One asset, one link. Upload a new version and every place shows it. |
| "Where is the current product video?" | Ask your agent. Search works by meaning, even inside PDFs and video transcripts. |
| Designs that drift away from the brand | Every image or PDF can be checked against colors, fonts, logo and wording rules. |
| Social posts and flyers take hours | Your agent renders drafts in your brand. A person approves them in the app. |
| Sending material to customers | Collections with ZIP download and an optional lead form show you who downloaded what. |

## What your agent can do

- **Find** any asset by meaning, including text inside PDFs, transcripts and web pages
- **Upload** files or new versions while every shared link keeps working
- **Check** images and PDFs against your brand before they go out
- **Render** social posts, ads, presentations, flyers and posters as drafts in your brand
- **Prepare** newsletters as drafts in your brand
- **Organize** collections and folders and build ZIP packages for customers
- **Never** approve or delete on its own: approvals stay with people, deleting takes two confirmed steps

## Quick start

You need an account ([30-day trial](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=readme&utm_campaign=quickstart)). Connecting is a sign-in (OAuth): no key to copy.

### Claude or ChatGPT (no install)

Add a custom connector with the URL `https://streaming-app.multimediafabrik.com/api/mcp` and sign in.

### Claude Code plugin (one command)

```bash
claude plugin marketplace add MULTIMEDIAFABRIK/streaming-ki-app-mcp
claude plugin install streaming-ki-app@multimediafabrik
```

This adds the MCP server and the four skills. Run `/mcp`, choose *Authenticate* for `streaming-app` and sign in. Then try: *"List my libraries and show me the newest PDFs."*

### Claude Code without the plugin

```bash
claude mcp add --transport http streaming-app https://streaming-app.multimediafabrik.com/api/mcp
```

### Cursor, Codex, scripts and other clients

Codex signs in with OAuth too. Cursor and scripts use an API key from **MCP keys** in the app. Ready-to-copy configurations: [docs/en/connect.md](docs/en/connect.md).

## Included skills

| Skill | Use it for |
|---|---|
| [`using-streaming-ki-app`](plugins/streaming-ki-app/skills/using-streaming-ki-app/SKILL.md) | Concepts, golden rules, search and orientation |
| [`streaming-ki-app-upload`](plugins/streaming-ki-app/skills/streaming-ki-app-upload/SKILL.md) | Uploading files and new versions without breaking links |
| [`streaming-ki-app-brand-check`](plugins/streaming-ki-app/skills/streaming-ki-app-brand-check/SKILL.md) | Brand checks and brand-safe drafts of posts, flyers and newsletters |
| [`streaming-ki-app-customer-package`](plugins/streaming-ki-app/skills/streaming-ki-app-customer-package/SKILL.md) | Collections and ZIP packages for customers |

Agents that read Agent Skills (`SKILL.md`) can use them without the plugin: copy the folders into the agent's skills directory.

## Example prompts

- *"Replace the price list PDF with ./pricelist-2027.pdf and keep the link."*
- *"Check ./flyer.pdf against our brand and list what to fix."*
- *"Render these five posts from ./posts.csv as Instagram images in our brand. Dry run first."*
- *"Put all current hotel TV PDFs and videos into a collection for our sales team and create a ZIP."*
- *"Find the video where we explain the room control and give me the embed code."*

More: [docs/en/workflows.md](docs/en/workflows.md).

## Documentation

| Topic | English | Deutsch |
|---|---|---|
| Connect clients | [connect.md](docs/en/connect.md) | [verbinden.md](docs/de/verbinden.md) |
| Permissions and tools | [permissions-and-tools.md](docs/en/permissions-and-tools.md) | [rechte-und-tools.md](docs/de/rechte-und-tools.md) |
| Workflows and prompts | [workflows.md](docs/en/workflows.md) | [ablaeufe.md](docs/de/ablaeufe.md) |
| Embed on websites | [embed.md](docs/en/embed.md) | [einbetten.md](docs/de/einbetten.md) |
| FAQ | [faq.md](docs/en/faq.md) | [faq.md](docs/de/faq.md) |

The live, machine-readable list of tools, scopes and limits is at `https://streaming-app.multimediafabrik.com/api/mcp/info`.

## Security

- Keys are shown once, can be limited to single libraries and revoked at any time.
- Every call is logged with tool, status and duration, never with arguments or content.
- Content from your libraries is marked as untrusted data in tool results.
- Deleting needs the `delete` permission plus a short-lived, single-use confirmation.
- This repository contains no server code and no secrets. It only describes how to connect.

Report security issues privately: [SECURITY.md](SECURITY.md).

## About MULTIMEDIAFABRIK

Media technology and digital agency from Koblach, Vorarlberg, Austria. We plan and install media technology and build AI products for companies.
[multimediafabrik.com](https://www.multimediafabrik.com/?utm_source=github&utm_medium=readme) · [Request a demo](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=readme&utm_campaign=about)

## License

Plugin, skills, configurations and documentation in this repository: [MIT](LICENSE).
"Streaming KI APP" and "MULTIMEDIAFABRIK" are trademarks and are not licensed, see [TRADEMARK.md](TRADEMARK.md). The platform itself is a hosted service and not part of this repository.
