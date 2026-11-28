Build a premium, award-worthy landing page for a creative agency based in Yogyakarta, Indonesia. Agency name: [NAMA AGENCY]. Concept: "portfolio-first with a subtle local Javanese soul". The page must showcase smooth, sophisticated animations — impressive and "mind-blowing", but never tacky or excessive. Think Awwwards-level polish, calm and editorial.

## Tech stack
- Next.js (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger for scroll animations, Lenis for smooth scrolling
- Framer Motion for micro-interactions
- next/image for optimized images
- Fully responsive (mobile-first), 60fps, respect `prefers-reduced-motion`

## Design system
- Colors: cream #F4EEE4 (background), charcoal #1C1B19 (text), earthy brown #6B4F3A, accent terracotta #C4583A
- Typography: modern geometric sans-serif for body (e.g. "Inter" or "Satoshi"), characterful display font for headings (e.g. "Fraunces" or "Clash Display"), very large heading sizes
- Texture: subtle paper grain overlay across the page (CSS noise, low opacity), and an extremely faint batik parang pattern (SVG, ~3% opacity) in 1–2 sections only
- Generous whitespace, editorial grid, soft shadows, rounded corners kept minimal

## Images
Use only free, commercially licensed photos from Unsplash or Pexels. Use real direct image URLs (images.unsplash.com or images.pexels.com), NOT the deprecated source.unsplash.com. Store them in one config file (`/data/images.ts`) with photographer credit so they are easy to replace. Search themes:
- creative studio desk, sketches, designers working
- Yogyakarta streets, Malioboro, Javanese architecture, golden hour
- small business owners, local coffee shop, batik craftsman
- branding mockups, packaging, posters
Add a small credits line in the footer.

## Sections (copy in casual, confident Bahasa Indonesia)
1. **Preloader** — agency name letters reveal one by one, then a curtain wipe up into the hero (max 1.5s).
2. **Hero** — full-screen video/image reel of work with slow Ken Burns zoom. Headline: "Kami bikin brand lokal tampil percaya diri." Text reveals line by line with masked slide-up. Small "scroll" indicator animated.
3. **Marquee** — infinite horizontal text marquee of services (Branding • Website • Konten • Fotografi), speed reacts to scroll velocity.
4. **Selected Works** — bento grid of 6–8 projects. Each card: client name, city, one result metric (e.g. "Omzet naik 2x"). Hover: image scales slightly, a custom cursor turns into a "Lihat" circle, card tilts subtly (3D, max 4deg). Cards stagger-reveal on scroll.
5. **Case Study Highlight** — pinned section: left side text stays fixed while right side process photos scroll (sketch → draft → final). Progress line fills as you scroll.
6. **Services** — 4 items as an accordion list; hover expands with smooth height animation and shows a small image following the cursor.
7. **Numbers** — counters animate from 0 when in view (projects, clients, years).
8. **Studio Kami** — horizontal scroll gallery (scroll-jacked, pinned) of studio and team photos with parallax layers.
9. **Testimonials** — draggable carousel with momentum, quote text fades between slides.
10. **CTA** — big headline "Ngopi dulu, ngobrol proyekmu." with a magnetic button (button follows cursor slightly) linking to WhatsApp. Background has a slow-moving terracotta gradient blob.
11. **Footer** — huge agency name in outline text that fills on hover, social links, address in Yogyakarta, photo credits.

## Global animation rules
- Custom cursor (small dot + lagging ring), hidden on touch devices
- Easing: smooth custom cubic-bezier (e.g. power3.out / expo.out), durations 0.6–1.2s
- No bouncing, no spinning, no flashy colors, no animation on every element — animate with intention
- Page sections fade/slide in subtly once, not repeatedly
- Keep Lighthouse performance score above 90: lazy-load images, avoid layout shift

## Deliverables
Clean component structure (one component per section in /components), reusable animation hooks, and a README explaining how to replace images, copy, and colors.
