# Orbit Rocket

An exploration of rocketry — from the physics that governs every launch to the gritty human stories behind the companies and institutions that have actually built them.

This repo contains research notes, speaker material, an image library, and a programmatically generated PowerPoint presentation.

---

## What's in here

| Path | Contents |
|---|---|
| `notes/RocketTalk1-5.txt` | Iterative planning documents tracing the presentation from first outline to final speaker notes |
| `notes/slidesmarkdown/` | Per-slide markdown files, 100+ supporting images, and cue cards |
| `slideshow/generate.js` | Node.js script (PptxGenJS) that builds the PPTX from scratch |
| `slideshow/orbit-rocket.pptx` | The generated presentation |
| `slideshow/slides_qa/` | JPEG previews of every slide |
| `docs/` | Reference PDFs (MIT 16.512 lecture on turbopumps, Purdue turbopump research) |

---

## The presentation

The talk is structured as four acts, roughly 60 minutes total.

### Act 1 — The Hook & The Physics (15 min)

Opens with Diwali bottle rockets as a shared reference point, then builds up the foundational physics:

- **Tsiolkovsky's Rocket Equation** — the exponential relationship between fuel mass and velocity that makes spaceflight hard by definition
- **The Gravity Well** — what "reaching orbit" actually means and why altitude alone isn't the challenge
- **Staging** — the counterintuitive trick of throwing away most of your rocket mid-flight to beat the mass fraction problem

### Act 2 — The Engineering Challenge (15 min)

Where the physics meets metal:

- **Solid vs Liquid Propulsion** — the grenade vs the plumbing system; why liquids win for orbital rockets despite their complexity
- **The Turbopump** — arguably the most demanding mechanical device ever built: spinning at 30,000+ RPM, handling cryogenic propellants at −250 °C while combustion chambers reach 3,500 °C, all while weighing as little as possible. Covers cavitation, design workflow, and materials choices.
- **The Shell** — lightweight alloys, friction-stir welding, and surviving Max-Q (peak aerodynamic pressure during ascent)

### Act 3 — The Story of New Space (20 min)

The human side: how a handful of individuals built orbital rockets from (near) scratch.

- **SpaceX** — Elon Musk's 2001 trip to Russia, the $100 M budget, three consecutive failures before Falcon 1 finally reached orbit
- **Rocket Lab** — Peter Beck building engines in a backyard shed in New Zealand, then raising $75 M and launching from a remote peninsula
- **India's Rocket Story** — ISRO's arc from scientists bicycle-transporting a rocket nose cone to a church-turned-launchpad in Thumba, through the SLV-3, ASLV, and PSLV programmes, the Nambi Narayanan espionage case, and the current private-sector wave (Skyroot, Agnikul, Pixxel, Space Fields)

### Act 4 — The Price of Admission & Close (10 min)

- **Reusability** — how landing and refurbishing a booster breaks the throwaway economics that kept launch costs at $10,000/kg, and the path toward $50/kg
- **Capital efficiency** — what SpaceX and Rocket Lab got right that SPAC-era competitors didn't
- **Closing line**: *Physics sets the rules. Engineering finds the loopholes. Grit pays the tuition.*

---

## Building the presentation

```bash
cd slideshow
npm install
node generate.js
```

The script writes `orbit-rocket.pptx` in the same directory. Slide previews land in `slides_qa/`.

---

## Key themes

1. The rocket equation is a hard constraint — every design decision is an attempt to cheat it within the laws of physics.
2. The turbopump is the single component that most determines whether a liquid-fuelled rocket is competitive.
3. Reusability is not a feature — it's a different economic model entirely.
4. India's space programme optimised for national development rather than prestige, and that framing shaped everything from budget to mission choice.
5. Every successful orbital programme absorbed catastrophic failures and continued anyway.
