# 🌐 Gargeya Sharma — Digital Portfolio & CV
**The open-source codebase behind [cv.sgargeya.com](https://cv.sgargeya.com)**

Welcome to the repository for my personal brand and interactive digital CV. Built to showcase a unique professional journey bridging **Artificial Intelligence architecture** and **creative human dynamics (Theatre background)**, this site is engineered for fast performance, premium aesthetics, and responsive micro-interactions.

---

## ✨ Key Features & Design System
* **A Poster That Opens Into a CV:** The first screen is a poster. "How long have you got?" offers 10 seconds, 1 minute or 5 minutes, and the page rearranges itself with one view transition.
* **One Light:** The poster has house lights with a dimmer; the other views have a day and evening switch. Both move the same light. See [DESIGN.md](DESIGN.md).
* **Evidence First:** Real dates on a time axis, linked publication credits, and numbers with their source.
* **Live Activity:** A graph of the pull requests merged in the last 13 weeks, counted every Monday by `scripts/activity.py`.
* **Works Without JavaScript:** The full text is in the HTML, for readers, search engines and paper.
* **Accessible Navigation and Contact:** A native slider, a keyboard-accessible menu dialog, reduced-motion support, direct email, and copy feedback.
* **A PDF That Software Can Read:** One column in reading order, with a check that two PDF readers get the same words as the page. The same three pages print from every view.

---

## 🛠️ Technology Stack
* **Framework:** [Next.js 16](https://nextjs.org/) (React 19, App Router)
* **Styling:** [Tailwind CSS 4.x](https://tailwindcss.com/) & PostCSS
* **Animation:** CSS and the View Transitions API
* **Icons:** [Lucide React](https://lucide.dev/)
* **Deployment/Hosting:** Cloudflare Pages with [@opennextjs/cloudflare](https://github.com/opennextjs/opennextjs-cloudflare)

---

## 🚀 Getting Started & Local Development

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v22+ required).

### 1. Clone the Repository
```bash
git clone https://github.com/Gargeya-Grey/Portfolio-CV-Webpage.git
cd Portfolio-CV-Webpage
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### 4. Build for Production
```bash
npm run build
```

---

## ☁️ Deployment

This project is configured to build and deploy to **Cloudflare Pages** using OpenNext:

* **Preview builds:**
  ```bash
  npm run preview
  ```
* **Deploy to Cloudflare:**
  ```bash
  npm run deploy
  ```

---

## 📂 Repository Structure
```
├── app/                  # Next.js App Router (Layouts, pages, globals.css)
├── components/           # React components (Poster, Dial, Ten, Cv, Lab, Footer)
├── lib/                  # Data structures, project sequences, and helper scripts
├── profiles/             # Trackable markdown files for GitHub/LinkedIn bios
├── scripts/              # The weekly count of merged pull requests, and the PDF
├── public/               # Static assets (logos, images, favicons)
├── package.json          # Node dependencies and project scripts
├── tsconfig.json         # TypeScript compiler configuration
└── wrangler.jsonc        # Cloudflare Wrangler pages environment configuration
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
