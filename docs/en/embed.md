# Embed on a website

[Deutsch](../de/einbetten.md)

Every video has a stable embed address. A new version replaces the file behind it; the address stays.

```html
<iframe
  src="https://streaming-app.multimediafabrik.com/embed/<VIDEO_ID>"
  loading="lazy"
  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
  allowfullscreen
  title="Video"
  style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

- `<VIDEO_ID>` is the `id` from `get_item` or the share dialog in the app.
- Images, PDFs and hosted HTML pages have their own share links in the app and in `get_item`.
- Collections can be shared with an optional lead form, so you see who downloaded your material.

Ask your agent: *"Give me the embed code for our newest product video."*
