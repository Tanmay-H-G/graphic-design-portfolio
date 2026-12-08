# Editing guide

Files: `index.html` (text, contact, nav), `css/style.css` (colors, fonts), `js/script.js` (projects), `assets/images/` (your pictures). No build step, no installs.

## 1. Run it locally (VS Code + Live Server)
1. Install VS Code and the **Live Server** extension (Ritwick Dey).
2. File > Open Folder, choose the `portfolio` folder.
3. Right-click `index.html` > **Open with Live Server**. The page reloads on every save.

## 2. Replace or add project images
1. Put your exported image in `assets/images/` (JPG or PNG; keep the file name lowercase, no spaces).
2. In `js/script.js`, find the project's `images:` list and set `src:` to the path, e.g. `"assets/images/snap8-serum.jpg"`.
3. Set `ratio:` to the image's own pixel size as `"width / height"` (for a 1080 x 1350 image write `"1080 / 1350"`). This keeps the whole design visible with no cropping and stops the page jumping while it loads.
4. Write real `alt:` text describing the design.
To show more images in a project, add more `{ src, alt, ratio, caption }` entries to its `images:` list. The first is the cover. If a file is missing, the site shows a labelled placeholder naming the file it expects.

## 3. Add, remove or reorder projects
Everything lives in the `PROJECTS` array at the top of `js/script.js`.
- **Add:** copy a `{ ... }` block, paste it before the closing `]`, keep a comma between blocks, and edit the fields.
- **Remove:** delete the whole block.
- **Reorder:** move blocks. `layout` is `"a"` (left), `"b"` (right, lower) or `"c"` (centred); use a, b, c again for the next group.

## 4. Edit text and contact details
Open `index.html` and search for `[Your Name]`, `your.email@example.com` and the other bracketed placeholders. Comments marked `EDIT HERE` show the main spots: wordmark and nav labels, headline, intro, about text, tools, creative approach, contact links (change both the visible text and the `href`). Delete a contact row you don't use. Also update the title, description and `og:` tags in the `<head>`, and add a real `share.jpg` for link previews.

## 5. Change the look
At the top of `css/style.css`, edit the variables: `--paper`, `--ink`, `--accent`, `--font-display`, `--font-body`. To swap fonts, pick them on fonts.google.com and replace the `<link>` in `index.html` and the font names in the variables. Check text contrast at webaim.org/resources/contrastchecker.

## 6. Deploy for free
- **Netlify:** log in, go to Sites, drag the whole `portfolio` folder onto the deploy area.
- **GitHub Pages:** push the folder to a repository, then Settings > Pages > deploy from the `main` branch, root folder. Your site appears at `username.github.io/repo-name`.
Keep file names lowercase with no spaces, since hosting is case-sensitive.
