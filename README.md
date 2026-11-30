# Allawah Community Church website

Static website — no build step needed.

- `index.html` — homepage
- `events.html` — full events page
- `images/` — all photos (keep this folder next to the HTML files)
- `announcement.js` — the editable announcement banner

## Announcement banner (e.g. Christmas)
The announcement banner on the homepage and events page is controlled by **`announcement.js`** — no other files need changing.
1. On GitHub, open `announcement.js` and tap the pencil (Edit) icon.
2. Change the words between the quote marks — title, date, time, place, buttons.
3. `show: false` turns the banner off. `showFrom` / `hideAfter` make it appear and disappear by themselves.
4. `theme` can be `"christmas"`, `"dark"` or `"light"`. Set `logo` to an image in `images/` (or `""` to show the title as text) and pick an icon for each line in `highlights` — reuse it for Easter, camps or special events.
5. Tap **Commit changes**. The site updates in about a minute.

## Publish with GitHub Pages
1. Upload `index.html`, `events.html`, `README.md` and the whole `images` folder to the root of your repository.
2. In the repo go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Notes
- The contact form opens the visitor's email app addressed to info@allawahchurch.com (GitHub Pages can't send email itself). A form service such as Formspree can be added later.
- Event dates are samples from the old site's calendar — update them in both HTML files.
- The "Child Safe Policy" footer link still needs its page or URL.
