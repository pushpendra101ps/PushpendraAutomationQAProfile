# Automation QA Portfolio

A single-page portfolio site built with plain HTML5, CSS3 and vanilla JavaScript. It needs no build step and no dependencies.

## Edit your content
All text on the page comes from **`js/data.js`**. It is filled in from the LinkedIn profile. Skill-bar percentages are estimates you can adjust.
To show a **Download CV** button, add your PDF (e.g. `assets/Pushpendra_Singh_CV.pdf`) and set `resume` to that path. Add your GitHub URL in `contact.github` to show it.

## Run locally
Open `index.html` in a browser, or run:
```
python -m http.server 8000
```

## Deploy to GitHub Pages
1. Create a repo named `<your-username>.github.io` (or any name).
2. Push the contents of this folder (`index.html` must be at the repo root).
3. Go to repo **Settings → Pages → Source: Deploy from a branch → `main` / root**.
4. The site goes live at `https://<your-username>.github.io/` within a minute or two.

## Features
- Dark and light theme. Your choice is saved, and the site follows your system setting by default.
- Animated "test run" terminal and typed role headline.
- Skill cards you can filter by category, with animated proficiency bars.
- Experience timeline, project cards with metrics, certifications.
- The contact form checks its fields, then opens the visitor's email app (works on a static host).
- Responsive layout, a mobile menu and keyboard access. Animations are turned off for visitors who set their system to reduce motion.
