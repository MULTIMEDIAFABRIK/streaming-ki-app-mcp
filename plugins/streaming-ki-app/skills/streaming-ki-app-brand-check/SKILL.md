---
name: streaming-ki-app-brand-check
description: Use when the user wants to check an image or PDF against their brand in the Streaming KI APP, or to create social posts, ads, presentations, flyers, posters or newsletters as brand-safe drafts.
---

# Brand check and brand-safe drafts

## Check an existing design

1. Make sure the file is in the library (see `streaming-ki-app-upload`).
2. `check_asset_against_brand` with the `assetId`, a `purpose` (`web`, `social`, `pdf`, `mail` ...) and `textContext` (`public` by default, `internal` only for internal documents).
3. Report findings grouped by severity: colors, fonts, logo, wording, page count, transparency. Quote the finding codes. Suggest concrete fixes.

## Create a draft in the brand

1. `get_brand` for the brand. Respect its wording, address form and price rules.
2. `list_layout_templates` to pick a template.
3. `check_layout` with the content first. Fix text that is too long or breaks wording rules.
4. `render_layout` (one) or `render_layout_series` (CSV, use `dryRun: true` first). Photo fields take asset ids, never URLs.
5. `submit_for_review` and tell the user to approve the draft in the web app.

## Newsletter draft

`list_newsletter_blocks` for the JSON format, `render_newsletter` for the draft, `submit_for_review` afterwards. Sending email is never done by a tool.
