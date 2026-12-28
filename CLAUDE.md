# Awesome Web Dev Resources

A public list of web development links. The markdown files are the only source. VitePress builds the site from the same files.

## Structure

- `README.md`: the home page and the table of contents.
- `NN-topic/README.md`: one topic for each folder. The H1 is the name in the site sidebar.
- `.vitepress/config.mjs`: the site configuration.
- `.vitepress/topics.mjs`: finds the topic folders automatically.
- `.vitepress/icons.mjs`: the icon and color hue of each topic, and the icon of each link. The build stops on a wrong icon name.
- `.vitepress/resources.mjs`: turns the markdown link lists into designed rows, and the `README.md` table into the topic index.
- `.vitepress/theme/style.css`: the fonts, colors and layout. Topic colors come from `--topic-hue`.
- `scripts/check-links.mjs`: checks format, duplicates, tracking codes and local links.
- `.github/workflows/deploy.yml`: builds each pull request, and deploys each push to `main`.

## Rules for links

- Format: `- [Name](https://example.com) - What it does, in one short sentence.`
- Each URL is in the list one time only.
- Remove tracking codes: `ref`, `si`, `pvs`, `rcm`, `fbclid`, `gclid` and `utm_*`.
- Open the page before you describe it. Do not guess what a link does.
- Do not add referral links, or links that need a private account.
- Do not add personal notes or private Notion pages.
- When you add a folder, also add a row to the table in `README.md`, and an icon and a hue in `.vitepress/icons.mjs`.

## Writing style

- Use simple English and short sentences.
- Do not use emojis or marketing words.

## Commands

- `npm run dev`: opens the site locally.
- `npm run check`: runs the fast checks. The deploy fails when this fails.
- `npm run check:online`: also opens each link. A 403 or 429 result often means that the site blocks bots, so check it by hand.
- `npm run build`: builds the site and fails on dead local links.

Run `npm run check` and `npm run build` before each commit.

## Dependencies

`package.json` overrides Vite to a 6.4 version, because VitePress 1.6.4 asks for Vite 5, which has a critical advisory (GHSA-p4f5-76q4-ffq7). Keep the override until VitePress uses a safe version.
