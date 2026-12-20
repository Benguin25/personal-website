# Portfolio redesign: context handoff

Ben wants to redo how his personal site looks and feels. He's keeping the content (projects, experience, work-term reports, hobbies) and changing the presentation to something "special". This file holds everything from the first exploration session (Dec 15–20, 2026), so a new Claude session can pick up without the old chat.

**Status:** Built. Ben approved all four round 9 pages ("yep lookin good"), and the redesign is now in the Next.js app on branch `claude/cool-dijkstra-r0vcq2`. It goes live once that branch is merged.

## How Ben wants to work

- **Dark only.** Darker colours, no light mode (said Dec 20).

- Show ideas as quick visual or interactive prototypes first. Ben chooses, then we build.
- He wants it **bold but skimmable**: the concept can carry the whole look, but a recruiter must still find the resume, experience and projects within a few seconds.
- He prefers **clean but crafted, weird/experimental, and something to play with.**
- Static mockups don't convey interaction well. Build working prototypes.
- He doesn't want preview artifacts left in his Claude account. Keep previews as files (like this folder).

## What was tried, and how he reacted

### Round 1: six static mockups. Verdict: "all of these suck"
Files are in [`round1-concepts/`](round1-concepts/index.html).
1. Jumbotron / box score: the career as a sports broadcast (he's been a ref and ump since 2019).
2. Cartridge shelf: original handheld console, projects as game cartridges.
3. The rink: top-down hockey rink with faceoff dots as the nav.
4. Training run: the site as an ML training dashboard.
5. Work mode / play mode: a boring spreadsheet that flips into a game board (the Board at Work joke).
6. The zine: riso-print magazine.

**Why they failed:** every one was the same layout (hero → table → cards) wearing a costume, so they felt gimmicky and samey. **Don't do themed skins.**

### Round 2: three interactive prototypes
- **Throw** (physics discs you grab and throw): "shit".
- **Desk** (pan/zoom infinite canvas of cards): "ok but boring".
- **Learn** (a live Q-learning agent on a grid learns the path to the site sections): "pretty cool but don't love it". This was the closest.

References that shaped this round: Bruno Simon (3D drive-around portfolio), Rauno Freiberg and Paco Coursey (minimal, crafted), Lynn Fisher (yearly experimental redesigns). The lesson: **one genuinely fun interaction on top of a calm, well-made page.**

### Round 3: four variations on Learn
Cars evolving to drive a track shaped like "ben", a creature that **learns to follow the cursor** with a live "brain" panel, a visitor-coached agent, and a polished grid. **He liked Follow**: the cursor-following creature and the live brain panel. He **disliked that it had to learn first** (the clumsy start).

### Round 4 (current): the follow creature, four brain panels
Files are in [`prototypes/index.html`](prototypes/index.html). Open it in a browser; a pill at the bottom switches tabs. The creature is good at following from the first frame and roams the whole page (a fixed full-viewport canvas). The brain panel docks bottom-right and can be minimized.
1. **Neural net:** a tiny 4→6→2 network steers the creature, and the panel draws it live (inputs: cursor left/right, cursor ahead, distance, its own speed; outputs: turn, throttle). It trains in the browser in about 50 ms at load by imitating a hand-written steering rule. A Node simulation confirmed it settles on a still cursor and trails a moving one by about 120 px.
2. **Predicts you:** it forecasts where the cursor will be 0.6 s ahead (velocity plus turn rate) and cuts you off. A dotted ghost path shows the guess, and the panel shows a live accuracy score, your speed and your heading.
3. **Ben's brain:** the creature's head is Ben's face. The panel shows now playing, last commit, current co-op and "on my mind". It uses **sample values** for now, but the site already has `app/api/spotify` and `app/api/github` routes that could feed it live.
4. **Curious:** it swims over to whatever you hover (project cards, nav links, reports), circles it and highlights it. The panel shows attention bars and a one-line "thought". The thoughts are draft copy Ben should rewrite in his own voice.

**Ben's verdict (Dec 20):** Neural net: likes the idea, but the node-and-line diagram in a floating card "looks like AI slop". Predicts you: "pretty cool". Ben's brain: "ass", drop it. Curious: good, likes seeing what it's looking at. The brain box also sat in an awkward spot (floating bottom-right). He wants to agree on a concept and mock-up before anything is built into the site.

### Round 5 (current): one behavior, three ways to show its brain
File: [`prototypes/round5.html`](prototypes/round5.html), with tabs A/B/C in a pill at the bottom.

**Behavior (same in all three):** every frame the creature scores everything it can see (your cursor, every visible project, link and report, and, when you move fast, where you're about to go). It turns the scores into shares that add up to 100%, an attention mechanism, and goes for the winner, with hysteresis so it doesn't flicker. Point at something and it inspects it (Curious). Move fast and "where you're going" wins, so it cuts you off along a dotted forecast (Predicts you). Otherwise it follows you. This merges 1 + 2 + 4: the "neural net" idea is kept as *attention*, shown honestly, without drawing a fake network.

The three ways to show it, all without a floating card:
- **A · Wires:** lines run from the creature to every candidate on the page, thicker for more attention. Corner brackets mark the winner, and a small mono label sits by the creature ("inspecting Reservely · 64%").
- **B · Margin notes:** the creature leaves an editorial "fig. 6 — Reservely · 64%" note beside whatever it picks, with a leader line and the one-line thought in serif italics. Nothing shows while it's just following you.
- **C · Readout:** a ranked attention table (mono, hairlines) sits in the hero's right column as part of the layout. It shows what it's doing and its thought. Once you scroll past the hero, a one-line ticker takes over bottom-left.

**Ben's verdict (Dec 20):** picked **A · Wires**. He likes how the creature points at and brackets the buttons it's near. The prediction line was "too much, in your face", so drop prediction entirely. Wants a small readout box, done better. Doesn't like margin notes.

### Round 6 (current): Wires + a small readout box
File: [`prototypes/round6.html`](prototypes/round6.html), dark only, no tabs.
- Attention as in Round 5, minus the "where you're going" candidate, so there's no forecast or dotted line.
- Wires to everything it's weighing. The focus gets bright corner brackets; anything else above 20% gets faint ones. Brackets ease in and out.
- Readout: a 264 px glass box docked to the page's left margin at the bottom. A live dot, the top 3 things with thin bars and percentages, and its one-line thought in serif italics. Collapsible. Full width on phones.

**Ben's verdict (Dec 20):** loves the worm, the attention and the box. Next: make the rest of the site match while keeping what the current homepage has (Spotify, GitHub contributions, easy video-demo links).

### Round 7: the full homepage, dark, with the worm
File: [`prototypes/round7.html`](prototypes/round7.html). Same creature and box as Round 6, laid over everything on today's `app/page.tsx`:
- Sticky nav (Projects, Experience, About, Resume).
- Hero: open-to-work badge, name, one-line intro, "now: Magnet Forensics" line, Spotify now-playing card (sample data; the real build uses `components/SpotifyStatus` and `/api/spotify`), View projects / Resume buttons, GitHub / LinkedIn / email icons, photo on the right.
- Project demos: 4 video cards with a red play button that open YouTube (Mario Kart, Relay311, Reservely, NephroRx).
- Selected projects (4 more) with tags and "All 15 projects →".
- Experience rows with Report links for RBC and Magnet.
- GitHub contribution graph (sample data, recoloured to the accent; the real build uses `/api/github`).
- "Say hi" footer.
- Every card, link and widget has a one-liner, so the worm reacts to all of it. Once you scroll past the hero, the box shrinks to just its thought.

**Ben's verdict (Dec 20):** keep the worm features, but he doesn't like everything piled onto one long homepage, and wanted more than one option. Also: drop Wii Sports CV Bot (never finished), and the worm "locked" onto big boxes (like the photo) instead of following the mouse.

### Round 8: three short homepage layouts. Verdict: all rejected
File: [`prototypes/round8.html`](prototypes/round8.html), with tabs A/B/C. Each homepage is short and links out to separate pages (Projects, Experience, Writing, About).
- **Worm fix:** while it inspects something, it now stays at your cursor (kept inside that box, with a small wobble) instead of parking in the box's corner. Hovering a small thing inside a big one (a demo pill inside the demo tile) picks the small thing.
- **A · Index:** name and intro, with the attention box docked beside them. Below is a big typographic index of the pages (Projects, Demos, Experience, Writing, About), then a strip with Spotify, a 6-month GitHub graph and socials.
- **B · Bento:** one-screen grid of tiles: intro with buttons, photo, Spotify, "now at Magnet" tile, a big Mario Kart demo tile with the other demos as pills, GitHub graph, the attention box as a tile, and page links.
- **C · Sidebar:** a sticky left column (intro, page nav, Spotify, socials, attention box). The right column scrolls through big video-demo cards and the GitHub graph.
- Wii Sports CV Bot is removed. It's still on the live `/projects` page; ask Ben before touching the real site.

Ben's verdict: "all of these kind of suck. I still like the worm part… It just needs to be a normal, cool, well-structured website." Sidebar is "stupid". Index is out (he disliked the rows that expand like buttons). Bento was "not bad", but the spacing was off: too much empty space on both sides, it "looks a little funky" and "you can't find anything". Also: use separate pages, don't squish all projects onto one page, and the current Projects page layout isn't great.

### Round 9 (current): a normal, structured site
Files: [`prototypes/round9.html`](prototypes/round9.html) (Home) and [`prototypes/round9-projects.html`](prototypes/round9-projects.html) (Projects). The nav links between them.
- Shared shell: sticky nav (Home, Projects, Experience, Writing, About, Resume), a 1480px container with 24px gutters, a 12-column grid. Every tile has a labelled header with a "View all →" style link, so things are easy to find.
- **Home:** row 1 has the intro (badge, name, buttons, socials), the photo, and a column with Spotify and "Right now: Magnet". Row 2 is project demos (4 video cards, Mario Kart first). Row 3 has Experience (4 roles), GitHub (6-month graph plus a top-languages bar; sample data) and the attention box docked as a tile.
- **Projects:** a header with filter chips (All / AI / Web apps / Games) and the attention box beside it. Then three big featured cards (Mario Kart, Reservely, Relay311) with tags and Watch demo / Code / Live site buttons, then "Everything else" as a 4-column grid of the other 11. Wii Sports is left out. Stacks to one column on phones.
- Ben's verdict on Home + Projects: "ok ya i like this."
- **Experience** ([`prototypes/round9-experience.html`](prototypes/round9-experience.html)): header with jump links and the attention box. Then the three 2026 tech roles (Magnet, RBC, stealth startup) as wide cards, each with a photo, dates, 2–3 bullets and a work-term report button. "Other work" is a 3-column grid of compact cards (Code Ninjas, Riot Games, SharpStakes, Camp Green Acres, OMHA referee, MDBA umpire). Leadership and Awards & hackathons sit side by side as lists. Facts come from `app/experience/page.tsx`; bullets are trimmed.
- **About** ([`prototypes/round9-about.html`](prototypes/round9-about.html)): intro, suit portrait (`aboutMe1.jpg`) and the attention box. Then three stat tiles (4.0 GPA, Dean's List, 4 years honour roll), "Why computer science" / "Why Guelph", interests and stack, and an "Off the keyboard" photo grid of the 8 sports. The personal/academic goals sections and the 5-photo strip from the live page were left out to keep it tight.
- All four pages link to each other through the nav. On phones the nav shows only the name and Resume; the real build needs a menu button.

Ben's verdict on Experience and About: "yep lookin good."

## Built into the site (Dec 20)
- `app/site.css`: the round 9 CSS, ported almost as is. Fonts are IBM Plex via `next/font` (`--f-sans`, `--f-mono`, `--f-serif`). The bento grid class is `.bento` (not `.grid`, which collides with Tailwind's utility used by the report pages).
- `lib/content.ts`: all page content (projects, roles, other work, leadership, awards, hobbies, writing). Each item's `th` is the worm's "thought".
- `components/site/`: `Worm` (canvas + attention, mounted once in the layout; runs only on pages with `<main id="page">`, so the work-term reports stay clean; with reduced motion it skips drawing but the box still updates), `AttentionBox` (the docked readout; Worm fills it in), `Nav` (with a phone menu), `SiteFooter`, `Socials`, `SpotifyTile`, `GitHubTile`, `Icons`.
- Pages: `/`, `/projects` (filters in `ProjectsView.tsx`), `/experience`, `/about`, and a new `/writing` that lists the two work-term reports. `/rbc-2026`, `/magnet-2026` and `/hobbies` are unchanged apart from the new nav and footer.
- GitHub tile shows the last 26 weeks and a top-languages bar. Languages come from a new part of the existing GraphQL query in `lib/github.ts`; if that part fails, the contribution graph still shows.
- Removed: old `Navbar`, `Footer`, `ScrollProgress`, `BackToTop`, `GitHubActivity`, `SpotifyStatus`. Wii Sports CV Bot is no longer on the site.
 Also, should Wii Sports come off the live `/projects` page? (Not touched yet.)

(Round 7's plan, kept for reference.) **Next step if Ben approves:** build it into the Next.js app (a client `<Creature>` component with a fixed canvas, plus the attention box), restyle the homepage, then bring Projects, Experience and About into the same style.

## Content facts used (verified from the repo)
- CS at the University of Guelph, statistics minor. Open to internship and co-op roles.
- Work: Magnet Forensics, Software Developer Co-op (Fall 2026); RBC, GenAI Engineer Intern (Summer 2026); Stealth startup (a16z-backed), Spatial Data Associate (May–Jun 2026); Code Ninjas, Lead Coding Instructor (2025); Riot Games, Brand Ambassador (2025); SharpStakes, Sales Intern (2025–now); OMHA referee (Dec 2019–now); MDBA umpire (Jun 2019–now).
- Featured projects: Mario Kart Wii AI (16,197 races, best finish 2nd thanks to a Bullet Bill), Reservely ($3,000 Ontario grant, founder), Ashwood, Relay311, NephroRx (HackRx 2025), Board at Work (451 unit + 66 e2e tests), Bardown Hero, Wii Sports CV Bot. 15 projects in total on `/projects`.
- Writing: RBC and Magnet work-term reports at `/rbc-2026` and `/magnet-2026`.
- Avoid the team hockey photo (`hockey.JPG`): it shows other players' names.

## Notes for building it for real
- Stack: Next.js 14 app router, Tailwind, framer-motion (see `package.json`). The prototypes are plain HTML/JS with canvas, so the creature should port to a client component holding a fixed `<canvas>` plus a `requestAnimationFrame` loop. No new dependencies are needed.
- Respect `prefers-reduced-motion`, keep the panel collapsible, and make sure the creature never blocks clicks (`pointer-events: none` on the canvas).
- On mobile there's no hover. Follow the last touch point and let the panel sit inline in the hero.
