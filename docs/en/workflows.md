# Workflows and prompts

[Deutsch](../de/ablaeufe.md)

The [main skill](../../plugins/streaming-ki-app/skills/using-streaming-ki-app/SKILL.md) covers all workflows. Ask "Show me what you can do" to start the optional read-only tour of your account, a timed video hit, a brand check and a collection.

## Prepare a customer meeting

> "Find the scene showing the LED wall with a full audience."

The agent checks access with `list_libraries` and looks for the scene. For content search (today `search_content`), the tool description wins over this text. Expect one result sentence, a list of up to five hits and one next step. The agent flags missing jump times.

> "Check the brochure against our brand, put it and the chosen film in a new private collection and show me the collection."

The agent checks the brochure, creates the private collection and verifies its contents. You see the film with its jump time and the brochure. Only people approve and publish in the web app.

## 1. Find the current version of a document

> "Find our current hotel TV datasheet as PDF and give me the share link."

`search_content` → `get_item` → answer with the stable link. The link stays the same when a new version is uploaded later.

## 2. Upload a new version without breaking links

> "Replace the PDF 'Price list 2027' with ./pricelist.pdf."

Choose the existing file in the app and upload a new version. For a prepared upload, only you run the command. Confirm the transfer afterwards. Keep keys out of chat.

## 3. Check a design against the brand

> "Check ./flyer.pdf against our brand."

Select the asset, read the brand with `get_brand` and run `check_asset_against_brand`. Review the most important finding and a concrete fix first.

## 4. Social post series from a spreadsheet

> "Render the five posts from ./posts.csv as Instagram images in our brand. Dry run first."

Choose the brand and template, review the dry run and correct any issues. Each result remains a draft.

## 5. Customer package

> "Put all current hotel TV PDFs and videos into a collection 'Hotel TV, Sales' and create a ZIP."

Review the selection. The agent adds missing items to the requested private collection or creates it privately, then checks the ZIP before returning its link.

## 6. Newsletter draft

> "Prepare a newsletter draft about our new LED wall with the three newest photos."

The agent reads the brand, selects suitable blocks and shows a draft. It never sends newsletters.

## 7. Embed code for a website

> "Give me the embed code for our newest product video."

`search_content` → `get_item` → iframe snippet from [embed.md](embed.md).
