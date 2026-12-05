# SafeGenAI

A practical guide to using AI safely: five rules, the risks to watch for, and a quick check-up.
Made by five Hampton University students for Google REACH 2026.

The site also hosts the other REACH groups' work. **PromptWise** (`?site=promptwise`) covers prompt
engineering, AI bias and checking AI answers, with a prompt builder and two workshop activities.
SecureData is still marked "coming soon" in the header.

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
js/pw-data.js       PromptWise content, from the PromptWise team's deliverables
js/pw.js            PromptWise pages, prompt builder and practice activities
js/app.js           rendering, state, routing between group sites, interactions
assets/             logo, favicons, team photos (PromptWise's in assets/team/promptwise/)
```

Risk ratings in `js/data.js` are placeholders until the paper is final.
