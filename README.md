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

### 🗂️ Showcase Projects from GitHub

The **My projects** section loads your public repositories dynamically from the GitHub API. A repository appears in the portfolio when it carries the GitHub topic **`portfolio-showcase`**:

```bash
gh repo edit OWNER/REPO --add-topic portfolio-showcase
```

Or add it from the repository page under **About → Topics**. Remove the topic to hide the project again — no code changes or redeploy needed. Up to 5 flagged repositories are shown, ordered by stars and most recent push.

The flag name, GitHub username, limit and cache duration live in [`src/config/showcase.ts`](src/config/showcase.ts).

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
