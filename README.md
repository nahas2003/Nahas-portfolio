# Muhammed Nahas N — Personal Portfolio

Personal portfolio website for **Muhammed Nahas N** — Software Engineer, Full-Stack & Backend Developer, and Technical SEO Practitioner — built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** and hosted on **Vercel**.

Live site: [muhammednahas.vercel.app](https://muhammednahas.vercel.app/)

---

## Tech Stack

- **Core**: HTML5, CSS3, Vanilla JavaScript
- **Animations & UI**: [Typed.js](https://github.com/mattboldt/typed.js/) (`2.0.12`), CSS section transitions, custom light/dark theme switcher with 5 color skins
- **Icons & Fonts**: Font Awesome (`5.15.4`), Google Fonts (`Poppins`, `Roboto`)
- **Contact Form**: [FormSubmit](https://formsubmit.co/) AJAX submission (`js/mail.js`) with success and error toast notifications
- **Hosting**: Vercel

---

## Features

- **5-Section Sidebar Navigation**: Fixed sidebar on desktop and collapsible `.nav-toggler` drawer on mobile with smooth section transitions across `#home`, `#about`, `#services`, `#portfolio`, and `#contact`.
- **Theme & Dark Mode Switcher**: Persistent-style panel toggling light/dark mode (`body.dark`) and 5 CSS theme skins (`color-1.css` – `color-5.css`).
- **Hero & Role Typing**: Primary `<h1>` identity (`Muhammed Nahas N`), `Typed.js` animated roles (`Software Engineer`, `Full-Stack Developer`, `Backend Developer`, `Digital Marketing Enthusiast`, `Technical SEO Practitioner`), social links, CV download link, and responsive `<picture>` portrait (`800×800` WebP with JPEG fallback).
- **About, Education, Experience, Achievements & Leadership (`#about`)**:
  - Education timeline covering completed B.Tech in Computer Science and Engineering (First Class, CEP / KTU) and completed B.A. in Tourism Studies (IGNOU Distance Education / ODL), Higher Secondary, and SSLC.
  - Professional experience timeline (Software Engineer at Avanza Infotech / Networkz Systems, Kollam; Digital Marketing Specialist at Khadamath; Software Engineer Intern at Networkz Systems, Kollam; UI/UX Design Intern at Infosys Springboard).
  - Achievements & Certifications (APJAKTU University NSS Best Volunteer Award 2024–25 Male Category with congratulatory poster, official notification PDF, and announcement links, GATE 2026 Qualified, YIP 8.0 District-Level Winner poster, IEEE ICSADL 2026 Certificate of Presentation & IEEE Xplore paper link, University Republic Day Parade Commander 2026 – NSS, NCC 'C' Certificate, LinkedIn Learning Unity & Vuforia certification).
  - Leadership & Extracurricular Activities (NSS, CSI Student Branch – CEP, BIS Club CEP, VYOM Space Club CEP, Kollam District Throwball Association, NCC).
- **Categorized Skills & Digital Marketing (`#services`)**:
  - Organized skill cards across Programming Languages, Frontend Development, Backend Development, Database Technologies, Development Tools, AI & Computer Vision, AR Development, Digital Marketing & SEO, Design & Productivity, and Soft Skills.
  - Digital Marketing & SEO focus areas and featured work (`Khadamath`, `Docmer`, `Avanza Infotech`, `NS-Kollam`).
- **Projects Showcase (`#portfolio`)**:
  - Pre-rendered semantic project cards in `index.html` paired with `projects/project.js` fallback rendering, covering:
    - *AI-Powered Smart Farm Protection System* (`Python`, `YOLOv8`, `Mask R-CNN`, `ESP32-CAM`, `IoT`, [IEEE Xplore Paper](https://ieeexplore.ieee.org/document/11451990/))
    - *NS-Kollam Website* ([nskollam.com](https://www.nskollam.com/) — `React`, `Java 21`, `Spring Boot 3.5`, `PostgreSQL 18`, `Flyway`)
    - *Avanza Infotech Website* ([avanzainfotech.com](https://www.avanzainfotech.com/) — `React`, `Java`, `Spring Boot`, `PostgreSQL`)
    - *SplitTour - Explore Together, Pay Smarter* ([Live](https://split-tour-web.onrender.com/) · [GitHub](https://github.com/nahas2003/split-tour-web) — `React`, `Vite`, `Tailwind CSS`, `React Router`)
    - *APJAKTU NSS Report Generator* ([Live](https://ktu-nss-report-generator.onrender.com/) · [GitHub](https://github.com/nahas2003/ktu-nss-report-generator-public) — `HTML`, `CSS`, `JavaScript`, `Python`, `Flask`)
    - *TeeBazaar*
    - *Rudhiram – Blood Donation Platform*
- **Contact Form (`#contact`)**: Direct social links and FormSubmit contact form (`js/mail.js`) with client-side validation and success/error toast popups.
- **SEO & AI Crawler Support**: Canonical URL, `robots` directives, Open Graph and Twitter/X card metadata, `WebSite` + `Person` JSON-LD structured data, `robots.txt`, `sitemap.xml`, and `llms.txt`.

---

## Project Structure

```text
Nahas-portfolio/
├── .well-known/
│   ├── ard.json                        # Agentic Resource Discovery (ARD) manifest
│   └── agent-skills/
│       └── portfolio-guide/
│           └── SKILL.md                # Structured AI agent portfolio skill guide
├── vercel.json                         # Security headers (CSP, COOP, XFO) & cache rules
├── index.html                          # Main portfolio page, metadata, JSON-LD, and sections
├── llms.txt                            # Structured Markdown guide for AI systems
├── robots.txt                          # Crawler directives and sitemap reference
├── sitemap.xml                         # XML sitemap for production URL
├── css/
│   ├── style.css                       # Main stylesheet and responsive rules
│   ├── style-switcher.css              # Theme switcher panel styles
│   └── skins/
│       ├── color-1.css                 # Accent skin 1 (default)
│       ├── color-2.css                 # Accent skin 2
│       ├── color-3.css                 # Accent skin 3
│       ├── color-4.css                 # Accent skin 4
│       └── color-5.css                 # Accent skin 5
├── js/
│   ├── script.js                       # Typed.js roles, navigation, and mobile drawer
│   ├── style-switcher.js               # Skin selector and dark/light mode toggle
│   └── mail.js                         # FormSubmit AJAX contact handler and toast popups
├── projects/
│   └── project.js                      # Project dataset and fallback card renderer
├── documents/
│   └── muhammed-nahas-apjaktu-nss-best-volunteer-award-2024-25-notification.pdf
├── images/
│   ├── muhammed-nahas-software-engineer.webp
│   ├── muhammed-nahas-og-portrait.jpg
│   ├── muhammed-nahas-apjaktu-nss-best-volunteer-award-2024-25.webp
│   ├── muhammed-nahas-yip-8-district-level-winner.webp
│   ├── muhammed-nahas-ieee-icsadl-2026-certificate-of-presentation.webp
│   ├── photo.jpg
│   ├── spittourpreview.webp
│   ├── spittourpreview.png
│   ├── arcore.png
│   ├── arkit.jpeg
│   ├── mediapipe.png
│   └── vuforia.png
└── Resume/
    └── Nahas_Resume.pdf
```

---

## Local Development

No build step or package installation is required. Serve the repository root with any static file server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Connect

- **Portfolio**: [https://muhammednahas.vercel.app/](https://muhammednahas.vercel.app/)
- **GitHub**: [github.com/nahas2003](https://github.com/nahas2003)
- **LinkedIn**: [linkedin.com/in/muhammed-nahas-n](https://www.linkedin.com/in/muhammed-nahas-n/)
- **Email**: [muhammednahas2003@gmail.com](mailto:muhammednahas2003@gmail.com)
