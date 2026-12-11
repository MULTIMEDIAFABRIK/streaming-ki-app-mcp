---
name: streaming-ki-app-customer-package
description: Use when the user wants to bundle current assets (PDFs, videos, images, web pages) from the Streaming KI APP into a collection or ZIP for a customer, partner or team, optionally behind a lead form.
---

# Customer package

1. **Collect.** `search_content` and `list_items` for the topic. Prefer the newest version of each asset; skip items tagged for deletion.
2. **Show the list** to the user before creating anything: title, type, last update.
3. **Create or reuse the collection.** `list_collections` first; reuse a matching one. Otherwise `create_collection`, optionally inside a folder (`list_collection_folders`, `create_collection_folder`).
4. **Fill it.** `add_items_to_collection`. Order: PDFs, videos, web pages, images.
5. **ZIP on request.** `create_collection_zip`, then `get_zip_job` until it is ready, and hand over the link.
6. **Share.** Give the collection link. A lead form for downloads is configured in the web app.

Never remove items from other collections unless the user asked for it.
