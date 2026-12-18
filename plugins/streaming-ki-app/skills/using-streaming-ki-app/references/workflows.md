# Workflows

Apply the [main skill](../SKILL.md) and [safety rules](safety.md) throughout.

## Customer meeting

1. [Find the scene](search.md) that best answers the customer's question. Show the shortlist and suggest a supporting document if relevant. Resolve any ambiguity about the selection before writing.
2. For a requested collection, check `list_collections` and inspect the intended target with `get_collection`. Reuse only the requested private collection. A similar title alone is insufficient.
3. If a new collection is requested, use `create_collection` and verify it is private. With read-only access, show the proposed running order in chat.
4. Compare membership by ID. Use `add_items_to_collection` only for missing selections. Leave other items and collections untouched. Read back the collection and verify membership and visibility.
5. Show the private collection by name and returned link if available. List the film with its jump time first, then the supporting material. If no link is available, give the library and collection name. Do not promise customer access. Prepare a ZIP only on request and verify readiness before returning its link.

## Upload or replace

- [Search](search.md) for a file with the same purpose. Confirm the target and explain the impact on existing links. Use the existing ID for a replacement so links stay stable.
- Prefer the web app. The user drops a new file into the library or adds a version to the existing item.
- For a requested assisted upload, use the preparation step of `publish_asset` with the current file requirements and the selected library or item. Hand the user the key-free instructions for their own shell. Never execute them or install anything.
- Wait for the user to confirm transfer. Finish only the requested upload if it leaves publication and activation to a person. If finishing would publish or change live content, hand it off in the web app.
- Check `get_item` for processing status, version and stable link. Report pending processing accurately.

## Brand check and layout

1. Identify the brand, audience and channel. Read `get_brand` and use the approved rules. If the brand is ambiguous, ask which to use.
2. For an existing library image or PDF, run `check_asset_against_brand` for that purpose. Report the most serious issue first, with evidence and a specific correction. A clean check does not grant approval.
3. For a requested layout draft, choose a suitable template with `list_layout_templates`. Use asset IDs for images. Run `check_layout`, fix wording and overflow, then use `render_layout`. Show the draft for human review.

## Newsletter draft

Read the brand, select supported blocks with `list_newsletter_blocks` and connect the subject, chosen film and destination. Use `render_newsletter` and show the draft preview. Never export to a mailing service, schedule or send.

## Subtitles (SRT)

Placeholder only. This workflow is inactive until the SRT fix is live. Do not attempt it or claim subtitles were changed.

## Extras

For image generation or editing, print PDF preparation and datasheet conversion, check the available tools and follow their current descriptions. Keep results as drafts for human review.
