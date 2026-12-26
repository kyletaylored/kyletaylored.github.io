## Design system

Before adding UI, check [`src/components/README.md`](./src/components/README.md) — it maps every pattern in the design comps (`_reference/creative_engineer_design_system/`) to the actual component that implements it, flags which comp-derived components (Badge, Card) exist but aren't wired up yet, and documents a real CSS cascade-layers gotcha (`global.css` tag selectors must live in `@layer base` or they silently beat Tailwind utilities).

## Writing, posts and videos

Read these before writing or changing any copy, post or script:

- [`docs/voice.md`](./docs/voice.md): how Kyle writes. Applies to everything published here, including captions. No em dashes.
- [`docs/video.md`](./docs/video.md): how to turn a post into a video for TikTok, Instagram, YouTube, Facebook and X. It covers format and length, what each app pays for, script structure, filming, editing, posting, and the script template.
- [`docs/social.md`](./docs/social.md): the social posts that go with each one, what goes on which app, and when.

**Kyle wants each new post to come with a video.** Social video is part of the plan for the portfolio, consulting work and eventually ad money, so draft the script along with the post:

- Post: `src/content/articles/<slug>.md`
- Script and social posts: `docs/videos/<slug>.md`, in the same pull request

**Rules**

- Don't invent stories, opinions, quotes, numbers or results. Leave `[KYLE: what's missing]` in the draft and ask.
- Check technical claims against the project's repo.
- This repo and its issues are public. Don't name private repos, secret gists or customers.
- If a post or video shows Datadog, say "I work at Datadog" in it. Check with Kyle that their employer is fine with it before it goes out.
- Articles go live on their `pubDate`, Texas time, and the site rebuilds every morning. `draft: true` or a future date keeps a post off the public site completely, but both show up in `astro dev`. List articles with `getArticles()` from `src/lib/articles.ts`, never `getCollection('articles')`.
- The repo is public either way, so keep unfinished posts in their pull request.
- Kyle reviews and merges. Start each pull request by saying whether it needs their opinion or is only technical.

Planned posts are the [issues labeled `blog`](https://github.com/kyletaylored/kyletaylored.github.io/issues?q=is%3Aissue+label%3Ablog). Kyle's answers are in the comments.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
