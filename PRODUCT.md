# Product

<!-- impeccable:product-schema 1 -->

Product truth for the dasein-design website and phone app. Audience, goals and positioning confirmed by Steuart on 29 Dec 2026; the rest comes from the site's own texts and the recorded decisions. How it looks is not defined here: see `RAHMEN_DESIGN_GEMEINSAM.md`.

## Platform

web

## Users

Two groups, equally important. Neither wins by default when they conflict.

- **Clients (Bauherren), mostly in Vienna:** private people and small organisations with a house, flat, allotment house, small hotel, office or studio in mind. They ask: does this office suit me, can I trust it, whom do I call?
- **The profession:** other architects, offices and universities. They look at the work, the drawings, the CVs and the attitude behind them.

## Product Purpose

The public face of dasein-design, an architecture and design practice in Vienna. It presents the practice and works as a portfolio in equal parts.

A good visit ends in one or more of these (no ranking given):

- a call or e-mail to Cuong about a real project
- the visitor remembers the office
- the visitor trusts the office, because of the work, the CVs and the registrations
- the visitor passes a project on to someone else

## Positioning

What dasein-design can truthfully say about itself. The combination matters, not any single point.

- **Vienna and Britain:** both architects are registered in Austria (ZT) and the UK (ARB), trained in Glasgow, with experience in Vienna and London. They work in German and English.
- **One hand:** buildings, furniture, exhibitions and graphics.
- **Personal:** they look after every project themselves, from preliminary design to site supervision.
- **Own mind and humour:** the beetle, Wunder and the drawings. Serious work with a wink.

## Operating Context

- Two builds of one product: the desktop website (`index.html`) and the phone app (`phone/`, installable, works offline after one visit). They hold the same facts and must not drift apart.
- Sister products DOCH! and PASSAGE are Steuart's own apps, not dasein-design products. They share interface rules with the phone app.
- Hosted on GitHub Pages.
- Visitors on phones go to `phone/`. Wide screens opening `phone/` get the app in a centred frame. There is no tablet layout yet.

## Capabilities and Constraints

- Sections: über uns, Leistungen (IT, Projekte, Können), projekte with picture pop-ups, downloads & links, kontakt with map, impressum with privacy text.
- **Werk | Wunder** switch: Werk is the practice, Wunder a photo carpet sorted by theme. Wunder is a hidden extra. Never call it "Galerie".
- Desktop also has site search and the start page with the annotated beetle.
- German only for now. English texts exist in the code; DE | EN stays as a hint.
- In German interface text write "&", not "und".
- Built from numbered parts in `src/web/` and `src/phone/`. Never edit `index.html` or `phone/index.html` by hand; see `src/LIESMICH.md`.
- No cookies, analytics or advertising. No social media profiles.
- Going live needs Steuart's explicit yes.

**Roles, always stated this way:** Arch. DI Cuong Tran-Viet is the owner (Inhaber) since 2003 and the legally responsible publisher. Steuart J Mackenzie Harrison is an architect who works with him (Mitarbeit) and designed the site. Never call the practice a partnership or say both run it.

**Decided by Steuart (30 Dec 2026), do not raise again**

- "Architect" in Steuart's Impressum entry stays in English: it is the title he was given.
- The PDF names (guides, CVs, portfolio) stay visible, although the files do not exist yet.
- The photo titles in Wunder stay in English.

**Undecided**

- Final dasein-design logo for the phone title page.
- When English goes live; tablet layout; one responsive site instead of two builds.

## Brand Commitments

- Name: **dasein-design**, lower case with hyphen. File-style labels start with "dd -".
- The beetle is the emblem and may run through the whole site.
- The desktop site keeps the character of Steuart's "BIG STRIPES" poster design (Figma).
- Technical, annotated drawings are the preferred way to present projects.
- Voice in the picture texts (24 Dec 2026): short, dry, precise sentences that observe rather than sell. *Inferred from the texts, not separately confirmed as the voice for the whole site.*
- Short texts. "People don't read books on the internet" (Steuart). He still wants facts, dates and figures visible rather than hidden.

## Evidence on Hand

Real and usable:

- Both CVs with dates, offices and registrations: `src/web/0080_seite.html`
- Building types and phases of work: same file, Leistungen
- Drawings, models, photos and visualisations: `img/p-*.webp`, texts in `src/web/0085_bildtexte.js`. AI-edited pictures are credited as such; keep that credit.

Not there yet. Do not invent or present as fact:

- **Project list:** the current projects are placeholders. Place, year, client and status in the pop-ups are samples, not references. Real projects will follow from Steuart; three of them should stand out.
- Client quotes, awards and press: none on hand.
- PDFs: four client guides, both CVs and the portfolio are named on the site but do not exist in the repo.
- Cuong's ARB registration number, UID and supervisory authority; legal check of the privacy text. These need Cuong.
- Written permission for the partner logos is still to be confirmed.

## Product Principles

1. **Serve both readers.** A client must find who, what and how to call without knowing the profession; a colleague must find real drawings and dates without digging.
2. **The work earns the trust.** Only true projects, dates and registrations count as proof.
3. **The wit stays, the way stays clear.** Beetle and Wunder make the office memorable; they never stand between a visitor and the contact.
4. **Short, factual, visible.** Cut words before hiding facts.
5. **One office, one set of facts.** Website and phone app say the same thing.

## Accessibility & Inclusion

- Real text for titles, button names that contain the visible words, one h1 and one main per page, visible keyboard focus.
- Respect "reduce motion".
- Never rely on colour alone.
- Tap areas at least 44 × 44 px in the phone app; extend them invisibly. Known exceptions are Steuart's decisions.
- Browser zoom stays allowed.
- No formal standard (such as WCAG level) has been set.
