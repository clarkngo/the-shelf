# The Shelf

A small static site for showing friends the games, TV, movies and anime I love.

**Live site: https://clarkngo.github.io/the-shelf/**
No build step, no framework: plain HTML, CSS and JavaScript, ready for GitHub Pages.

## Files

| File | What it does |
| --- | --- |
| `data.js` | **The list.** Edit this to add, remove or change entries. |
| `index.html` | Page layout |
| `style.css` | Look and feel |
| `app.js` | Filters, search, the Grid / Shelf / Crate views and the detail popup |
| `images/` | Put your own cover images here (optional) |

## Adding something

Open `data.js`, copy one `{ ... }` block, paste it at the end of the list and edit it.
`category` must be one of `"game"`, `"tv"`, `"movie"` or `"anime"`.

- Fill in `my_take` with your own words, and it shows up as a quote in the popup.
- Set `rating` to a number from 1 to 10 to show a rating, or leave it as `null`.
- To use a real image instead of the generated cover, drop it in `images/` and set
  `cover: "images/your-file.jpg"`.

There are three ways to browse, and the site remembers the last one you picked:

- **Grid**: cover art in rows.
- **Shelf**: book spines on a bookcase, one shelf per category. Swipe along a shelf on a phone.
- **Crate**: flip through covers like records in a store bin. Swipe sideways or use the arrow keys, and press Listen to play a record's music.

Every item gets its own link, for example https://clarkngo.github.io/the-shelf/#final-fantasy-7.

To add a song that plays when the cover is clicked in the popup, give the entry
`music: { title, by, note, youtube: "<video id>" }`. The video id is the part after
`watch?v=` in a YouTube link, and the video must allow embedding.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

1. Create a new public repository on GitHub (for example `the-shelf`).
2. Push these files to it:

   ```bash
   git init
   git add .
   git commit -m "First version of The Shelf"
   git branch -M main
   git remote add origin https://github.com/<you>/the-shelf.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<you>.github.io/the-shelf/`.

If you name the repository `<you>.github.io`, the site lives at `https://<you>.github.io/` instead.
