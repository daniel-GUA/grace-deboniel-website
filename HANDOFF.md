# Grace Deboniel Schools, Ajah – website handoff

## What this is
The website for **Grace Deboniel Schools**, a **nursery and primary school** (no crèche, no secondary) in Ajah, Lagos, Nigeria. Six pages of plain HTML: no build step, no server. Open `index.html` in a browser to see it. Every page works from desktop down to phone width.

## Files
| File | What it is |
|---|---|
| `index.html` | Homepage. Carries its own styles, from the original design canvas. |
| `about.html` | Our school: the Proprietor's letter, what we want for every child, the teachers. |
| `sections.html` | Nursery and Primary, Common Entrance, which class a child joins. |
| `school-life.html` | Clubs, the school day, term dates (the footer Calendar link lands here). |
| `admissions.html` | Four steps, the enquiry form, what to bring, questions parents ask. |
| `contact.html` | Phone, email, address, hours and directions. |
| `site.css` | Shared styles for the five pages above. Not used by `index.html`. |
| `site.js` | Mobile menu, and the enquiry form. **Holds the setting below.** |
| `privacy.html` | Privacy notice. Draft — the school must approve it. |
| `terms.html` | Terms of use. Draft — the school must approve it. |
| `404.html` | Shown when an address is wrong. Most hosts pick this up automatically. |
| `favicon.svg` | The little tab icon: a plain green G. Replace it with the real logo. |
| `robots.txt`, `sitemap.xml` | For search engines. Both need the real domain put in. |

## The enquiry form
The form gives parents two buttons: **Send on WhatsApp** and **Send by email**. Either one opens that app with the message already written, so the parent just presses send. Nothing is stored on a server, and no one else handles their details.

The settings are at the top of `site.js`:

```js
var SCHOOL = { whatsapp: '', email: '' };
```

- `whatsapp` – **blank.** Country code first, digits only, no `+` and no spaces.
- `email` – **still empty, so the email button is hidden.** Put the school's inbox here, e.g. `'admissions@gracedeboniel.com'`, and the button appears by itself.

A button only shows when its setting is filled in, so the form never offers a route that goes nowhere. With both empty, the form tells parents to call instead.

## Design rules to keep
- **Colours:** forest green `#134E3A` (brand), marigold `#F2B035` (accent), off-white `#F6F1E7` (background), ink `#14201B` (text and dark sections).
- **Fonts (Google Fonts):** Bricolage Grotesque for headings, DM Sans for body text, Instrument Serif italic for single highlighted words.
- **Style:** editorial and calm. Big bold headlines, arched and rounded photo frames, thin rule lines between list rows, a mixed-size "bento" grid for school life. Avoid generic template patterns: no small label above every heading, no rows of identical cards, no gradient overlays.
- **Mobile:** below 760px the top links collapse into a round menu button that opens a dark green full menu.

## The phone number was taken back off
It was on every page, and the site is now public, which means scrapers and cold callers.
It is `[PHONE NUMBER]` again, and the enquiry form's WhatsApp setting is blank, so the form
tells parents to call instead of offering a button that goes nowhere. Put the number back
in `site.js` and the pages when the school is ready for it to be public.

## Already filled in

- **2026/2027** session, in the announcement bar and the spinning badge
- Class size **35 to 50**, on About and Sections
- Proprietor **Mr. Amos Ameh**
- Nursery ages **1 to 5**
- Tours on **Mondays, Wednesdays and Thursdays**
- School week **Monday to Friday**, terms following the **Lagos State Government calendar**
- Clubs: **Red Cross** and **Football** (two more slots left blank)


A note on class size: the design originally boasted about small classes, and 35 to 50 is not small. That claim is gone — the site now says the real number plainly, and the promise it makes instead is that every child is known by name. Worth keeping it that way: parents find out the truth on the tour.

## The letters are drafts
The Proprietor's letter on `about.html`, and the three letters below it (to a prospective parent, a prospective teacher, and a child starting school), were written here as drafts. **Mr. Ameh should read and change them before the site goes live** — they go out under his name and they make promises on the school's behalf, such as telling parents early when a child is struggling, and paying staff on time. Keep only the promises the school will actually keep.

One bracket is left inside the Proprietor's letter: how the school began, and in which year. That is his story to tell, not one to invent.

## Two things I took out, and how to put them back
Both were links that led nowhere, which looks broken to a parent. Each is a one-line change when you have the real destination.

- **"Portal"** in the top right of every page. Put it back when the parent portal exists, as `<a class="portal" href="...">Portal</a>` inside `<div class="acts">`.
- **The "Follow" column** in the footer, for Instagram, Facebook and YouTube. Send me the account links and I will restore it.

## Checked before launch
- **Accessibility:** every page passes an automated WCAG 2.1 AA audit (axe), at desktop and phone width. Three contrast failures were found and fixed. Automated checks catch perhaps half of real accessibility problems, so this is a floor, not a guarantee.
- **Links:** every internal link and anchor resolves.
- **Layout:** no horizontal overflow at 1440px or 390px.
- **Scripts:** no console errors.
- **The form:** tested with WhatsApp set, email set, both set, and neither.

## Illustrations, not photographs
Every photo slot carries a drawn illustration in the school's colours — a classroom, a
book, a football, a bus, the building, a first-aid box and so on. They live in
`illustrations/`, with light-on-dark versions in `illustrations/dark/` for the green and
ink panels. `patterns.css` maps each slot to one.

They are deliberately **drawings and not photographs**. I did not generate photographs of
children, classrooms or the building, because on a live school website a made-up
photograph is a claim about a real place: a parent seeing a bright classroom reasonably
believes it is that school's classroom, and finds out otherwise on the tour. Stock
photographs of other people's children carry the same problem, more quietly. A drawing
claims nothing, so it can sit there honestly until the real picture exists.

Each is a small SVG you can edit in any vector editor, or recolour by hand: they use only
the brand palette, and no illustration is more than a few shapes.

To put a real photo in, drop an `<img>` inside the slot — it replaces the illustration — it fills the shape and the
pattern disappears by itself:
```html
<div data-picture-slot class="pic arch"><img src="photos/nursery.jpg" alt="Nursery children at the water table"></div>
```
Each slot keeps a `data-note` attribute saying what belongs there. Get parents' written
consent for any photograph showing a pupil.

The logo box shows the school's initials in the brand colours until a real logo arrives.

## Still to do
1. **Details.** Replace every remaining `[BRACKETED]` placeholder. The big ones: email address, street address, nursery ages, tour days and times, school day start and close, term dates, club days, and the Proprietor's letter. Search for `[` to find them all.
2. **A real parent quote** for the homepage, with that parent's permission.
3. **Photos.** Replace the patterns with real ones, as described above. Get parents' consent for any photo showing a pupil.
4. **Add the email address** to `site.js` to switch the email button on (see above).
5. **Portal**, in the top right of every page, still goes nowhere. Point it at your portal, or take it out.
6. **Social links** in the footer: Instagram, Facebook, YouTube.
7. **Privacy and Terms** in the footer have no pages yet. A Nigerian school collecting enquiries online needs a privacy note under the NDPA.
8. **The map** on the contact page is an empty box. Paste a Google Maps embed, or use a photo of the gate.
9. **Put the real domain** into `robots.txt` and `sitemap.xml`, and into the `og:image` line in each page's head.
10. **A social sharing image** at `social-card.jpg` (1200×630), so a link to the site looks right when shared on WhatsApp or Facebook.
11. **Approve the privacy notice and terms.** Both are drafts with `[BRACKETS]` for retention periods and a contact. A school collecting children's data should not publish these unread.
12. **Hosting and a domain**, then publish.
