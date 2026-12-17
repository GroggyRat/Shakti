# Shakti Veg. Restaurant website

Build the website for Shakti Veg. Restaurant, a South Indian vegetarian restaurant at 45 Howell Road, Samabula, Suva, Fiji. The client is KaiTech (Kartik). The site has one job: get more people to walk in.

Read this whole file before writing code. `design/home-reference.html` is the approved design for the home page. Open it in a browser and match it closely: layout, colours, type, spacing and wording. Where this file and the reference disagree, this file wins.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- @vercel/analytics
- Deployed on KaiTech's Vercel account at https://shakti.com.fj

## Pages

`/` home, `/menu`, `/groups` (groups and catering), `/contact`. (`/about` was dropped at the client's request until the owner's story arrives; it redirects to `/contact`, which carries the room photo and the inside details.) Every page uses the same header, footer and look as the home reference. `/privacy` (added at the client's request) is a plain policy that states only what the site really does: no cookies, no forms, links to other services, questions by phone. (The client removed the visit-counts and hosting sections.) It is linked from the footer, not the nav. A custom 404 (`app/not-found.tsx`, added at the client's request) has the lotus arch, "That page isn't here." and buttons to the menu and home.

## Business facts

These are the only facts. Never invent others: no reviews, ratings, awards, history, staff names, dish descriptions or prices that are not here. If something is missing, leave a `TODO:` comment and list it in your summary.

- Name: Shakti Veg. Restaurant
- Food: South Indian, 100% vegetarian
- Address: 45 Howell Road, Samabula, Suva, Fiji. Next door to the Sangam Temple.
- What you see from the road: the Shakti sign, gold lotuses on the glass, "Vanakkam" above the door
- Google Plus Code: VC8V+VFH, Suva
- Directions URL: https://www.google.com/maps/dir/?api=1&destination=VC8V%2BVFH%2C%20Suva%2C%20Fiji
- Phone: 905 5764 (tel link `tel:+6799055764`). Orders and group pre-orders are by phone only. No WhatsApp, no online ordering form.
- Hours (Fiji time): Monday closed. Tuesday to Friday 9 AM to 5 PM. Saturday and Sunday 9 AM to 2 PM. Public holidays: "call first".
- Eat in or take away. Card and M-PAiSA accepted. Parking nearby.
- Inside: green booths, rattan pendant lamps, timber walls, painted arches on the dining room wall (the first one is a Kathakali dancer)

## Menu (FJD)

Put all of this in `content/menu.ts` exactly as written. Components read from there; never hardcode a dish or price in a component.

Morning thaali, 9 to 11 AM, $15 each, all with sambar and chutney:

- Thaali 1: pepper pongal, 1 medu vada
- Thaali 2: upma, 1 medu vada
- Thaali 3: 3 idli, 1 medu vada, 2 chutneys, masala tea or filter coffee

Dosa (all day): Plain $12 · Podi $15 · Ghee Roast / Cone $17 · Masala $17 · Butter $17 · Cheese $17 · Cheesy Masala $22 · Chocolate (price TODO)

Vada and snacks (all day): Medu Vada 4 pcs $5 · Sambar Vada 3 pcs $5 · Rasam Vada 3 pcs $5 · Yogurt Vada 3 pcs $5 · Bhajia 4 pcs $2 · Bara 4 pcs $2

Idli (all day): Plain 4 pcs $10 · Rasam 4 pcs $15 · Podi 4 pcs $15

Uttapam (all day): Plain $15 · Onion $20 · Mix Veg $20 · Podi $20

Lunch plates, 12 to 2 PM:

- Veg Biryani plate $15: baigan curry, raita, papadam, sweet dish
- Veg Pulao plate $15: veg curry, papadam, sweet dish

Specials, 11 AM to 2 PM:

- Tuesday: Parotta and Veg Korma $20 (plain parotta, veg korma, chutney, sweet dish) · Kothu Parotta $20 (raita, sweet dish)
- Friday: South Indian Meals $20 (rice, sambar, rasam, veg curry, chutney, papadam, sweet dish)
- Saturday: Poori and Potato Korma $15 (with chutney)
- Sunday: Chole Bhature $15
- Wednesday and Thursday: no special

Pre-order for groups, $20 each, call to order: Lemon Rice · Tamarind Rice · Yogurt Rice · Pepper Rice · Tomato Rice · Sweet Pongal · Kesari. Minimum and notice: TODO.

Drinks: Filter Coffee · Masala Tea · Buttermilk (prices TODO, show "Ask at the counter")

## Look

Take every value from `design/home-reference.html`. The summary:

- Backgrounds: page `#1d0d06`, alternate bands `#2a1209`, inside the hero arch `#2b140a`
- Text: main `#efe6d4`, soft `#cdbfa6`, quiet `#b9ab92`
- Gold: lines and buttons `#d1aa55`, gold text `#e8c877`, gold hover `#f3dc9f`
- Logo colours, used only in the logo: red `#d83a12`, leaf green `#3dae2b`
- Open badge green `#7ccf5f`, closed badge red `#e0674a`
- Headings: Cormorant Garamond 500 (the hero "Vanakkam." is italic, 120px desktop). Body: Mulish 400/600/700, 16 to 20px. Load both with next/font.
- Content width 1160px max, 24px side padding. Sections about 80px top and bottom.
- Buttons: 4px radius. Primary = gold fill, dark text. Secondary = 1px gold outline, gold text.
- **The arch frame** is the signature element. A 1px gold border, 6 to 10px padding, `border-radius: 999px 999px 4px 4px`. The image inside has `border-radius: 999px 999px 2px 2px` and `object-fit: cover`. Make it one `<ArchFrame>` component.
- Arches are used for: the hero lotus, the stepped photo row, and the breakfast photo. **The storefront photo is never in an arch.** It runs full width, 600px tall, `object-position: center top` so the sign shows.
- The stepped photo row has three arches that get smaller from left to right (flex 1.25 / 1.05 / 0.85, borders fading from full gold to 40% gold), bottom-aligned, with the text beside them. This copies the painted arches on Shakti's dining room wall. Do not turn it into an even row of three.

### Things that must not appear

This site was rejected once for looking like a template and for "AI" filler. Do not add any of these:

- Glows, gradient washes, blurred colour blobs, glassmorphism, drop shadows on cards
- Small uppercase letter-spaced labels above headings ("OUR STORY", "01 / 04")
- Scroll progress bars, chapter numbers, "scroll down" hints
- Looping or attention-seeking motion. The client asked for animations, so there is a quiet set in `app/globals.css`: the hero rises in on load, arches rise from their base as they scroll into view (the stepped three in step order), and sections fade up. Each plays once. All of it is off with `prefers-reduced-motion`. Never fade the page's LCP text or image (use `rise-only`).
- Emoji, icon grids, stat counters, testimonial carousels, fake reviews
- Taglines and filler copy: "experience", "journey", "authentic flavours await", "crafted with love", "a feast for the senses", or any line that could sit on any restaurant's site
- Lists of three adjectives, rhetorical questions, exclamation marks, closing lines that sum up
- Stock "chef" or "family dining" photos

Write the way the reference does: short sentences built on real details (the prices, the temple next door, the lotuses on the glass, the booths).

## Home page, top to bottom

Use this wording exactly.

1. **Header:** logo (left). Links: Menu, About, Groups, Contact. Gold button "Get directions".
2. **Hero:** left column:
   - "Vanakkam."
   - "A 100% vegetarian South Indian restaurant on Howell Road, next door to the Sangam Temple." (changed at the client's request: "100% vegetarian" must sit under the hero heading, and the dosa and vada prices were removed)
   - The "now" line, when there is one
   - Buttons "Get directions" and "Call 905 5764"

   Right column: the arch with the gold line-drawn lotus (the chilli was removed at the client's request). The lotus carries the open/closed state (client's choice, replacing the badge line in the hero): lit full gold with "Open till 5" in gold Cormorant italic and "Friday, 9 AM to 5 PM" under it while open; dimmed to 30% with "Closed" and "Back tomorrow at 9 AM" (or "Back at 9 AM today", "Back Tuesday at 9 AM") while closed.

3. **Stepped arches:** interior photo, dosa spread, vada table. Text beside them, as two paragraphs (rewritten at the client's request): "Inside it's green booths, rattan lamps and timber walls. Painted arches run along the dining room wall, starting with a Kathakali dancer." and "Sit down for a dosa, or call 905 5764 and take it away. Card and M-PAiSA are fine, and there's parking nearby."
4. **Breakfast band** (`#2a1209`): podi idli in an arch. Heading "Breakfast, 9 to 11". "Any morning thaali is $15 and comes with sambar and chutney." Then the three thaalis as plain rows, then the link "Full menu and prices".
5. **Specials:** heading "Specials, 11 to 2" (the line about Wednesday and Thursday was removed at the client's request). A two-column list: day / dish / price. Today's row gets a small gold "Today" tag.
6. **Find us** (`#2a1209`): full-width storefront photo. Then heading "45 Howell Road, Samabula", the line "Next door to the Sangam Temple. From the road you'll see gold lotuses on the glass and "Vanakkam" above the door. There's parking nearby.", the hours table with today's row highlighted, "Public holidays, call first.", and the "Get directions" and "Call 905 5764" buttons.
7. **Footer:** "Shakti Veg. Restaurant, 45 Howell Road, Samabula. 905 5764" and the link "Pushed to production by KaiTech" to https://kaitechfj.com (wording chosen by the client), plus a "Privacy" link. A small first-visit notice ("No cookies here. Visits are counted without them." with a Privacy link and OK) sits above the phone bottom bar; dismissing it is remembered in localStorage, never a cookie. Do not turn it into an accept/reject banner: the site sets no cookies

On phones (under 768px): the columns stack, the hero arch goes below the text and narrows to about 300px, and a fixed bottom bar shows "Get directions" (gold) and "Call" (outline). The photo arches stay in their step order and scale down.

## Open/closed logic (`lib/hours.ts`)

The previous version had this and the client wants it back. Use Fiji time (`Pacific/Fiji`, UTC+12) through `Intl.DateTimeFormat`. Never use the visitor's own clock zone.

- `getFijiNow()` gives the weekday (0 to 6) and minutes since midnight
- `isOpenNow`: Tuesday to Friday 540 to 1020 minutes, Saturday and Sunday 540 to 840, Monday never
- Badge text, exactly:
  - Open: "Open now, until 5 PM" (or "until 2 PM" on weekends)
  - Before 9 on an open day: "Closed now, opens at 9 AM today"
  - Style (client's request: no pill, no dot, nothing that looks like a status widget): one line in Cormorant italic like "Vanakkam.", with "Open now" in green or "Closed now" in red and the rest in the soft text colour. The badge is now used only on `/contact`; the home hero shows the state through the lotus sign (`getStatus().sign`)
  - Otherwise: "Closed now, opens tomorrow at 9 AM", or "Closed now, opens Tuesday at 9 AM" when the next open day is not tomorrow
- "Now" line, shown only while open:
  - Before 11:00: "Breakfast thaalis are on until 11."
  - 11:00 to 14:00 on a special day: "Today's special: chole bhature, $15, until 2." (that day's dish and price from `menu.ts`)
  - 12:00 to 14:00 on Wednesday or Thursday: "Lunch plates are on until 2."
  - Otherwise: no line
- Highlight today's row in the hours table and add the "Today" tag in the specials list
- Render on the server for the first paint, then re-check on the client every 60 seconds
- Unit tests: Monday 10:00 (closed, opens tomorrow). Tuesday 08:30 (opens at 9 today). Tuesday 10:00 (open, breakfast line). Friday 12:30 (special line). Thursday 12:30 (lunch line). Saturday 13:59 (open until 2). Sunday 14:00 (closed, opens Tuesday).

## The hero lotus

- The chilli (3D and flat) was removed at the client's request. The hero arch holds only the gold line-drawn lotus (`components/home/HeroEmblem.tsx`), static, like the lotuses on Shakti's glass. Do not put a chilli, 3D scene or any interactive feature back in the hero.
- No easter egg for now: the client turned down the "kaitech" one and the alternatives.

## Images (`public/images`)

| File                     | What it is                                    | Status                                                                                                                                                                                                        |
| ------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| storefront.webp          | Shop front, sign, lotuses, Vanakkam           | Real. 860px wide, so ask Kartik for a sharper one for the full-width banner.                                                                                                                                  |
| interior.webp            | Dining room, booths, painted arches           | Real                                                                                                                                                                                                          |
| vada-table.webp          | Medu vada, sambar and filter coffee at Shakti | Real. 512px, fine for the small arch. Crop with `object-position: 55% center`.                                                                                                                                |
| dosa-spread-STANDIN.webp | Dosa spread on a banana leaf                  | Stand-in, may not be Shakti's own. Replace when real photos arrive.                                                                                                                                           |
| podi-idli-STANDIN.webp   | Podi idli                                     | Stand-in. Same as above.                                                                                                                                                                                      |
| logo-from-sign.png       | Logo cropped from the sign photo              | Temporary. Trace a clean SVG of the wordmark (white serif "Shakti", red chilli, green leaf, small trident, "Veg. Restaurant" in green) into `components/Logo.tsx`, and show it next to the crop for approval. |

Never caption or describe a stand-in photo as Shakti's food. Keep `approved` flags in `content/site.ts` so each stand-in can be swapped in one place.

## Walk-in features

- JSON-LD `Restaurant` on `/`:
  - name, address, geo (TODO: lat/long from the Google pin), telephone
  - `servesCuisine`: "South Indian", "Vegetarian"
  - `priceRange`: "$"
  - `paymentAccepted`: "Cash, Card, M-PAiSA"
  - opening hours from `lib/hours.ts`
  - `hasMenu`: https://shakti.com.fj/menu
- Titles: "Shakti Veg. Restaurant · South Indian in Samabula, Suva" on home; "<Page> · Shakti Veg. Restaurant, Suva" on the others. Write a plain 150-character description that names dosa, idli and the Sangam Temple.
- Open Graph image (1200 × 630) made from the storefront photo
- Vercel Analytics custom events: `directions_click`, `call_click`, `menu_view`
- Google reviews, only real ones:
  - `content/site.ts` holds `googleRating`, `googleReviewCount`, `ratingCheckedOn` and the Maps listing URL, typed in by hand
  - Show them as a small line under Find us, with a "Read the reviews on Google" link
  - Hide the line while the values are empty
- `sitemap.xml`, `robots.txt`, canonical URLs, and favicons from the traced logo: the full "Shakti" wordmark on a dark rounded square (client's request)

## Other pages

- `/menu`: every category from `menu.ts`, with serving times. Prices right-aligned in tabular figures. Sticky category links. No photos above the fold, no 3D. Prints cleanly on A4.
- `/groups`: the pre-order rice dishes at $20 each, catering, and one large "Call 905 5764 to pre-order" button. No form.
- `/contact`: the live open/closed badge, the phone number as the heading, the storefront photo at no more than its own width (never full width, never in an arch), address and Plus Code, the full hours, and "Inside": the interior photo in an arch, the booths and painted arches, eat in or take away, payment. Owner's story TODO: bring back `/about` when it arrives.

## Build order

Do one step per session. Run `npm run build` and lint after each one, fix errors, then summarise what changed and list any TODOs.

1. Scaffold: Next.js, Tailwind tokens from the Look section, fonts, `ArchFrame`, `Button`, layout, header, footer, mobile bottom bar
2. Content: `content/menu.ts`, `content/site.ts`, `lib/hours.ts` and its tests
3. Home page, matching `design/home-reference.html`, with the lotus in the hero
4. `/menu`, `/about`, `/groups`, `/contact`
5. (Was the R3F chilli; removed at the client's request. )
6. Walk-in features: JSON-LD, metadata, analytics events, reviews line, sitemap
7. Pre-launch check:
   - Lighthouse mobile: Performance 90+, Accessibility 95+, SEO 100, CLS under 0.05
   - Check every width from 360 to 1440px
   - Keyboard-only pass through every page
   - Every price on screen matches `menu.ts`
   - Every link opens the right place

   Then deploy to Vercel and connect shakti.com.fj.

## Still open (leave TODOs, don't guess)

- Prices for chocolate dosa, filter coffee, masala tea and buttermilk
- Group pre-order minimum and notice
- Public holiday hours
- Owner or chef story for `/about`
- Google pin coordinates, rating and listing URL
- Social media links: done (Facebook, Instagram, TikTok in `content/site.ts`)
- Real photos to replace the two stand-ins, and a sharper storefront photo
