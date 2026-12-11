---
name: streaming-ki-app-upload
description: Use when the user wants to upload a file (video, image, PDF or HTML page) to the Streaming KI APP or replace an existing file with a new version without breaking its links.
---

# Upload or replace a file

File bytes never travel through a tool call. The server returns a ready-to-run command that uploads the file with the user's key from `STREAMING_APP_API_KEY`. This applies even when the client itself is signed in with OAuth: the command runs in the user's shell. If the variable is not set, tell the user to create a key under **MCP keys** in the app and set it; never ask them to paste the key into the chat.

## Steps

1. **Check for an existing asset.** `search_content` with the topic and type, then `get_item` on likely matches. If one fits, this is a new version: use its `id`.
2. **Read the local file.** Exact file name and size in bytes. For a video you also need a title (new video) and a thumbnail.
3. **Prepare.** `publish_asset` with `action: "prepare"`, `type` (`video`, `image`, `pdf`, `website`), exactly one of `libraryId` (new item) or `id` (new version), and `file`:
   - image, pdf, website: `fileName`, `mimeType`, `size`
   - video: `fileName` and `thumbnail`; a new video also takes `title`
   - optional `shell`: `bash` or `powershell`
4. **Run the command.** Replace the path placeholder with the real absolute path and run it in the user's shell.
5. **Finish.** `publish_asset` with `action: "finish"`, the `id`, plus `title`, `description`, `tags`, `collectionIds`. For images and PDFs add `brandCheck` so the result is checked against the brand.
6. **Confirm.** Videos stay `processing` for a while; check with `get_item` or `get_upload_status`. Report the stable link.

## When something is refused

Read the `hint` in errors such as `INVALID_INPUT` or `MIME_KIND_MISMATCH` and correct the input. Do not retry the same call unchanged.

## Naming

Clear titles that say what the asset is and for whom, for example `Hotel TV · Datasheet · Company name`. Reuse existing tags (`list_tags`) instead of inventing near duplicates.
