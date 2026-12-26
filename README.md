# Personal Engineering & Research Portfolio

A static personal portfolio built with Astro, TypeScript, and Tailwind CSS. It is a clean foundation for engineering projects, research, publications, and a professional CV.

## Local development

```sh
npm install
npm run dev
```

Open the local address Astro prints (normally `http://localhost:4321`). Run `npm run build` to generate the static production site and `npm run preview` to inspect that build locally.

## Structure

```text
src/
  components/     Shared navigation, footer, page hero, and project card
  content/pages/  Markdown content for the main pages
  content/projects/  Markdown engineering projects
  content/research/  Markdown research projects
  layouts/        Shared page shell and metadata
  pages/          File-based routes for every portfolio section
  styles/         Global Tailwind import and design tokens
public/           Static assets (add a resume PDF here)
```

## Adding research

Create a Markdown file in `src/content/research/` using the frontmatter in `example-project.md`. The Research page and its individual static route will be generated automatically.

## Editing pages

Edit the corresponding Markdown file in `src/content/pages/` (for example, `index.md` for Home or `about.md` for About). The fields between the opening `---` lines set the page title, eyebrow, heading, and introduction; the Markdown below them is the page body. Use ordinary Markdown headings, lists, links, and images. Place an image alongside the Markdown file and reference it with `![Description](./image.jpg)`. The project and research listings are generated from their respective content folders, following the page text. Shared navigation and layout are still managed in `src/components/` and `src/layouts/`.

The home page also displays up to three engineering and three research cards, selected alphabetically by title from those same Markdown folders. Edit the project files to change their cards.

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

## GitHub Pages

The site builds as static output. The included workflow deploys it when changes are pushed to `main`. Before enabling GitHub Pages, set the repository's Pages source to **GitHub Actions**, and replace `PersonalWebsite` in `astro.config.mjs` if the repository name changes. Optionally set a `SITE_URL` repository variable to your canonical `https://<username>.github.io` URL.
