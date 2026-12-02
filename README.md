# English Detective

A small static website to practise English, comparing Italian, Spanish and English.

- `index.html`: the page
- `css/style.css`: the look
- `js/app.js`: the engine (tabs, games, results, sharing)
- `js/topics/shared.js`: helpers used by all topics
- `js/topics/*.js`: the content, one file per topic (cards, theory table, game questions)

To add a topic: create a new file in `js/topics/`, copy the shape of an existing one, and add its `<script>` line in `index.html`.

Progress is saved only in the browser of the person using it.

When publishing a change, bump the `?v=` number on the css and js links in `index.html`, so browsers do not keep serving old copies.
