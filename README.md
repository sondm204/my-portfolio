# Duong Minh Son — Portfolio

A React 19 + TypeScript portfolio, built with Vite, Tailwind CSS 4, Lucide icons, and tsParticles. The interface uses a charcoal and soft lime palette, editorial typography, scroll reveals, and a lightweight interactive particle background.

## Development

```sh
npm install
npm run dev
```

Open the URL printed by Vite, including `/my-portfolio/`. The base path is configured for the existing GitHub Pages deployment.

```sh
npm run build
npm run preview
```

## Content and customization

- `src/portfolio-data.ts`: profile, CV link, experience, selected projects, and skills.
- `src/Portfolio.tsx`: page sections, experience disclosures, mobile navigation, and contact form.
- `src/ParticlesBackground.tsx`: lazy-loaded tsParticles engine and slim bundle. Particle counts are lower on mobile; rendering pauses when the tab is inactive. A visible control pauses background motion, and system reduced-motion preferences disable it.
- `src/style.css`: semantic color tokens, typography, breakpoints, and animations.
- `DuongMinhSon_SoftwareEngineer_CV.pdf` in the project root: the source for the Download CV button. Replace this file with the latest exported PDF, then build and deploy. Vite gives the PDF a new content-based filename when it changes, so browsers retrieve the new version. The downloaded filename stays `DuongMinhSon_SoftwareEngineer_CV.pdf`. The copy in `public/` is no longer used by this button.
- `scripts/check-cv.mjs`: checks the PDF header/end marker and detects binary data damaged by text encoding before building. Problems produce a warning and do not block the website build; the PDF still needs to be replaced for downloading to work. Export PDFs from the original document; do not edit their binary contents in a text editor. These checks are not a full PDF parser.

Experience, education, technical skills, and community information follow the supplied December 2026 CV. Personal and team projects and their demo/source links are retained from the previous portfolio.

## Contact

Copy `.env.example` to `.env` and set `VITE_FORMSPREE_FORM_ID` to enable direct form delivery. Existing configuration is preserved. Without a form ID, the form opens a prefilled email draft. Direct email and telephone links also remain available.

The form validates required fields, preserves input on failure, and only reports a successful delivery after a successful API response.
