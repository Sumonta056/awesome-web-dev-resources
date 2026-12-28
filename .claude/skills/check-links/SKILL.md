---
name: check-links
description: Find broken links, duplicates, tracking codes and format errors in this resource list. Use when the user asks to check, test or clean the links, or before a release of the list.
---

# Check the links

1. Run `npm run check:online`.
2. Read the result:

   | Result | Meaning | Action |
   | --- | --- | --- |
   | `ERROR` | Wrong format, duplicate, tracking code or missing local file | Correct it |
   | `BROKEN` | The page returns 404 or 410 | Find the new address, or propose to remove the link |
   | `CHECK BY HAND` | The site blocks bots, is slow or is down | Open the page in a browser |

3. Correct the `ERROR` lines.
4. For each `BROKEN` line, show the user the link and your proposed change. Do not remove a link without approval.
5. Never report a `CHECK BY HAND` link as broken until you open it in a browser.
6. Run `npm run check` again after the changes.
