<div align="center">

# 🎧 Black DSN Agency — Landing Page

ডার্ক-থিম ডিজিটাল এজেন্সি ল্যান্ডিং পেজ, Next.js + TypeScript + Tailwind CSS দিয়ে তৈরি।

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

</div>

---

## 📖 প্রজেক্ট সম্পর্কে

এটা একটা creative/digital agency-র landing page, Figma ডিজাইন থেকে ডেভেলপ করা হয়েছে। সাইটে রয়েছে auto-sliding hero carousel, responsive navbar (mobile drawer menu সহ), services, portfolio grid, testimonials, এবং blog section।

---

## 🚀 Tech Stack

| টুল | ব্যবহার |
|---|---|
| **Next.js (App Router)** | মূল ফ্রেমওয়ার্ক |
| **TypeScript** | টাইপ-সেফ কোড |
| **Tailwind CSS** | স্টাইলিং |
| **Framer Motion** | Hero সেকশনের স্লাইড অ্যানিমেশন |
| **lucide-react** | আইকন |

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

ব্রাউজারে খুলুন → [http://localhost:3000](http://localhost:3000)

---

## 📁 Folder Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout — Navbar ও Footer সব পেজে থাকবে
│   ├── page.tsx          # হোমপেজ — সব সেকশন এখানে
│   └── globals.css
│
├── components/
│   └── layout/
│       ├── Navbar.tsx    # Responsive navbar + মোবাইল drawer মেনু
│       └── Footer.tsx
│
├── data/
│   └── content.ts        # Services, Testimonials, Blog Posts, Client Logos ডেটা
│
└── types/
    └── index.ts
```

---

## 🖼️ Required Images

সব ছবি `public/images/` এর ভেতরে নিচের কাঠামো অনুযায়ী রাখতে হবে:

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

> ছবি ছাড়া প্রজেক্ট রান হবে, broken image দেখাবে শুধু। উপরের ফোল্ডারে ছবি বসালেই ঠিক হয়ে যাবে।

---

## 📄 Sections

1. **Hero** — Auto-sliding image carousel (৩টা স্লাইড, ৫ সেকেন্ড পরপর অটো-চেঞ্জ)
2. **About Agency** — Agency পরিচিতি
3. **Services** — Digital Products / Web Development / UI-UX Design
4. **Visual Identity** — Product showcase + feature list
5. **Latest Designs** — Portfolio grid
6. **CTA Banner** — Photography collaboration call-to-action
7. **Testimonials** — Customer reviews
8. **Latest Posts** — Blog preview cards

---

## ✅ Design Fixes (Figma → Development)

Figma ডিজাইনে থাকা কিছু inconsistency ডেভেলপমেন্টের সময় ঠিক করা হয়েছে:

- **Hero:** misaligned pagination fixed, overlapping cursor icon removed, contrast overlay added
- **Services cards:** inconsistent padding/icon sizes made uniform
- **Latest Designs grid:** inconsistent image aspect ratios standardized (`4:5`)
- **Testimonials:** avatar alignment fixed, pagination dots centered
- **Latest Posts:** inconsistent image sizes fixed, title overflow resolved with `line-clamp`
- **Footer:** client logo sizes standardized, copyright text centered
- **Navbar:** mobile hamburger + slide-in drawer menu added (was missing in original design)

---

## ✍️ Editing Content

- Services, Testimonials, Blog Posts, Client Logos → `src/data/content.ts`
- Hero slides (text/images) → `src/app/page.tsx` এর `HeroSection` ফাংশনের ভেতরে

---

## 📌 To-Do

- [ ] সব ইমেজ ডাউনলোড করে `public/images/` এ বসানো
- [ ] অফিসিয়াল client logo যোগ করা
- [ ] Figma-র সাথে মিলিয়ে ছোটখাটো spacing/color এডজাস্ট করা
- [ ] Contact / Blog Detail / Portfolio পেজ তৈরি করা

---

<div align="center">
Made with ❤️ using Next.js
</div>