# When a step fails

| Situation | Response |
| --- | --- |
| Server missing or sign-in expired | Point to the [connection guide](https://github.com/MULTIMEDIAFABRIK/streaming-ki-app-mcp/blob/main/docs/en/connect.md). Ask the user to connect or sign in again, then check libraries. Never ask for a key. |
| Library or permission missing | State which step is blocked. Offer a read-only shortlist if possible. Do not try another identity. |
| No hits or missing timing | Follow [search recovery](search.md). Distinguish inaccessible material from an empty search. |
| Invalid input | Compare the fields with the live description. Correct the cause before retrying. |
| Rate limited | Respect the server's retry guidance. See `/api/mcp/info` for limits. |
| Transfer or write interrupted | Read back the item or collection before retrying. Resume only missing changes. If the outcome is unclear, stop and report what remains unverified. |
