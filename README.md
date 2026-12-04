# TRENOvaCodes Website

Frontend static website for TRENOvaCodes (HTML5, CSS3, Bootstrap 5, JavaScript) with a royal-blue + silver theme (from the logo) and a light/dark mode toggle.

## Setup
Open `index.html` in a browser with internet access (Bootstrap, GSAP and the Plus Jakarta Sans font load from CDNs). No build step is needed.

## Pages
index, about, services, service-details (`?service=slug`), blog, blog-details (`?post=slug`), contact.

## Structure
- `assets/css/style.css`: theme variables (light/dark), glass components, layout
- `assets/js/main.js`: theme toggle, navigation, validation, details pages, animations
- `assets/js/data.js`: services and blog content used by the two reusable detail pages
- `assets/js/pos-demo.js`: the interactive POS demo on the home page
- `assets/images/`: logo, leadership photos, product screens, blog images

## Libraries
Bootstrap 5.3 (CDN), GSAP + ScrollTrigger (CDN, home/about/services/service-details only).

## To replace before publishing
The home page stats (50+, 30+, 5+) are placeholders. The contact form validates on the frontend only; no backend is connected.

## Premium layer
`assets/css/premium.css` and `assets/js/premium.js` add SVG icons, animated hero visuals (About/Services/Blog), clients marquee, preloader, scroll progress, WhatsApp button and the mobile hero fix.
Edit the `CLIENTS` array at the top of `premium.js` with your real clients. Replace `assets/images/blog-*.jpg` with real 1200x675 photos using the same file names.
