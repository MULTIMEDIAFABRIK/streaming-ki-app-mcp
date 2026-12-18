# Search and verify

1. Identify the audience, subject and purpose from the request. For a venue operator, a wide shot of the audience facing the LED wall may be more useful than a close-up of the installation.
2. For content search (today `search_content`), the tool description wins over this text. Describe what should appear or be said in ordinary language. Narrow to the accessible library and relevant media type when supported.
3. Inspect promising hits with `get_item`. Check the active version, stable link and supporting evidence. Skip deleted items and duplicates. A transcript mentioning an LED wall establishes what was said. Only claim a visible audience if the evidence supports it.
4. For a timed match on the current video, convert the returned position to minutes and seconds or hours, minutes and seconds. For example, 83000 milliseconds gives 01:23. Zero is a valid start. Use a jump link only if supplied, otherwise show the time beside the stable link.
5. Rank by relevance. List title, link, verified time when available and a short reason. Label uncertain matches. If timing is absent or belongs to an older version, look for a timed alternative or say "jump time unavailable".

For no matches, check the selected library, drop a restrictive term and try a synonym. Cross-check with `list_items` for a known title or recent upload. If still empty, report the scope searched and ask for one clue. Never invent results.
