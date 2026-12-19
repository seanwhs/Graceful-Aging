# 🌿 Active & Graceful Aging

A free, accessible website built from the book *Active & Graceful Aging* and its Companion Workbook by Sean Wong.
**React 19 · Vite · Tailwind CSS 4 · shadcn/ui · GitHub Pages**

- 18 chapters, each with a **Read** tab (book) and a **Do** tab (workbook)
- Printable trackers and fridge sheet
- A **Library** for books, documents, comics, videos and stories, updated just by adding files
- Large-text buttons, finished-chapter tracking (saved in the reader's own browser), print-friendly pages

## Publish on GitHub Pages (one time)

1. Create a new GitHub repo, then from this folder:
   ```bash
   git init && git add . && git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The *Deploy to GitHub Pages* workflow runs on every push to `main`. Your site appears at `https://<you>.github.io/<repo>/`.

No other configuration is needed: the workflow sets the base path from your repo name.

## Add to the library (the site updates automatically)

Put files in `public/library/<category>/`, commit and push (you can also drag-and-drop files in the GitHub web UI: **Add file → Upload files**).

| Folder | What to drop in | How it shows |
|---|---|---|
| `books/` | `.pdf` (reads in the browser), `.epub`, `.docx` (download) | Card + PDF viewer or download button |
| `docs/` | `.pdf`, `.docx`, `.md` | Same |
| `comics/` | A **folder of images** (`01.jpg`, `02.jpg`, …) = one comic, or a `.pdf` | Scrolling page viewer |
| `videos/` | `.mp4` / `.webm` files, **or** a `links.json` of YouTube / Vimeo links | Video player or embed |
| `stories/` | `.md` files | Rendered as a story page |

**Optional details** for any file: add a same-named `.json` next to it, e.g. `my-book.pdf` + `my-book.json`:
```json
{ "title": "My Book", "author": "Sean Wong", "description": "One line.", "tags": ["sleep", "balance"], "cover": "cover.jpg" }
```
For a comic folder, put a `meta.json` inside the folder. Stories can use front matter instead:
```md
---
title: The Kettle Ritual
author: Sean Wong
tags: story, morning
---
```
**Video links** — `public/library/videos/links.json`:
```json
[{ "title": "5-minute chair stretch", "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX", "description": "Gentle start." }]
```
Tips: GitHub rejects single files over 100 MB; host large videos on YouTube/Vimeo and use `links.json`. Keep images under ~1–2 MB (JPEG/WebP).

## Develop locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
```
`npm run dev` / `build` first run `tools/build-library.mjs`, which scans `public/library/` and writes `src/content/library.json`.

## Update the book from Word
The book/workbook text and images were converted from the original `.docx` files into `src/content/book.json` and `public/img/`. To regenerate after editing the Word files (needs `pandoc`, `python3`, `beautifulsoup4`, `Pillow`):
```bash
python3 tools/import_docx.py BOOK.docx WORKBOOK.docx
```

## Project layout
```
src/pages/        Home, BookIndex, ChapterPage, Trackers, Library, LibraryItemPage
src/components/   ui/ (shadcn: button, card, badge, input, tabs) + LibraryCard
src/content/      book.json (generated from Word) · library.json (generated from folders)
public/library/   ← your uploads
tools/            build-library.mjs · import_docx.py
.github/workflows/deploy.yml
```
Routing uses `HashRouter` (`/#/book/...`), so deep links work on GitHub Pages without extra setup.
