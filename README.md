# Skeleton Loading Cards

Shimmering skeleton placeholders that turn into real content once it loads.
Built with plain **HTML, CSS and JavaScript**. No libraries, no build step.

<p>
  <img src="preview-loaded.png" width="260" alt="Loaded state" />
  <img src="preview-loading.png" width="260" alt="Loading state" />
  
</p>

## How it works

The cards contain their real text from the start. While the page has the
`loading` class, every element marked `sk` gets a transparent text colour and
an animated gradient, so the same markup acts as its own skeleton. Remove the
class and the real content shows. No duplicated HTML.

## How to use

1. Download or clone this folder.
2. Open `index.html` in your browser.
3. Click **Reload** to see the skeleton again.

## Use it with real data

`script.js` fakes a 2.5 second request with `setTimeout`. Replace that with
your own `fetch()`, fill the cards, then remove the `loading` class:

```js
async function load() {
  app.classList.add("loading");
  const data = await fetch("/api/team").then((r) => r.json());
  // ...put data into the cards...
  app.classList.remove("loading");
}
```

## Files

| File | What it does |
|------|--------------|
| `index.html` | The cards, marked with the `sk` class |
| `styles.css` | Card styles and the shimmer animation |
| `script.js` | Toggles the `loading` class |

## Customize

- **Shimmer colours:** change the three colours in the `linear-gradient` of `.loading .sk`.
- **Speed:** change `1.3s` in the `shimmer` animation.
- **Line widths:** change the `width` values of `.loading h2` and `.loading p`.

## Author

Made by [@helkajraoui](https://github.com/helkajraoui). Free to use in your own projects, and a credit is always appreciated.
