# Shabthika Rai — Developer Portfolio

A clean, interactive personal portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

## Project Structure

```text
├── index.html                  # SEO meta tags, OpenGraph cards, Google Fonts
├── src/
│   ├── assets/images/          # Portfolio artwork and project visuals
│   ├── components/             # Modular UI sections (Hero, About, Projects, Skills, etc.)
│   ├── data/portfolioData.ts   # All text, projects, skills, timeline, and links in one place
│   ├── hooks/                  # Theme toggle and scroll-reveal hooks
│   ├── App.tsx                 # Main page assembly
│   ├── index.css               # Tailwind CSS & custom animations
│   └── main.tsx                # React entry point
└── package.json                # Project scripts and dependencies
```

---

## 1. Set Up & Install Dependencies

Make sure you have **Node.js (v18 or newer)** installed from [nodejs.org](https://nodejs.org/).

1. Download or clone this project folder onto your computer.
2. Open the folder in **VS Code** (`File -> Open Folder...`).
3. Open the VS Code terminal (`Ctrl + \`` or `Terminal -> New Terminal`).
4. Install all required packages:

```bash
npm install
```

## 2. Run Locally in VS Code

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal (for example `http://localhost:3000` or `http://localhost:5173`) in your browser. Changes you save in VS Code will update automatically.

## 3. Customize Text, Images, Skills & Links

Almost everything you will want to update lives inside **`src/data/portfolioData.ts`**:

- **Personal Bio & Contact Links**: Edit `PERSONAL_INFO` (`email`, `linkedin`, `github`, `heroDescription`).
- **About Me**: Edit the `ABOUT_PARAGRAPHS` array.
- **Projects**: Edit `PROJECTS` to update descriptions, highlights, technology tags, or add a new project object.
- **Skills (Add / Remove Easily)**: Inside `SKILL_CATEGORIES`, add or remove items from any category's `items` list (`Programming`, `Web Development`, `Tools & Platforms`, `Other Areas of Interest`).
- **Images**: Place new `.jpg` or `.png` images inside `src/assets/images/` and update the `image` path string (for example `"/src/assets/images/my_new_project.jpg"`).
- **SEO Title & Description**: Update `<title>` and `<meta name="description">` in `index.html`.

## 4. Upload to GitHub

1. Create a new repository on [github.com](https://github.com/new) (e.g., `portfolio`).
2. In your VS Code terminal, run:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/dev-shabthika/portfolio.git
git push -u origin main
```

## 5. Deploy for Free

### Option A: Vercel (Recommended — easiest for React + Vite)
1. Go to [vercel.com](https://vercel.com/) and sign in with your GitHub account.
2. Click **Add New -> Project** and select your `portfolio` repository.
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy** — you will get a live `https://your-name.vercel.app` URL in about a minute, and every `git push` updates it automatically.

### Option B: Netlify
1. Go to [netlify.com](https://www.netlify.com/) and sign in with GitHub.
2. Click **Add new site -> Import an existing project** and select your repository.
3. Set **Build command** to `npm run build` and **Publish directory** to `dist`, then click **Deploy**.
