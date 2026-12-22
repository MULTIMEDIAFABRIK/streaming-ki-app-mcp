# Changelog

## 1.2.1 (2026-12-22)

- Subtitles: the placeholder is now a guide for the Subtitles tab in the web app (SRT check, language, replace). A person saves the file. No tool changes subtitles.
- Main skill: separate entries for subtitles and for images, print PDFs and datasheets.

## 1.2.0 (2026-12-18)

- Expanded `using-streaming-ki-app` with an optional tour, a customer meeting workflow and six references including German prompts.
- Kept the other three skills as compatibility pointers for one release.
- Documented private collections, user-run uploads, human publication and draft-only newsletters. The SRT workflow remains inactive pending a fix.
- Added validation of stable tool names in skills and references and tightened the description length check.
- README: animated demo of the library (videos, PDFs, images, web pages, versions)

## 1.1.0 (2026-12-11)

- README (English and German): new section with the product video, the 4-page overview PDF and app screenshots
- No changes to the plugin, skills or connection settings

## 1.0.2 (2026-12-11)

- Upload skill: the agent no longer runs upload commands itself. It points to the upload in the web app or shows the prepared command for the user to run
- Using skill: code mode clarified (runs in the server sandbox)

## 1.0.1 (2026-12-11)

- Sign-in with OAuth is now the recommended way to connect (Claude, ChatGPT, Claude Code, Codex)
- Plugin connects without a header and signs in through `/mcp`
- API key stays available for Cursor, scripts and file uploads from the shell
- `server.json`: API key header is optional

## 1.0.0 (2026-12-11)

- Claude Code plugin `streaming-ki-app` with marketplace `multimediafabrik`
- Four Agent Skills: using, upload, brand check, customer package
- Agent Plugins manifest and MCP declaration
- MCP Registry metadata (`server.json`)
- Connection guides for Claude Code, Cursor, Codex and generic clients in English and German
