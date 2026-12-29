# 📌 Portfolio Frontend

This repository contains the **frontend code for my personal portfolio webpage** built with modern web technologies. The site showcases my projects, skills, and contact information in a clean and responsive layout.

> [!NOTE]
> Huge thanks to [Maria Medina](https://www.linkedin.com/in/maria-medina-polo-79002b138/) that designed the entire UI/UX of the project.

---

### 🚀 Features

- Professional portfolio website
- Responsive design for all screen sizes
- Highlights projects, skills, and contact info
- Easy to customize and deploy

---

### 🛠️ Tech Stack

- **Framework:** React 19 with TypeScript
- **Build tool:** Vite 7 (React plugin)
- **Styling:** CSS
- **Linting:** ESLint
- **Package manager:** [pnpm](https://pnpm.io/)

---

### 🧩 Getting Started

> [!IMPORTANT]
> This project uses **pnpm**. Please avoid using `npm` or `yarn` so the dependency versions stay in sync with the committed `pnpm-lock.yaml`. `package-lock.json` and `yarn.lock` are ignored on purpose.

**Prerequisites**

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- [pnpm](https://pnpm.io/installation) (install it with `corepack enable pnpm` or `npm install -g pnpm`)

**1. Clone the repository**

```bash
git clone https://github.com/JonathanPinilla/portfolio-frontend.git
cd portfolio-frontend
```

**2. Install dependencies**

```bash
pnpm install
```

**3. Run the development server**

```bash
pnpm dev
```

### 🗂️ Showcase Projects

The projects in **My projects** are defined in [`src/content/projects.ts`](src/content/projects.ts). To add, remove or reorder a project, edit the `showcaseProjects` array in that file. Each entry has a title, description, repository link, technologies, highlights, an optional live demo link and optional links to related repositories.

The list is kept in code on purpose. Loading it from the GitHub API in the browser stops working once GitHub's unauthenticated rate limit (60 requests per hour per IP) is reached.

### 🌐 Languages

The site is available in **English** (the default) and **Spanish**. Visitors switch languages with the toggle in the header, and their choice is remembered in the browser (`localStorage`).

- UI copy lives in [`src/i18n/en.ts`](src/i18n/en.ts) and [`src/i18n/es.ts`](src/i18n/es.ts). `en.ts` is the source of truth and `es.ts` is typed against it, so TypeScript reports any missing or extra key.
- Translatable content (navigation labels, project descriptions, highlights and repository links) is stored per locale as `{ en, es }` in [`src/content/portfolio.ts`](src/content/portfolio.ts) and [`src/content/projects.ts`](src/content/projects.ts).
- Terminal-styled titles such as `_About me`, `_My projects`, `[STACK]` or the process-diagram steps are part of the site's theme and stay in English in both languages.

### 📜 Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |

### 📦 Build & Deploy

To create a production build:

```bash
pnpm build
```

Deploy the generated `dist/` folder to platforms like **Netlify**, **Vercel**, or **GitHub Pages**.

### 📬 Contact

Feel free to explore the project or reach out for collaboration.

**Jonathan Pinilla - 2026**
