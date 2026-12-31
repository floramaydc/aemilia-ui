# Aemilia

Aemilia is Toybox’s design system. Explore foundations, components and practical interface patterns for consistent, accessible experiences.

Make the right pattern easier to repeat. Aemilia is a shared language for thoughtful interfaces, from the smallest detail to the whole experience.

You can read it online at [cdtoybox.com/aemilia](https://cdtoybox.com/aemilia/).

## What’s in this repository

This repository holds the public Aemilia documentation site, the same pages you can read at cdtoybox.com/aemilia.

| Path | What it is |
| --- | --- |
| `site/` | The public documentation site, ready to serve as static files |
| `site/manifest.json` | A list of every file in the site, with its checksum |
| `scripts/serve.mjs` | A small local server for reading the site on your computer |
| `scripts/check-site.mjs` | Confirms the site files match the manifest |

The site covers:

- **Foundations:** color, typography, spacing, surfaces and elevation, motion, focus and interaction, and content.
- **Components:** 44 components, such as Button, Dialog, Menu and Table, with their states, behavior and accessibility guidance.
- **Patterns:** 38 patterns for repeated design problems, such as feedback and recovery, empty states, forms, navigation and collaboration.
- **Examples:** feedback states and reflow examples that show the guidance in context.

The site is a finished build. Its source isn’t part of this repository yet, so you can read and serve the pages, but not rebuild them from here.

## Read the docs locally

You need [Node.js](https://nodejs.org/) 20 or later. There’s nothing to install.

```sh
npm start
```

Then open http://127.0.0.1:4400/aemilia/. To use a different port, set `PORT`, for example `PORT=8080 npm start`.

To confirm the files match the manifest:

```sh
npm run check
```

Links to sign in and to members’ resources work on the hosted site, not on your local copy.

## Open in Toybox

Sign in to Toybox. On Projects, choose **Add a project** → **GitHub repository...**, enter `floramaydc/aemilia-ui`, and press **Connect**. If asked, choose **Authorize GitHub** (needed once, even for public repositories). Then press **Add project**.

## Members’ resources

Aemilia is an independent effort to make good design more accessible. While much of it is openly shared, some resources are reserved for the Toybox community.

These are for signed-in Toybox members, at [cdtoybox.com/aemilia](https://cdtoybox.com/aemilia/):

- Storybook
- Tokens and themes
- Icons
- Illustrations

They aren’t included in this repository. The public pages for them show a short preview and a way to sign in.

## License

The code is available under the [MIT License](LICENSE). The Aemilia and Toybox names and any brand marks aren’t licensed for reuse.

Third-party libraries used by the examples are listed in [`site/examples/render/THIRD-PARTY-NOTICES.txt`](site/examples/render/THIRD-PARTY-NOTICES.txt).
