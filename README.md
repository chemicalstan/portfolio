# Stanley’s portfolio

Serve the repository root so links such as `/portfolio/` and `/images/` resolve correctly.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/). The site runs as static files without a build step.

## Where to make changes

| To change | Edit |
| --- | --- |
| Portrait, headline and More About Me button | `index.html` |
| Introduction, CV button, experience, education and projects | `portfolio/index.html` |
| Shared menu, edge gestures, theme switch, social links, copyright and motto | `js/site.js` |
| Loading animation, menu behaviour and smooth scrolling | `js/main.js` |
| Gallery and timeline behaviour | `js/portfolio.js` |
| Blog topics and links | `blog/index.html` and `js/medium-blog.js` |
| Films, games, ratings, progress and PSN ID | `interests/index.html` and `images/interests/` |
| Star display, cover previews and copying the PSN ID | `js/interests.js` |
| Handbook, model map, resources and FAQ | `ml/handbook.js`, `ml/index.js`, `ml/resources.js` and `ml/faq.js` |
| Shared Learning components | `js/notebook.js` |
| Original styling, page extensions and Learning styles | `css/main.css`, `css/profile.css` and `css/notebook.css` |

### Navigation

More About Me and the menu button open the same navigation. The order of the links with `data-page` in `js/site.js` also sets the previous and next links above the footer. Keep Home first and Contact Me last. Keep the portfolio section IDs stable so saved links still open the right section. All four Learning views share the same position in this sequence.

On a touch screen, start a fresh pull at the top or bottom of a page and hold it to follow the previous or next link. The distance and hold time are in `enableEdgePull` in `js/site.js`. Home keeps the browser’s pull-to-refresh gesture. The Contact footer is the last stop when opened directly or reached from Learning.

The menu, theme switch, Interests and Learning tabs, and rating badges use the glass styles in `css/profile.css`. The two sets of colour variables at the top control the light and dark themes.

### Portfolio

The disabled CV button has no download address. When a new CV is ready for public access, replace the button with a link to the new document and keep the classes `button button-primary`.

To add a project, copy one active `.folio-item` and its matching `.popup-modal`. Give the popup a unique ID and point the tile link to it. Put the recording in `images/giphy/`. Set its actual width and height in both places and keep lazy loading. The block grid in `css/base.css` handles resizing. The same project link opens the details inline if the popup script fails.

### Interests

Add each film once in Movie Catalogue. Copy a film entry, update the cover, link and rating, and keep `data-favorite` only if it should also appear in All-Time Favorites. The series in All-Time Favorites are listed directly. The small previews use the first three covers in each list. Use `data-rating="3.5"` on the cover for three and a half stars. Omit the attribute for an unrated title. Game progress runs from 0 to 100 and is independent of the rating.

### Blog and Learning

GitHub Pages serves the static site from the repository root. No app server or database is required. The Medium and Substack feeds are cached in `articles.json`. Run `node .github/scripts/fetch-articles.mjs` with Node.js 18 or later before publishing. If a feed fails, the workflow reports a warning and reuses its saved articles. The other feed can still refresh. If a runner cannot fetch a feed, run the same command locally and include the updated file in the next push.

The existing refresh workflow also runs on pushes to main or manual dispatch. For branch-based Pages publishing, a commit from the workflow token does not itself trigger a [Pages rebuild](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site). Include the refreshed file in the next normal deployment.

Add alternate editions and public LinkedIn discussion links to `crossPosts` in the fetch script. This keeps one entry per article. The site does not read a LinkedIn account. Topic labels live in `js/medium-blog.js`. Untagged posts appear under Random.

The homepage and footer share one link list in `js/site.js`. Medium uses the existing Font Awesome book icon. The local X icon comes from [Simple Icons](https://github.com/simple-icons/simple-icons).

Learning pages load the bundled React and ReactDOM files before `js/notebook.js` and the page script. Keep the scripts in that order. The editable notes are at the top of each page script.

## Site checks

The read-only **Site checks** workflow runs on pushes and pull requests. It checks JavaScript syntax, local links, project dialogs, library hashes, workflow actions and known advisories. Wait for it to pass on the branch before merging. GitHub Pages publishes from `main` independently.

Run `node .github/scripts/check-dependencies.mjs` from the repository root before and after a dependency change. It checks the recorded file hashes and flags new workflow actions for review, then queries [OSV](https://osv.dev/) with public versions and upstream commit IDs. An unavailable or incomplete advisory response fails the check. The site sends no visitor data to OSV.

The workflows fetch the exact public commit and use Git and Node.js from the GitHub runner. Only the article commit step receives a token. If you add an action, check its runtime dependencies as well as its release and update the scanner.

When adding or changing a library, check its publisher and release first. Compare the download with the publisher’s checksum when available. Update the inventory in the script after review. The inventory is manual. A clean result covers only listed versions and known advisories. The legacy Modernizr, Pace and FitText entries use upstream tags, so review any local changes to those files separately.

## Quick checks

- Use Node.js 24 and run `node .github/scripts/check-links.mjs` from the site root to check local HTML and CSS file paths, portfolio bookmarks and project dialogs. The article workflow also runs this check on main. Verify links generated by JavaScript and third-party destinations in the browser.
- On a fresh visit to Home, check both fades. The sequence takes 1.5 seconds and shortens if loading runs late. Reduced motion skips the loader. Local images get one retry after a failed request.
- In mobile Safari, drag up at the end of Portfolio. Release early to cancel, then try again and hold to open Interests. Pull down at the top to return. Check the footer in both themes and confirm a pull at the end of Contact stays there.
- At phone width, check the portrait, menu, theme switch and Contact link.
- Open the portfolio before scrolling. The CV should be disabled. Scroll to Project Portfolio and open a project with the keyboard. Escape should close it.
- Select Games or Finance, visit Contact and return to the top. The selected topic should stay active.
- In the handbook, open Problem Categories and expand Natural language processing. The link should open the Transformer answer in the FAQ.
