# SITE 1101 Personal Portfolio

A personal portfolio website for Qabil Huseynli with a dark, neon-turquoise, game-style interface. The Home page features a brief introduction, personal interests, and player statistics. The About page includes a character profile, education progression, programming skill tree, languages, personal favorites, and the interactive "Explore My Portfolio" quest system. The Projects page presents three SITE 1101 Team 50 projects as RPG-style quest cards. The interactive RPG game remains for later development.

The portrait remains a placeholder. Do not add invented biography text or project details.

## Project structure

```text
index.html          Home page: introduction, portrait placeholder, interests, and player statistics
about.html          About page: character profile, education, programming, languages, and favorites
projects.html       Three Team 50 project quest cards
css/styles.css      Shared layout, color, and responsive rules
js/main.js          Mobile menu behavior for the shared navigation
js/portfolio-quests.js About-page quest progress, persistence, and achievement
images/             Portrait placeholder and favicon
```

## How the pages fit together

Each HTML file is a complete page. The header and footer are copied onto every page so the navigation stays available without a framework or a build step. The current page is marked with `aria-current="page"`.

`css/styles.css` is linked from every page. It provides the dark HUD layout, the turquoise accent, the panel frames, and the desktop and mobile layouts. At narrow widths the navigation links move into a menu opened by the Menu button.

`js/main.js` opens and closes the shared navigation menu. The About page loads `js/portfolio-quests.js` separately for the "Explore My Portfolio" feature: four quests reveal the matching profile details, award 25 XP once each, and save completion progress in `localStorage`. Completing all four quests unlocks the "Portfolio Explorer" achievement. Visitors can reset their saved adventure from the About page. The full interactive RPG game is not included.

The GitHub icon in the header, and the GitHub link in the footer, both open this repository:

https://github.com/website124-web/website124-web.github.io

## Placeholders

- `images/portrait-placeholder.svg` is a labeled frame, not a photograph. Replace it when you have a photo you want to publish.
- Project illustrations on the Projects page are temporary placeholders for future photographs.

## View the site locally

Open `index.html` in a browser, or start a static server from this folder and visit the local address. Page links use relative paths, so the same files work on GitHub Pages from the repository root.

## Not in this stage

The interactive RPG is intentionally not built yet. The game-style treatment is visual only: panels, labels, quest cards, and navigation.
