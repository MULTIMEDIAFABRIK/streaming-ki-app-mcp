# FAQ

[Deutsch](../de/faq.md)

**Is the Streaming KI APP open source?**
No. The platform is a hosted service. This repository contains the plugin, the skills, configurations and documentation under the MIT license.

**Can I host it myself?**
No. You use it as a service with your own libraries, brands and keys.

**Which AI clients work?**
Every client that supports remote MCP servers over Streamable HTTP. Claude (web, desktop, Claude Code), ChatGPT and Codex sign in with OAuth; Cursor and other clients use an API key in a header.

**What does the agent see?**
Only the libraries and permissions of the key or the sign-in. It never reaches more than its owner can.

**Can the agent delete or publish things on its own?**
Approvals are human-only in the web app. Deleting needs the `delete` permission and a two-step confirmation. Grant `delete` rarely.

**Where do I report a bug in this guide?**
Open an issue in this repository. Product questions go to the [request form](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=faq).

**How do I get an account?**
[Request a 30-day trial](https://www.multimediafabrik.com/funnel/streaming-ki-app-anfrage/?utm_source=github&utm_medium=faq&utm_campaign=trial) or a demo, online or in Koblach.
