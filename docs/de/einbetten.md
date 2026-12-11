# Auf Webseiten einbetten

[English](../en/embed.md)

Jedes Video hat eine feste Einbettungs-Adresse. Eine neue Version tauscht die Datei dahinter, die Adresse bleibt.

```html
<iframe
  src="https://streaming-app.multimediafabrik.com/embed/<VIDEO_ID>"
  loading="lazy"
  allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
  allowfullscreen
  title="Video"
  style="width:100%;aspect-ratio:16/9;border:0"></iframe>
```

- `<VIDEO_ID>` ist die `id` aus `get_item` oder aus dem Teilen-Dialog in der App.
- Bilder, PDFs und gehostete HTML-Seiten haben eigene Links in der App und in `get_item`.
- Sammlungen lassen sich mit einem optionalen Lead-Formular teilen. So siehst du, wer deine Unterlagen geladen hat.

Frag deinen Agenten: *„Gib mir den Einbettungs-Code für unser neuestes Produktvideo.“*
