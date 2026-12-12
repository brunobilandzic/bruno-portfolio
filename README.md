# Bruno Bilandžić — Portfolio

A Croatian and English personal portfolio built with the Next.js App Router, JavaScript and Tailwind CSS. Both homepages and all six project pages are generated at build time.

## Run locally

Requires Node.js 22 or newer. Node.js 24 is recommended.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) to choose a language. Run `npm run lint` and `npm run build` to check the source and export the production site to `out/`.

For a LAN preview, set `DEV_ORIGIN_HOST` in `.env.development.local` to the exact hostname or IP used in the browser, without the scheme or port. Restart the development server after changing it so Next.js can serve its development JavaScript to that origin.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app/(entry)/` | Static language selection at `/` |
| `src/app/(localized)/[locale]/` | Croatian and English homepages and case studies |
| `src/app/globals.css` | Tailwind entry, design tokens and responsive styles |
| `src/components/` | Shared navigation, layout and project presentation |
| `src/content/site.js` | Contact details, translations, certifications and selected work |
| `src/content/projects.js` | Project copy, links, technology stacks and screenshots |
| `src/lib/seo.js` | Canonicals, language alternates and social metadata |
| `src/lib/structured-data.js` | JSON-LD for the website, profile pages and project case studies |
| `public/` | Local images, social preview and site icon |

## Update the content

Edit both `en` and `hr` entries, including their `seo` titles and descriptions, when changing localized content. Each project slug produces matching routes in both languages. To add screenshots, place optimized WebP files in `public/projects/` and add an entry to the project's `screenshots` array with `src`, `width`, `height` and `alt: { en, hr }`. Add `smallSrc` when a 720 px wide copy is available. The first screenshot appears on the homepage and all entries appear in the case study. Set `socialImage` to a 1200 × 630 image in `public/social/` for a project-specific sharing card.

Certificate captions and image paths are stored in `src/content/site.js`. The gallery loads the smaller WebP `preview` from `public/certificates/` and links to the original `image`. Project descriptions and implementation details draw from the supplied brief and the public [FVTracker](https://github.com/brunobilandzic/fvtracker), [SpomenarApp](https://github.com/brunobilandzic/spomenarapp), [Driving School](https://github.com/brunobilandzic/driving-school) and [VegMe](https://github.com/brunobilandzic/vegme) repositories.

### Refresh Pogon Studio previews

Run `npm run studio:refresh` after publishing updates to Pogon Studio, Vučna služba Deva or Physics Tutoring (Jana Fizika). It captures the current public homepages in headless Chrome and updates the WebPs in `public/studio/`. Deva and Physics Tutoring get desktop images at 480 and 960 px wide and a separate mobile capture from a 390 × 844 touch viewport. The command uses Playwright and Sharp from the existing sibling checkout `../pogon-studio`. Set `POGON_STUDIO_DIR` if that checkout lives elsewhere, or `STUDIO_CHROMIUM_CHANNEL` to use an installed Chromium channel such as `msedge`.

Review the changed images before committing them. If a capture fails, the command keeps that project's last saved previews, reports the error and continues with the remaining sites. The static build uses the saved files and works offline.

### Contact form

Both language versions send inquiries to `person.email` through FormSubmit. The visitor's email is used as the reply-to address. After deployment, submit a test inquiry from the public site and confirm the activation email in Outlook. Then send a second inquiry and verify delivery and reply-to. With JavaScript, the form shows submission status inline. Changing the recipient requires activating the form for the new inbox. [FormSubmit setup](https://formsubmit.co/)

## Production indexing and domains

The production origin for metadata and the sitemap is `https://brunobilandzic.from.hr/`. Vercel builds for the Production environment enable indexing when **Automatically expose System Environment Variables** is enabled. If system variables are disabled, set `SITE_INDEXABLE=true` in the Production environment only. Preview and development pages emit `noindex, nofollow`. A plain local `npm run build` also emits `noindex, nofollow`. To verify production output locally, run the build once with `SITE_INDEXABLE=true` in the shell environment.

In **Vercel → Project → Settings → Domains**, connect `brunobilandzic.from.hr` directly to Production. Set the `www.brunobilandzic.from.hr` alias and any public production `*.vercel.app` project alias to redirect permanently (308) to `brunobilandzic.from.hr`, preserving the path. Vercel manages these host redirects because the portfolio is a static export. See [Vercel domain redirects](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting).

## Deploy to Cloudflare Pages

1. Push the project source and lockfile to a Git repository and import it in **Workers & Pages → Create application → Pages**.
2. Choose **Next.js (Static HTML Export)** and set the build command to `npm run build` and the build output directory to `out`.
3. Set `NODE_VERSION` to `24` and add `SITE_INDEXABLE=true` to the Production build environment only.
4. Attach `brunobilandzic.from.hr` as the production domain.

For a Direct Upload project, build with `SITE_INDEXABLE=true` when preparing the production export and upload `out/` as the site files. See the [Cloudflare Pages static export guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
