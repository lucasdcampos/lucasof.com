# lucasof.com

This is my personal website, built with React, TypeScript and TailwindCSS.

<img src="public/misc/screenshot.jpeg">

## Visit now

<a href="https://lucasof.com">lucasof.com</a>

## Editing the content

- **Posts** are Markdown files in `src/assets/posts`. The front matter takes `title`, `date`,
  `description` and, for posts that aren't in English, `lang` (for example `lang: pt`). Files that
  start with `_` are left out of the lists.
- **Projects** are in `src/data/projects.ts`, in order of relevance. The first one gets the wide card, the ones
  marked as `small` go to the second list, and the home page shows the first four. `description` is the text on
  the card; `details` and `features` show when it is opened, at `/projects/<id>`.
  Each project has a screenshot in `public/projects`, and the icons of the stack are in `src/data/stackIcons.ts`.
- **My story** is in `src/pages/About.tsx`.
- **The photo** is loaded from GitHub. `public/avatar-fallback.jpg` only shows if GitHub is unavailable.
- **The contribution calendar** also comes from GitHub, through the function in `api/contributions.ts`.
