# Lucia M. Lamar: interactive CV website

This is the code for my personal CV website. It runs on **GitHub Pages**, a free hosting service from GitHub.

**Live site:** https://xlmlx.github.io/lucia-lamar-cv/

It is a plain website: no framework, no build step, no server, no cookies, no tracking.
You can make every change below in your web browser on github.com. You do not need to install anything.

---

## How changes go live

1. You edit a file on github.com and click **Commit changes**.
2. GitHub republishes the site on its own. This takes about 1 to 2 minutes.
3. Reload the live site to see the change. If you still see the old version, press **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac).

You never need to "redeploy" by hand. Saving (committing) a change to the `main` branch is enough.

---

## 1. Edit my text

**All text on the site lives in one file: [`content.js`](content.js).** You never need to touch the layout files.

1. Open [`content.js`](content.js) on github.com.
2. Click the **pencil icon** (top right of the file) to edit.
3. Change only the text **between quotation marks**, for example:
   ```js
   tagline: "B2B field marketer, Munich",
   ```
4. Scroll down, write a short note (for example "Update tagline"), and click **Commit changes**.

**Rules that keep the site working:**
- Keep the quotation marks `"…"`, the commas at line ends, and the brackets `[ ]` `{ }`.
- If your text needs a quotation mark inside it, use a typographic one (“ ”) or an apostrophe (').
- To add a bullet point, copy an existing bullet line (including the comma at the end) and change the text.
- Each bullet has `tags`. They connect the bullet to the skill filter buttons. Allowed tags: `field`, `partner`, `abm`, `exec`, `events`, `pipeline`, `ai`. Use `tags: []` for no tags.

**Where to find each part in `content.js`:**

| What you see on the site | Look for this in `content.js` |
| --- | --- |
| Key number cards | `keyNumbers` |
| Skill filter buttons | `skillFilters` |
| Day-one plan tabs and the note above them | `plan` |
| ROI calculator example numbers and labels | `roi` (change the numbers under `formats`) |
| "Ask about Lucia" questions and answers | `ask` |
| Short names in the top menu | `navLabels` |

**Your "Why Cognition?" answer is a placeholder.** In `ask`, find `q: "Why Cognition?"`, rewrite the text after `a:`, then change `draft: true` to `draft: false` to remove the yellow "Draft" label.

**If the page goes blank after an edit**, a quotation mark or comma is most likely missing. Open the file's **History** on github.com and compare it with the last version that worked, or undo your last change.

---

## 2. Replace my photo

The photo files are in [`assets/img/`](assets/img/):
- `photo.jpg`: the main photo (square, at least 360 × 360 pixels).
- `photo.webp`: a smaller copy that loads faster in modern browsers.

**Simple way (JPG only):**
1. Open the [`assets/img/`](assets/img/) folder on github.com.
2. Click **Add file → Upload files** and upload your new photo, named exactly **`photo.jpg`**. It replaces the old one.
3. Open `content.js` and change `webp: "assets/img/photo.webp",` to `webp: "",`. This makes the site use only your new JPG.
4. Commit.

**Optional, faster loading:** convert your photo to WebP with the free tool https://squoosh.app (choose "WebP" on the right, around quality 80), name it `photo.webp`, upload it too, and leave the `webp` line in `content.js` as it was.

The link-preview image (what LinkedIn shows) is `assets/img/og-image.jpg` (1200 × 630 pixels). Replace it the same way if you want a different preview.

---

## 3. Replace the downloadable PDF

1. Open the [`assets/docs/`](assets/docs/) folder on github.com.
2. Click **Add file → Upload files** and upload your new PDF, named exactly **`Lucia_Lamar_CV.pdf`**.
3. Commit.

The current PDF is your CV with the phone number removed.

---

## 4. Print / save as PDF from the website

Press **Ctrl+P** (Windows) or **Cmd+P** (Mac) on the live site. A clean one-page A4 version of the CV is printed. Interactive parts are left out of the printout.

---

## What is in this repository

| File or folder | What it is | Do I edit it? |
| --- | --- | --- |
| `content.js` | All text on the site | **Yes** |
| `assets/img/` | Photo, link-preview image, icon | Replace files |
| `assets/docs/` | Downloadable PDF | Replace file |
| `index.html` | Page structure and link-preview settings | Rarely |
| `assets/css/` | Design (colors, fonts, layout, print) | No |
| `assets/js/` | Interactive features | No |
| `assets/fonts/` | Fonts stored with the site (no Google Fonts, GDPR-friendly) | No |

## Privacy

- No analytics, cookies, trackers, or third-party scripts. Fonts are stored with the site.
- The page asks search engines **not** to list it (`noindex`), because it is shared by link only.
- The site shows only "Munich, Germany", my email, and my LinkedIn. No phone number.

## Credits

Built with [Devin](https://devin.ai) from plain-English instructions.
Fonts: [Gelasio](https://github.com/SorkinType/Gelasio) and [Carlito](https://github.com/googlefonts/carlito), both under the SIL Open Font License (license files in `assets/fonts/`).
