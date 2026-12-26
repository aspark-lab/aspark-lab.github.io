# aSPARK Lab Website

A responsive bilingual (English / Chinese) static website for **aSPARK Lab — Aerospace and Pervasive AI Research Lab**.

## Files

- `index.html` — website content and page structure
- `assets/style.css` — responsive visual design
- `assets/script.js` — language switcher and mobile navigation
- `assets/favicon.svg` — browser icon

## 1. Create the GitHub repository

1. Sign in to GitHub and create an organization named **`aspark-lab`** (if it is available).
2. Under that organization, create a **public** repository named exactly:
   `aspark-lab.github.io`
3. Upload all files and folders in this package to the **root** of that repository.
4. Commit the files to the `main` branch.

The expected repository structure is:

```text
aspark-lab.github.io/
├── index.html
├── README.md
└── assets/
    ├── favicon.svg
    ├── script.js
    └── style.css
```

## 2. Enable GitHub Pages

For an organization user site, GitHub Pages normally publishes the repository automatically after creation. Check:

`Repository → Settings → Pages`

If a publishing source is requested, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.

Your website address will be:

**https://aspark-lab.github.io/**

It may take a few minutes for the first deployment.

## 3. Customize before public launch

Please review these items in `index.html` and `assets/script.js`:

- Replace `aspark-lab@outlook.com` with the lab's official contact email in both the `mailto:` links and visible note.
- Replace the generic “Lab Director” label with the preferred public-facing PI name, if desired.
- Add approved PI portrait, student names, member photos, publication list, project details, and news.
- Review project titles and institutional naming before publication.
- Add the official HIT Shenzhen / school logo only if institutional branding rules permit it.

The current team section intentionally uses role categories rather than invented member names. Publication and news sections are marked as being updated.

## 4. Updating content

Edit the corresponding text in `index.html` and the matching translation entries in `assets/script.js`. Keep the same `data-i18n` keys in both languages.

For a quick update, edit files directly on GitHub:
`Repository → select file → Edit (pencil) → Commit changes`.

## 5. Optional custom domain

You can later purchase a domain such as `aspark-lab.org` and connect it in:
`Repository → Settings → Pages → Custom domain`.

Follow GitHub's current DNS instructions for the domain registrar. Do not create a `CNAME` file until the custom domain is actually configured.

## Notes

- This is a static site: no server, database, or paid hosting is required.
- Google Fonts are loaded from Google Fonts. If access is unreliable for some visitors, remove the `@import` line at the top of `assets/style.css`; the site will fall back to system fonts.
- The sample contact email is a placeholder and must be replaced before launch.
