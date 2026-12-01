# Personal portfolio site

An Astro portfolio prepared for GitHub Pages. It has a project archive with year timelines, category and year filters, newest/oldest ordering, Markdown-powered project pages, optional video embeds, and interactive `.glb` model display.

## Run locally

Requires Node.js 22.23.4 or later. From this folder:

```powershell
npm install
npm run dev
```

Open the local URL printed in the terminal. To create the production files locally, run `npm run build`; the output goes to `dist/`.

## Add a project

1. Copy `templates/project.md` to a new Markdown file, for example `src/content/projects/robot-room.md`.
2. Fill in the title, summary, start/end dates, facets, tags, and project write-up. The filename becomes the project URL.
3. Add values under `facets.type`, `facets.area`, and `facets.method`. A project may belong to many values and appears in each matching timeline. Within a facet group, selected values use “any”; selections across groups combine. The archive also supports year filtering, newest/oldest sorting, and shareable filter URLs.
4. Add media under `public/media/<project-slug>/` and reference it with a path beginning `/media/`.
5. For video, add a YouTube or Vimeo embed URL to `videoEmbed` in the frontmatter.
6. For interactive 3D, export an optimized GLB and set `model` to its public path, such as `/media/robot-room/model.glb`.

Keep source CAD files and large raw video outside the deployed site. GitHub Pages has a 1 GB published-site limit and a recommended 1 GB source repository limit; use an external media host for large assets. Compress images and GLB files for web delivery.

## Publish on GitHub Pages

1. Create a GitHub repository named exactly `<your-github-username>.github.io`.
2. Put the contents of this folder at the repository root and push the `main` branch.
3. In the repository, open **Settings → Pages** and set the publishing source to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on each push to `main`.
5. The site will be available at `https://<your-github-username>.github.io/` after the first successful workflow.

For a custom domain, configure it in GitHub Pages settings and add the DNS records at your domain provider. This project is configured for the root URL of a user site. A repository site at `/<repository>/` needs an Astro `base` path.

## Before launch

Replace `Your Name`, the intro, email, GitHub link, and résumé link in `src/`. Review project facts and media rights before publishing. GitHub Pages sites are public.
