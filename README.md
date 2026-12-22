# Digital Garden

This is my personal digital garden: a space for notes, ideas, and connections in progress.

The site is built using **Quartz**, an open-source set of tools for publishing digital gardens and notes as a website.

## About Quartz

> “One who works with the door open gets all kinds of interruptions, but they also occasionally get clues as to what the world is and what might be important.” - Richard Hamming

Quartz is created and maintained by Jacky Zhao (https://github.com/jackyzha0) and contributors.  
Original project and documentation: https://quartz.jzhao.xyz/

Quartz is licensed under the MIT License.  
See the `LICENSE` file for details.

## Garden theme

The visual identity is shared with aleixsoler.com (Geist and violet accents), with Source Serif 4 for long-form reading.

The theme uses Quartz's configuration and layout extension points:

- `quartz.config.ts` defines the color schemes and fonts.
- `quartz.layout.ts` arranges the built-in navigation and discovery components.
- `quartz/styles/custom.scss` contains the responsive layout and reading styles.
- `garden/Identity.tsx` provides the small personal-site and garden navigation component.

When upgrading Quartz, review these four files against the new component markup and run `npm run quartz -- build --serve` to check a note, the home page and a tag listing in both themes and on mobile.
