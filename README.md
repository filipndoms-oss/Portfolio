# Filip Noah Doms — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and lucide-react.

## Run locally

1. Install Node.js (the current LTS release is recommended).
2. Open a terminal in this project folder.
3. Install the project packages:

   ```sh
   npm install
   ```

4. Start the local development server:

   ```sh
   npm run dev
   ```

5. Open the local address Vite prints, usually `http://localhost:5173`.

To make a production build locally, run `npm run build`. Preview the build with `npm run preview`.

## Edit your content

Update `src/data/content.ts`. Project entries are deliberately empty until real projects are ready. Contact handles remain placeholders; the supplied inbox and Discord self-links were not usable profile/contact links. The WhatsApp number is intentionally omitted and marked for guardian-approved publication.

The contact form validates in the browser and shows a demo confirmation. It does not send, store, or transmit messages. Connect a trusted form service or backend before using it as a real contact form.

## Deploy free with Vercel

1. Put this project in a Git repository and push it to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository. Vercel detects Vite automatically; use build command `npm run build` and output directory `dist` if asked.
4. Choose **Deploy**. Vercel has a free Hobby plan for personal projects; check its current terms before publishing.

## Deploy free with Netlify

1. Push the project to a Git repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Set build command to `npm run build` and publish directory to `dist`.
4. Choose **Deploy site**. Netlify offers a free plan; review current plan limits before publishing.

Both hosts can rebuild the site when you push updates to the connected branch. No environment variables are needed for this front-end demo.
