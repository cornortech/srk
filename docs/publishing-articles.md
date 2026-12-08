# Publishing a new article

1. Open the file for its topic in `apps/university/src/data/articles/` and add an entry:

   ```ts
   {
     slug: "my-new-article",          // becomes /articles/my-new-article; never change it later
     title: "My New Article",
     topic: "Premiere Pro",
     topicSlug: "premiere-pro",       // also decides the author (see authors.ts)
     excerpt: "One or two sentences. Used on cards and as the meta description.",
     readTime: "6 min read",
     image: "/articles/my-new-article-1.webp",   // put the file in apps/university/public/articles/
     published: "2027-01-15",         // the real day it goes live
     content: [
       { type: "p", text: "..." },
     ],
   },
   ```

2. Add alt text for new images in `imageAlt.ts` (otherwise the title is used).
3. When you revise an article later, add or change `updated`. Leave `published` alone.
4. Run `npm run build:university`, then deploy.

The article then appears automatically in `/articles`, the homepage "Latest Articles"
section, `sitemap.xml` and its own Article structured data. The build stops if a date
is missing or malformed, or two articles share a slug.

A brand new topic also needs a line in `topics` (index.ts), `topicMeta` (types.ts) and
`topicAuthor` (authors.ts).
