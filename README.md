# Carl Lawrence S. Poblacion — Personal Portfolio

A minimalist, responsive personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide Icons.

## Project Structure

- `src/data/` — Editable content modules (`profile.ts`, `skills.ts`, `projects.ts`, `education.ts`, `certificates.ts`)
- `src/sections/` — Individual page sections (`HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `EducationSection`, `CertificatesSection`, `ContactSection`)
- `src/components/` — Reusable UI components (`Navbar`, `ProjectCard`, `ProjectModal`, `CertificateModal`, `CvNoticeModal`, `Footer`)
- `src/hooks/` — Custom hooks (`useTheme`, `useCvDownload`)
- `public/` — Static assets including `images/`, `certificates/`, and `resume.pdf`

## Updating Your Content

1. **Profile & Bio**: Edit `src/data/profile.ts`.
2. **Skills**: Add or update categories and items in `src/data/skills.ts`.
3. **Projects**: Edit `src/data/projects.ts` and place project images in `public/images/`.
4. **Education**: Update tertiary degree, dates, coursework, or achievements in `src/data/education.ts`.
5. **Certificates**: Add certificate image files in `public/certificates/` and register them in `src/data/certificates.ts`.
6. **Resume / CV**: Place your PDF resume at `public/resume.pdf`. The Download CV buttons automatically detect and download it once present.

## Development & Build

```bash
npm install
npm run dev
npm run build
```
