# Personal Engineering & Research Portfolio

A static personal portfolio built with Astro, TypeScript, and Tailwind CSS. It is a clean foundation for engineering projects, research, publications, and a professional CV.

## Local development

```sh
npm install
npm run dev
```

Open the local address Astro prints (normally `http://localhost:4321/`). Run `npm run build` to generate the static production site and `npm run preview` to inspect that build locally.

## Structure

```text
src/
  components/     Shared navigation, footer, page hero, and project card
  content/pages/  Markdown content for the main pages
  content/projects/  Markdown engineering projects
  content/research/  Markdown research projects
  content/personal/  Markdown personal projects and activities
  layouts/        Shared page shell and metadata
  pages/          File-based routes for every portfolio section
  styles/         Global Tailwind import and design tokens
public/           Static assets (add a resume PDF here)
```

## Adding research

Create a Markdown file in `src/content/research/` using the frontmatter in `example-project.md`. The Research page and its individual static route will be generated automatically.

You can write LaTeX math in Markdown: use `$Ti_{3}C_{2}$` for inline math, or put an equation between `$$` markers on separate lines for a centered display equation. Escape a literal dollar sign as `\$` when needed. Math is rendered at build time using KaTeX.

For research, engineering, and personal projects, you can add an optional date range in the frontmatter, for example `dates: "May 2025 - July 2026"` or `dates: "May 2025 - Present"`. It appears below the project summary. Leave it out if you do not want dates shown.

## Editing pages

Edit the corresponding Markdown file in `src/content/pages/` (for example, `index.md` for Home or `about.md` for About). The fields between the opening `---` lines set the page title, eyebrow, heading, and introduction; the Markdown below them is the page body. Use ordinary Markdown headings, lists, links, and images. Place an image alongside the Markdown file and reference it with `![Description](./image.jpg)`. The project and research listings are generated from their respective content folders, following the page text. Shared navigation and layout are still managed in `src/components/` and `src/layouts/`.

The home page also displays up to three cards from each of the engineering, research, and personal collections, selected alphabetically by title. Edit the project files to change their cards.

The home introduction is controlled by `eyebrow`, `heading`, and `intro` in `src/content/pages/index.md`. To replace the portrait placeholder, put a photo next to that file and add `portrait: "./your-photo.jpg"` and `portraitAlt: "A description of the photo"` to its frontmatter.

The introduction slideshow uses the `slideshow` list in `src/content/pages/index.md`. Add or remove entries with an `image` path relative to that file and an `alt` description. The first image appears first; images advance every five seconds. Visitors can use the controls to move between images or pause playback. If the slideshow list is empty, the existing `portrait` field is used instead.

## Adding personal projects and activities

Copy `src/content/personal/example-activity.md` and edit its title, summary, tags, and body. Each file gets a card and its own page. Images and optional `previewImage` / `previewAlt` fields work just as they do for engineering projects. Edit `src/content/pages/personal.md` to change the introduction on the listing page.

## Adding engineering projects

Copy `src/content/projects/example-project.md`, give the copy a descriptive filename, and edit its title, summary, tags, and Markdown sections. Each file automatically appears on the Engineering Projects page and gets its own scrollable page. To add images, place them beside the Markdown file and use `![Description](./image.jpg)` in its body. You can add as many paragraphs, headings, and images as you need. Delete the example once you have your own projects.

For a card preview image, add `previewImage: "./folder/image.jpg"` and `previewAlt: "Description of the image"` between the opening `---` lines in a project or research Markdown file. The path is relative to that Markdown file. Both fields are optional; entries without an image retain a text-only card. Preview images are cropped to fit the card.

To control image size and alignment, wrap the Markdown image in a div, with blank lines around the image:

```md
<div class="image-right image-medium">

![Description](./image.jpg)

</div>
```

Use `image-left`, `image-right`, or `image-center`, and `image-small`, `image-medium`, or `image-large`. On narrow screens, images stay within the page instead of floating beside text. Keep the Markdown image syntax so Astro can process the file.

By default, text wraps around left- and right-aligned images on wider screens. Add `image-inline` to put an image on its own line, with text above and below instead:

```md
<div class="image-inline image-right image-medium">

![Description](./image.jpg "Optional caption")

</div>
```

Combine `image-inline` with `image-left`, `image-center`, or `image-right` to choose its position. Keep a size class if you want to control its width.

To add an optional caption beneath a standalone image, put it in quotes after the image path:

```md
![Description for screen readers](./image.jpg "Caption shown under the image")
```

This works inside the same alignment and size wrappers shown above. Leave out the quoted text for an image without a caption. Keep the description and caption distinct: the description explains the image for accessibility, while the caption is visible to everyone.

## GitHub Pages

The site builds as static output at `https://pchettr.github.io/`. The included Astro workflow deploys pushes to `main` through GitHub Actions. If the username or repository name changes, update `site` and `base` in `astro.config.mjs`. For documents placed in `public/`, link to `/filename.pdf` in Markdown; files in `public/` are published as-is. Images referenced relative to Markdown files are processed by Astro.
