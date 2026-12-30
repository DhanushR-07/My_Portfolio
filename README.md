# Dhanush R — Portfolio Website

A responsive personal portfolio built with **React.js**, **Vite**, and plain **CSS**, featuring editorial serif typography (**Playfair Display** + **Urbanist**), a full-screen orange gradient hero with layered cutout lettering, scroll-reveal animations, expanding numbered skill rows, project showcase cards, and a Formspree contact form.

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Replacing Placeholders

All editable content and placeholder links live in [`src/data/portfolioData.js`](src/data/portfolioData.js):

1. **Portrait photo**:
   - Already integrated using `src/assets/dhanush-hero.png` (waist-up crop) and `src/assets/dhanush-about.png` (chest-up crop), with your original full-length cutout saved at `src/assets/dhanush-full.png`.
2. **Resume PDF**:
   - Already integrated at `public/Dhanush-R-Resume.pdf`. Replace that file whenever you update your resume.
3. **Project screenshots**:
   - Replace the 3 placeholder SVGs in `src/assets/projects/` (`hr-ai-chatbot.svg`, `streamsegment-ai.svg`, `hospital-booking.svg`) with real screenshots and update their imports in `src/data/portfolioData.js`.
4. **Social links & project URLs**:
   - Update `YOUR-GITHUB-USERNAME` and `YOUR-LINKEDIN-USERNAME` in `src/data/portfolioData.js`.
   - Add `liveUrl` values for deployed projects.
5. **Contact form (Formspree)**:
   - Sign up at [formspree.io](https://formspree.io/) and create a new form.
   - Replace `YOUR_FORMSPREE_FORM_ID` in `PROFILE.formspreeEndpoint` with your form ID.

## Deployment

### Vercel (Recommended)
1. Push this folder to a GitHub repository.
2. Import the repository on [vercel.com](https://vercel.com/).
3. Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
4. Click **Deploy**.

### Netlify
1. Push this folder to GitHub (or drag-and-drop `dist/` after running `npm run build`).
2. Build Command: `npm run build` · Publish Directory: `dist`.

### GitHub Pages
1. Install `gh-pages`: `npm install -D gh-pages`.
2. Add `base: '/<your-repo-name>/'` in `vite.config.js`.
3. Add scripts `"predeploy": "npm run build"` and `"deploy": "gh-pages -d dist"` to `package.json`, then run `npm run deploy`.
