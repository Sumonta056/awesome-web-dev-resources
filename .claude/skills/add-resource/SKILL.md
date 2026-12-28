---
name: add-resource
description: Add one or more links to this resource list, in the correct topic folder and format. Use when the user gives a URL and says "add this", "save this link" or "put this in the list".
---

# Add a resource

1. Remove the tracking codes from the URL. `CLAUDE.md` has the list.
2. Search all topic folders for the domain and path. If the link is there, tell the user where it is and stop.
3. Open the page. Find its real name and what it does. If the page does not open, tell the user and ask for a description.
4. Select the folder and the section that fit. If two folders fit equally well, ask the user. If no folder fits, propose a new folder and wait for approval.
5. Add one line to the section:

   ```markdown
   - [Name](https://example.com) - What it does, in one short sentence.
   ```

6. Run `npm run check` and correct each error.
7. Tell the user the file and the line that you added. Do not commit until the user asks.
