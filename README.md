# Raksha 360

India's Most Trusted Healthcare Platform - Advanced surgical care with top doctors across 40+ cities.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Hosting:** Cloudflare Pages
- **Domain:** raksha360.co.in

## Features

- 10+ medical specialities (Laparoscopy, Proctology, Gynecology, ENT, Ophthalmology, Urology, Orthopedics, Cosmetic Surgery, Vascular, Dentistry)
- Doctor profiles with ratings and specialities
- Online consultation booking system
- Treatment detail pages with SEO
- Patient testimonials
- WhatsApp integration
- Mobile-responsive design
- Static export for Cloudflare Pages

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build & Deploy

```bash
npm run build
```

Static files are exported to the `out/` directory, ready for Cloudflare Pages deployment.

## Project Structure

```
src/
  app/           # Next.js pages (Home, About, Services, Doctors, Contact, Book Consultation, Treatments)
  components/    # Reusable UI components (Navbar, Footer, Hero, Stats, etc.)
  data/          # Static data (services, doctors, testimonials, cities)
```
