# perovskino.com

Jekyll site for the commercial Perovskino, hosted on GitHub Pages from the repository
**`perovskinoweb/perovskinoweb.github.io`** and served at **https://perovskino.com**.
GitHub builds it automatically on every push: no Actions, no local build needed.

## Publish it (first time)

1. **Create the repository** in the `perovskinoweb` account, named exactly
   `perovskinoweb.github.io`, public, without README.
2. **Upload the contents of this folder** (not the folder itself) to the `main` branch:
   either drag and drop the files in the GitHub web page ("uploading an existing file"),
   or from a terminal:
   ```bash
   cd perovskino-web
   git init -b main
   git add .
   git commit -m "perovskino.com"
   git remote add origin https://github.com/perovskinoweb/perovskinoweb.github.io.git
   git push -u origin main
   ```
   Hidden files count: make sure `.gitignore` goes up too.
3. **Turn on Pages:** repository ▸ Settings ▸ Pages ▸ *Build and deployment* ▸ Source
   "Deploy from a branch", branch `main`, folder `/ (root)`. After a minute the site is at
   `https://perovskinoweb.github.io`. The build log is in the **Actions** tab
   ("pages build and deployment"); a red cross there means a build error, with the file and line.

## Custom domain perovskino.com

The `CNAME` file in this folder already contains `perovskino.com`. Then, in this order:

1. **Verify the domain in the account** (protects against domain takeover):
   your profile picture ▸ Settings ▸ Pages ▸ *Add a domain* ▸ `perovskino.com`.
   GitHub shows a TXT record (`_github-pages-challenge-perovskinoweb`); add it at your
   domain registrar, wait a few minutes and press *Verify*.
2. **Add these DNS records** at the registrar (delete any other A/AAAA/CNAME records for `@`
   and `www`, such as the registrar's parking page):

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |
   | CNAME | www | perovskinoweb.github.io |

   Keep the MX records of info@perovskino.com untouched: they are independent of the website.
   Do not create a wildcard record (`*`).
3. **In the repository** ▸ Settings ▸ Pages ▸ *Custom domain*: it should already show
   `perovskino.com` (read from `CNAME`); press *Save* if not. When the DNS check turns green,
   tick **Enforce HTTPS** (the certificate can take up to 24 h to appear).
   `www.perovskino.com` then redirects to `perovskino.com` automatically.

Check the DNS from a terminal with `dig perovskino.com +short` (should list the four
185.199.x.153 addresses) and `dig www.perovskino.com +short`.

## Where to edit what

```
_config.yml            site title, description, URL, blog settings
_data/models.yml       the four models: cards, envelope chart, "which model" tool, form options
index.html             home page = the list of sections, in order
_includes/home/*.html  one file per home section (hero, jvband, models, live, proof, sites, story, contact)
_includes/nav.html     top menu        _includes/footer.html   footer
_includes/logo.svg     wordmark (outlined Komika Axis)
_layouts/default.html  page frame (head, menu, footer, scripts)
_layouts/post.html     blog post page
blog/index.html        blog list           _posts/        the posts
assets/css/style.css   all styles          assets/js/main.js   hero animation, chart, tool, form
assets/img/            photos and figures
CNAME                  custom domain (do not delete)
```

- **Change a model** (limits or texts): edit `_data/models.yml`. The cards, the chart, the
  recommender and the form update together. The comments at the top explain each field.
- **Reorder or hide a home section:** move or delete its `{% include home/... %}` line in
  `index.html`.
- **Hero dimension lines:** `_includes/home/hero.html`, the two `<g stroke="#3a3d42">` groups and
  the three texts in `<g class="cotas">` (coordinates = image x + 220, image y).
- **Quote form:** `_includes/home/contact.html` (Web3Forms; the access key is public by design).
- **Links to the home sections from other pages** use `/#models` etc., so the menu works from
  the blog too.

## Writing a blog post

Create a file in `_posts/` named `YYYY-MM-DD-short-title.md`:

```markdown
---
layout: post
title: Six months of outdoor data on ParaSol
description: One or two sentences shown in the blog list and in link previews.
author: Emilio J. Juárez-Pérez
---

Text in Markdown. **Bold**, *italic*, [links](https://example.com), lists, tables…

![Alt text]({{ '/assets/img/my-figure.png' | relative_url }})
```

Put its images in `assets/img/`. On push, the post appears at
`/blog/YYYY/MM/DD/short-title/`, in the blog list and in the RSS feed (`/blog/feed.xml`).
A post dated in the future is not published until that date has passed and the site is rebuilt.

## Preview on your own computer (optional)

Needs Ruby. Once: `gem install bundler && bundle install`. Then `bundle exec jekyll serve`
and open http://localhost:4000. Uses the same Jekyll version as GitHub Pages (see `Gemfile`).
