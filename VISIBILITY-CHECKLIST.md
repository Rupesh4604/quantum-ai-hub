# Visibility Checklist — both projects

Things only you can do (they're GitHub/Google settings, not files). Ordered by impact.

## quantum-ai-hub (github.com/Rupesh4604/quantum-ai-hub)

**On GitHub (Settings / About panel):**

1. **About description**: `Curated, searchable index of quantum machine learning research — papers, deep-dive analyses, hardware, and conference deadlines (2009–2026)`
2. **Website field**: `https://quantum.rupeshmediboyina.dev/`
3. **Topics** (this is how people find repos on GitHub): `quantum-computing`, `quantum-machine-learning`, `qml`, `quantum-nlp`, `awesome-list`, `research-papers`, `variational-quantum-circuits`, `quantum-algorithms`, `machine-learning`, `deep-learning`
4. **Social preview image** (Settings → General → Social preview): upload a 1280×640 PNG. Render `assets/readme/hero.svg` to PNG for this — it's what shows when the repo is shared on X/LinkedIn/Slack.

**Search engines:**

5. **Google Search Console** (search.google.com/search-console): add `rupesh4604.github.io` as a domain property, submit both sitemaps (`/sitemap.xml` and `/quantum-ai-hub/sitemap.xml`). This is the single biggest lever for Google indexing.
6. **Bing Webmaster Tools**: import from Search Console (one click).

**Community (where the audience actually is):**

7. Submit to awesome lists via PR: [awesome-quantum-machine-learning](https://github.com/krishnakumarsekar/awesome-quantum-machine-learning), [awesome-quantum-computing](https://github.com/desireevl/awesome-quantum-computing)
8. Share on r/QuantumComputing, X (#quantumcomputing #QML), and LinkedIn — one post per major update, e.g. "added HyQuT analysis".
9. Add the link to your GitHub profile README, IIT Bombay page, and email signature.
10. When you cite/discuss a paper on the site, tag its authors when sharing — researchers reshare trackers that cover their work.

## Blog (github.com/Rupesh4604/rupesh4604.github.io)

**On GitHub:**

1. **About description**: `Personal blog — machine learning series, book notes & ideas. Jekyll template with series threading, Lunr search, and dark mode`
2. **Topics**: `jekyll`, `jekyll-theme`, `github-pages`, `blog`, `blog-template`, `dark-mode`, `lunr`
   (the `jekyll-theme` topic gets template-seekers — your series-threading feature is a real differentiator)
3. **Social preview**: render `assets/readme/hero.svg` to 1280×640 PNG and upload.

**Search engines:**

4. Covered by the same Search Console property as above; `jekyll-sitemap` already generates the sitemap.

**Content growth (what actually ranks):**

5. Post consistently — series are great for SEO because parts interlink.
6. Cross-post excerpts to dev.to / Medium with a canonical link back to your blog (both platforms support `canonical_url` — no duplicate-content penalty, pure referral).
7. Share each Transformers part on r/learnmachinelearning and Hacker News (Show HN works for the series as a whole).
8. Link the blog and the hub to each other — you have two related sites; internal cross-links help both rank.

## Already fixed in the repos (just push)

- README redesigns with SVG heroes (both repos)
- quantum-ai-hub: wrong live-site URL in README badge and `_config.yml` (`rupesh-iitb` → `rupesh4604`), email typo (`gamil.com`), canonical/OG/JSON-LD tags on index + all 6 paper pages, `sitemap.xml`, `robots.txt`
- blog: double-slash canonical bug (`url` trailing slash in `_config.yml`), `robots.txt`
