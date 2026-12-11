### Termux.dev

This is the source repository for [termux.github.io](https://termux.github.io) and its custom domain [termux.dev]. The [termux.org] is redirected to [termux.dev]. The [termux.com](https://termux.com/) was previously mirrored from [termux/termux.com](https://github.com/termux/termux.com), but is now redirected to https://play.google.com/store/apps/details?id=com.termux.
##



## Run locally

Install [Node.js](https://nodejs.org) 20 or newer, then run

```
npm install
npm run dev
```

to start a local server at http://localhost:3000. Use `npm run build` to create the static site in the `out` directory.
##



## Project layout

- `content/posts/<language>/<category>/YYYY-MM-DD-POST_TITLE.md`: posts
- `content/pages/<language>/*.md`: docs, donate, security and privacy policy pages. A page that is missing for a language falls back to the `en` page.
- `content/data/i18n.json`: texts of the home page, navigation and post lists, for all languages
- `content/redirects.json`: old URLs that redirect to new ones
- `public/assets`: images and other asset files, available at `/assets/...`
- `app`, `components`, `lib`: the Next.js site itself
##



## Add New Category For Posts

1. Create the directory `content/posts/<language>/<category_name>`, like `content/posts/en/general`.

2. Add `<category_name>` to the `CATEGORIES` list in `lib/content.ts`.

3. Add the translations for the category to `content/data/i18n.json` under `<language>.posts` with the `<category_name>` key (link text on the posts page) and the `<category_name>_posts` key (title of the category page).
##



## Add New Post In Category

1. Add the file for the `en` language post at `content/posts/en/<category_name>/YYYY-MM-DD-POST_TITLE.md`, like `content/posts/en/general/1970-01-01-post-title.md`. The site creates the route `/en/posts/general/1970/01/01/post-title` for it (the old `.html` address keeps working). For translations to other languages, create a file at `content/posts/<language>/<category_name>/YYYY-MM-DD-POST_TITLE.md`. The front matter title must be language specific. You can also add `last_modified_at` and `author` key values in the front matter.

```
---
title:  "Post Title"
page_ref: /posts/<category_name>/YYYY/MM/DD/<post_basename>.html
---

Post Content
```

2. Add any asset files used by the post under the `public/assets/posts/globals/<category_name>/YYYY-MM-DD-POST_TITLE` or `public/assets/posts/<language>/<category_name>/YYYY-MM-DD-POST_TITLE` directory, and link to them with `[Text Asset](/assets/posts/globals/general/1970-01-01-post-title/asset.txt)` or `![Image Asset](/assets/posts/globals/general/1970-01-01-post-title/asset.png)`.

3. Ensure that the first paragraph of the post is just a short description of the post, since that text shows in the posts list for the category.

4. Each post must have the `page_ref` key in its front matter, with its unique absolute path on the site without the language prefix. All translations must have the same `page_ref` and should equal the english file name. This allows alternate translations to have different language specific filenames, but the same reference, so that the language switch can find them.
##


[termux.dev]: https://termux.dev
