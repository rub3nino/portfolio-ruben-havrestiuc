# Portfolio — Ruben Havrestiuc

Static portfolio: HTML, CSS and JavaScript, no dependencies. Two views: the interactive terminal in `index.html` (with a static overview for crawlers and for browsers without JavaScript) and the classic view in `cv.html`.

**Update:** edit `data.js`, run `node build.mjs --pdf` (Node ≥ 18, nothing to install; Google Chrome for the PDF), commit the result. The build renders `cv.html`, the static overview and JSON-LD of `index.html`, and prints `cv.html` to `cv/Ruben_Havrestiuc_CV_EN.pdf` (A4, 12 mm margins, 2 pages). `node build.mjs` alone skips the PDF. If Chrome is not in the usual place, set `CHROME=/path/to/chrome`.

**Live:** https://rub3nino.github.io/portfolio-ruben-havrestiuc/ · Licence: [MIT](LICENSE)
