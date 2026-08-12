# yad2-fetcher

## Landing page (`/index.html`)

A bilingual (Hebrew / English) personal landing page for Yehonatan — portfolio,
about section, testimonials and a contact form. Plain HTML/CSS/JS, no build
step required.

### Structure
- `index.html` — page markup, with `data-he` / `data-en` attributes on every
  translatable element (the language toggle just swaps `textContent` and the
  page `dir`).
- `css/style.css` — styling.
- `js/script.js` — language toggle, mobile nav, scroll-reveal animation, and
  the contact-form submit handler.
- `img/testimonials/` — drop real WhatsApp testimonial screenshots here.

### Deploying
Static site — drag-and-drop the repo (or just these files) onto Netlify or
Vercel, or serve via GitHub Pages. No environment variables or build command
needed.

### Contact form — one-time setup
The form posts to [FormSubmit](https://formsubmit.co/) at
`yehonatanb.work@gmail.com` — no signup or API key required. **The first time
someone submits the form**, FormSubmit sends a confirmation email to
`yehonatanb.work@gmail.com` that must be clicked to activate delivery; after
that, every submission arrives by email automatically. Submit the form
yourself once after deploying to trigger and confirm that email.

### Testimonials
The testimonials section currently shows 3 placeholder cards (clearly marked
`[Placeholder]` in the code). Replace `.quote-text` in `index.html` with real
client quotes, or swap in screenshot images from `img/testimonials/`.

### Portfolio projects featured
- [Truth or Dare](https://truth-or-dare-xi-seven.vercel.app/)
- [Shopping List](https://shopping-list-yb.netlify.app/)
- [Points Along the Way](https://points-along-the-way.netlify.app/)
- [Hebrew Date Events](https://yehonatan-hebrew-date-events.netlify.app/)
