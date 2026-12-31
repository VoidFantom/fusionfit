# Fusion Fit Photography Drop-In Guide

Place authentic Fusion Fit Hazratganj photographs in this directory using the exact base filenames listed below. Supported formats are `.avif`, `.webp`, `.jpg`, `.jpeg`, and `.png` (checked in that order during the Astro build).

When a matching file is present, the site's `PhotoSlot` component automatically replaces the studio placeholder matte with a responsive `<img>` tag—no code edits are needed.

| Filename (base name) | Page(s) | Aspect Ratio | Suggested Subject |
| --- | --- | --- | --- |
| `hero-main-floor` | Home | 4:5 (desktop) / 4:3 (mobile) | Wide vertical-friendly view of the main gym floor showing space and lighting |
| `home-strength-floor` | Home | 16:10 | Strength training machines and resistance zone |
| `home-cardio-zone` | Home | 16:10 | Cardio floor row showing spacing and cleanliness |
| `home-sauna` | Home | 4:3 | Sauna interior |
| `home-locker-room` | Home | 4:3 | Lockers or shower and restroom area |
| `home-entrance-exterior` | Home | 4:3 | Building entrance or parking area on Ashok Marg |
| `about-gym-overview` | About | 21:9 | Panoramic shot across the main floor |
| `about-free-weights` | About | 4:5 | Free weights section (dumbbells, barbells, weight plates) |
| `facilities-cardio` | Facilities | 16:10 | Cardio equipment area |
| `facilities-strength-machines` | Facilities | 16:10 | Strength training equipment area |
| `facilities-dumbbells-rack` | Facilities | 3:2 | Dumbbell rack close-up or angled wide shot |
| `facilities-bench-press` | Facilities | 4:3 | Bench press station with barbells and weight plates |
| `facilities-sauna` | Facilities | 16:10 | Sauna wood interior |
| `facilities-lockers` | Facilities | 4:3 | Locker area |
| `facilities-showers` | Facilities | 4:3 | Showers and restrooms |
| `facilities-parking` | Facilities | 4:3 | Parking area outside the building |
| `membership-reception` | Membership | 16:10 | Front desk / reception area |
| `contact-building-exterior` | Contact | 16:9 | Exterior view showing access behind Tata Motors on Ashok Marg |

## Recommended guidelines
- Target at least `1600px` wide for landscape hero/feature shots and `1200px` wide for 4:3 cards.
- Prefer `.webp` or `.avif` compressed for web delivery, or clean `.jpg` files.
- Use genuine photographs of Fusion Fit Hazratganj only. Do not place stock images here pretending to show the gym premises.
- Run `npm run build` after adding files so Astro picks them up automatically.
