---
status: active
author: stephen+claude
updated: 2026-12-24
paths:
  - "vercel.json"
  - "vite.config.ts"
  - "index.html"
  - "src/main.tsx"
  - "src/app/{routes,cv-route}.ts"
  - "src/app/prerender.tsx"
  - "src/app/pages/**"
  - "public/{robots.txt,sitemap.xml}"
---

# Howe Creative: pages and search

- Only the home page is in search and `sitemap.xml`; the CV, archive and case studies stay out (10 December 2026; ARCHITECTURE.md, Pages and search).
- Give a new page route its own rewrite in `vercel.json`, or it returns 404.
