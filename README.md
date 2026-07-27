<div align="center">

# 🎧 Black DSN Agency — Landing Page

A dark-theme digital agency landing page built with Next.js, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

</div>

---

## 📖 About the Project

This is a creative/digital agency landing page, developed from a Figma design. The site includes an auto-sliding hero carousel, a responsive navbar with a mobile drawer menu, a services section, a portfolio grid, testimonials, and a blog preview section.

---

## 🚀 Tech Stack

| Tool | Purpose |
|---|---|
| **Next.js (App Router)** | Core framework |
| **TypeScript** | Type-safe code |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Hero section slide animations |
| **lucide-react** | Icons |

---

## 🛠️ Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-agency-site

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open your browser at → [http://localhost:3000](http://localhost:3000)

---

## 📁 Folder Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout — Navbar and Footer appear on every page
│   ├── page.tsx          # Homepage — all sections live here
│   └── globals.css
│
├── components/
│   └── layout/
│       ├── Navbar.tsx    # Responsive navbar + mobile drawer menu
│       └── Footer.tsx
│
├── data/
│   └── content.ts        # Data for Services, Testimonials, Blog Posts, Client Logos
│
└── types/
    └── index.ts
```

---

## 🖼️ Required Images

All images should be placed inside `public/images/` following this structure:

```
public/images/
├── hero/            → hero-bg-1.png, hero-bg-2.png, hero-bg-3.png
├── about/           → about-bg.png
├── visual-identity/ → visual-identity.png
├── designs/         → design-1.png, design-2.png, design-3.png
├── cta/             → cta-bg.png
├── avatars/         → avatar-1.png, avatar-2.png
├── blog/            → blog-1.png, blog-2.png, blog-3.png
└── logos/           → logo-microsoft.svg, logo-tiktok.svg, ...
```

> The project will still run without these images, it will just show broken image icons. Add the images to the folders above to fix that.

---

## 📄 Sections

1. **Hero** — Auto-sliding image carousel (3 slides, auto-changes every 5 seconds)
2. **About Agency** — Agency introduction
3. **Services** — Digital Products / Web Development / UI-UX Design
4. **Visual Identity** — Product showcase + feature list
5. **Latest Designs** — Portfolio grid
6. **CTA Banner** — Photography collaboration call-to-action
7. **Testimonials** — Customer reviews
8. **Latest Posts** — Blog preview cards

---

## ✅ Design Fixes (Figma → Development)

The following inconsistencies from the original Figma design were fixed during development:

- **Hero:** misaligned pagination fixed, overlapping cursor icon removed, contrast overlay added
- **Services cards:** inconsistent padding/icon sizes made uniform
- **Latest Designs grid:** inconsistent image aspect ratios standardized (`4:5`)
- **Testimonials:** avatar alignment fixed, pagination dots centered
- **Latest Posts:** inconsistent image sizes fixed, title overflow resolved with `line-clamp`
- **Footer:** client logo sizes standardized, copyright text centered
- **Navbar:** mobile hamburger + slide-in drawer menu added (was missing in the original design)

---

## ✍️ Editing Content

- Services, Testimonials, Blog Posts, Client Logos → `src/data/content.ts`
- Hero slides (text/images) → inside the `HeroSection` function in `src/app/page.tsx`

---

## 📌 To-Do

- [ ] Download all images and place them in `public/images/`
- [ ] Add official client logos
- [ ] Compare against Figma and adjust minor spacing/colors
- [ ] Build Contact / Blog Detail / Portfolio pages

---

<div align="center">
Made with ❤️ using Next.js
</div>