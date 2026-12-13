# Writing a blog post

Create a plain text file in `portfolio/posts/`, for example `2026-12-13-my-project.en.txt`. Use a real publication date, a unique lowercase slug with hyphens, and either `.en.txt` or `.it.txt`. To translate a post, use the same date and slug in both files.

The first line is the headline and the second is the summary. Leave a blank line between paragraphs. Start a section heading with `## ` and give it its own paragraph.

```text
What I learned building a shipping calculator
A short description that also appears in search metadata and the blog archive.

Write the opening paragraph here.

## The first test

Write the next paragraph here.
```

Run `node portfolio/build.mjs` from the repository root. Open `dist/combined/blog.html` to review the result. The build generates both language archives, the latest three articles on each homepage, individual article pages, language links and `dist/combined/sitemap.xml`. A post with no translation links to the other language’s archive. Keep unfinished drafts outside the posts folder. Every matching file is included immediately.

Edit the source pages in `portfolio/en/` and `portfolio/it/`. Their first two lines are the title and meta description, followed by the main HTML. The stylesheet is `dist/combined/combined.css`. Generated HTML is overwritten on each build. Removing a post source removes its generated page on the next build.

The default public base is `https://shner-elmo.github.io/zalman-portfolio/combined/`. Preserve the sibling assets, Orbit scripts, Atlas illustrations, and résumé PDF when deploying. For a different public URL, set `SITE_URL` to the complete HTTPS base ending in a slash when building. After deploying, submit the resulting sitemap URL in Google Search Console.
