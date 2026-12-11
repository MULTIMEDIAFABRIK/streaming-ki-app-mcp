# Workflows and prompts

[Deutsch](../de/ablaeufe.md)

Each example shows a prompt and the tool sequence a well-behaved agent uses. The plugin's skills teach these sequences.

## 1. Find the current version of a document

> "Find our current hotel TV datasheet as PDF and give me the share link."

`search_content` → `get_item` → answer with the stable link. The link stays the same when a new version is uploaded later.

## 2. Upload a new version without breaking links

> "Replace the PDF 'Price list 2027' with ./pricelist.pdf."

`search_content` → `publish_asset` (prepare, `id` of the existing item, file name, MIME type, size) → run the returned command → `publish_asset` (finish, brand check).

## 3. Check a design against the brand

> "Check ./flyer.pdf against our brand."

Upload or pick the asset → `check_asset_against_brand` → findings by severity: colors, fonts, wording, page count.

## 4. Social post series from a spreadsheet

> "Render the five posts from ./posts.csv as Instagram images in our brand. Dry run first."

`get_brand` → `list_layout_templates` → `render_layout_series` with `dryRun: true` → fix findings → render → each result waits for approval in the web app.

## 5. Customer package

> "Put all current hotel TV PDFs and videos into a collection 'Hotel TV, Sales' and create a ZIP."

`search_content` → `create_collection` → `add_items_to_collection` → `create_collection_zip` → `get_zip_job`.

## 6. Newsletter draft

> "Prepare a newsletter draft about our new LED wall with the three newest photos."

`get_brand` → `list_newsletter_blocks` → `render_newsletter` → `submit_for_review`. A person approves it in the web app.

## 7. Embed code for a website

> "Give me the embed code for our newest product video."

`search_content` → `get_item` → iframe snippet from [embed.md](embed.md).
