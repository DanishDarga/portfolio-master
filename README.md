# Danish Ahmed Darga - Portfolio

A personal developer portfolio built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- Responsive portfolio sections for profile, learning, assignments, skills, projects, and contact
- Smooth navigation and mobile menu
- EmailJS-powered contact form
- Accessible icons and external links
- Dark theme with reusable glass-card and gradient styles

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- EmailJS

## Local Development

Prerequisites:

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:8080`.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

The production output is written to `dist/`.

## Contact Form Configuration

Create a local `.env` file from the example:

```bash
cp .env.example .env
```

Then add values for these variables:

```text
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Create an EmailJS account, add an email service, and configure a template that accepts `from_name`, `from_email`, and `message`.

For GitHub Pages or another static host, set the variables in the deployment provider's environment settings. Never place private credentials in `VITE_*` variables; Vite exposes these values to browser code.

## Deployment

This app can be deployed as a static Vite site. Use `dist/` as the publish directory on your preferred hosting platform.

## Links

- GitHub: https://github.com/DanishDarga
- LinkedIn: https://www.linkedin.com/in/danish-ahmed-darga-0b3009246
- Email: mailto:danishdarga@gmail.com
