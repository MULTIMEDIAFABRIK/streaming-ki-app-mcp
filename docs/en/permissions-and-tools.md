# Permissions and tools

[Deutsch](../de/rechte-und-tools.md)

A key never reaches more than its owner can. Every key is additionally limited by the account role and by the scopes of each library. The live list with limits is at `/api/mcp/info`; this page is a summary.

| Permission | What it allows | Examples of tools |
|---|---|---|
| `read` (always on) | Search, list, read and check without changing anything | `search_content`, `list_items`, `get_item`, `list_collections`, `get_brand`, `check_asset_against_brand`, `check_layout` |
| `create` | New items and draft renders | `create_item`, `render_layout`, `render_layout_series`, `create_print_pdf`, `render_newsletter`, `submit_for_review` |
| `update` | New versions, metadata, tags, publishing | `publish_asset`, `replace_item_file`, `update_item`, `set_item_tags` |
| `collections` | Collections, folders, ZIP packages | `create_collection`, `add_items_to_collection`, `create_collection_folder`, `create_collection_zip` |
| `delete` | Trash and restore, with two-step confirmation | `request_delete`, `confirm_delete`, `restore_items` |
| `brand_draft` | Create and propose brand drafts | `create_brand`, `propose_brand_draft` |
| `brand_manage` | Upload brand fonts, link brand assets and libraries | `upload_brand_font`, `link_brand_asset`, `assign_brand_library` |
| `newsletter_push` | Create an inactive newsletter template in Brevo after a person approved it; never sends email | `push_newsletter_to_brevo` |

## Code mode

`search` finds tools, `docs` returns generated TypeScript declarations, and `execute` runs a short TypeScript workflow in an isolated runtime. Inner calls use the same permissions, limits and audit as direct calls. Destructive tools are not available inside code mode.

## What no tool can do

- Approve a brand version, a layout render, a newsletter or a datasheet. People approve in the web app.
- Send email.
- Read font files or font links, or delete fonts. Uploading works with `upload_brand_font` after a person confirmed the font license.
- Go beyond the libraries a key is limited to.

## Recommended keys

| Use | Permissions |
|---|---|
| Research and search assistant | `read` |
| Content team agent | `read`, `create`, `update`, `collections` |
| Brand setup with an agent | `read`, `brand_draft` |
| Clean-up agent (rarely) | add `delete` only for the time you need it |
