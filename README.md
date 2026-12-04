# SafeGenAI

A practical guide to using AI safely: five rules, the risks to watch for, and a quick check-up.
Made by five Hampton University students for Google REACH 2026.

Live site: https://safegenai-google-reach-2026.github.io/SafeGenAI-Dashboard/

## Run it

It's a static site with no build step. Serve the folder and open it:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Layout

```
index.html          page shell, dialogs and the risk map
css/styles.css      tokens, layout, components, motion, accessibility, desktop
js/icons.js         line icons and the SafeGenAI logo
js/data.js          content: risks, rules, team, check-up questions
js/app.js           rendering, state and interactions
assets/             logo, favicons, team photos
```

Risk ratings in `js/data.js` are placeholders until the paper is final.
