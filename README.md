# Dream Church Devotions

A weekly devotion page for Dream Church in Columbia, South Carolina, built on the Book of Common Prayer (1979). Design matched to the Dream Liturgy page: same fonts, colors, arch markers, and section rhythm.

## What is on the page

- **Readings tab:** "This Week's Readings," Sunday through Saturday. The collect for the week sits at the top, then each day is labeled by the liturgical calendar (for example, Fourth Sunday of Advent, Christmas Day, or Saint Stephen) with the morning and evening psalms and the Daily Office readings appointed for that day. Each reading links out to the text in the NRSV. The current day is marked "Today."
- **Resources tab:** Pastor Joshua's bookshelf, grouped by category, with a short description of each book and a note on what it would be good for.

## Files

- `index.html`: the page and its design. Rarely changes.
- `week.js`: **the only file that changes week to week.** Date range, liturgical season, the collect, and the seven days of readings.
- `resources.js`: the bookshelf. Edit when a book is added or a description changes.
- `config.js`: church name, address, vision, and social links. Set once.
- `fonts/`: optional licensed webfonts (Dream Avenue, TT Drugs), same as the liturgy page. The page falls back gracefully without them.

## Weekly update

1. Open `week.js`.
2. Set `dateRange` and `season` for the coming week.
3. Replace the `collect` with the collect for that Sunday from the 1979 Book of Common Prayer.
4. Replace the seven `days` with the Daily Office psalms and readings for Sunday through Saturday. Watch for major feasts that interrupt the week (Christmas Day, Ash Wednesday, and the like), which have their own appointed readings.
5. Commit to `main`. If GitHub Pages is enabled, the page updates on its own.

Daily Office Lectionary cycle: Year One begins on the First Sunday of Advent before an odd-numbered year, Year Two before an even-numbered year. Advent 2026 begins Year One.

## Hosting

Static site, no build step. GitHub Pages from the `main` branch works as is. A custom domain such as `devotions.dreamcolumbia.com` can be pointed at it the same way `service.dreamcolumbia.com` points at the liturgy page.

## Sources

Collects, psalms, and reading appointments are from The Book of Common Prayer (1979). Scripture text is not reproduced on the page; readings link to the NRSV text.
