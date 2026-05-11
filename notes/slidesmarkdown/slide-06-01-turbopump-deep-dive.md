# Slide 06.1 — Why Turbopumps Are Rocket Science

**The Most Demanding Machine Ever Built**

---

## The Core Problem

A rocket engine needs an enormous amount of propellant delivered into the combustion chamber at extremely high pressure — continuously, reliably, without a single hiccup.

Consider a **Purdue University peroxide/RP-1 research turbopump**:

| Parameter | Value |
|---|---|
| Rotational speed | **90,000 RPM** |
| Delivery pressure | **~6,000 psi (413 bar)** |
| Physical size | Roughly the size of a **loaf of bread** |
| Thrust produced | **~5,000 lbf (22 kN)** — two small cars lifted straight up |

| | |
|---|---|
| ![Turbopump design overview](images/turbopump/turbopumpDesign.png) | ![Turbopump cross-section](images/turbopump/turbopumpCrossSection.png) |
| *Turbopump design* | *Cross-section showing internal flow passages* |

If this pump is moving peroxide and RP-1 at those pressures, it is processing several **megawatts of fluid power** in a package you could carry in one hand.

> *A turbopump is like running a Formula 1 turbocharger, a jet engine, and a fire hose — all at the same time — while the machine is trying to tear itself apart.*

---

## Why Not Just Use High-Pressure Tanks?

You could push fuel using very heavy pressure vessels. But rockets are brutally mass-sensitive.

- **Heavy tanks** → less payload → less fuel → less orbit capability

So instead, rockets use:
- **Lightweight, low-pressure tanks**
- Plus a **tiny, ultra-powerful pump**

The turbopump becomes the heart of the rocket engine. Every kilogram saved in the tank is bought by making the pump work harder.

---

## Why It Is So Difficult

The turbopump combines almost every branch of engineering into a single machine:

| Problem | Why It's Hard |
|---|---|
| Fluid dynamics | Liquids moving at enormous speeds |
| Cavitation | Fluids literally boiling inside the pump |
| Structural mechanics | Rotors under massive centrifugal loads |
| Vibrations | Tiny imbalances can destroy the engine |
| Thermal engineering | Cryogenic or extremely hot fluids |
| Materials science | Metals under huge stress and corrosion |
| Manufacturing | Complex 3D internal passages |

---

## Cavitation: The Hidden Enemy

At 90,000 RPM, fluid pressure can locally drop so low that liquid **suddenly forms vapour bubbles**. This is called **cavitation** — and it is catastrophic:

1. Bubbles form in the low-pressure zone
2. Then violently collapse microseconds later
3. Generating shockwaves and tiny liquid hammer-blows against the metal

**Think:** water turning into microscopic grenades inside the pump.

Cavitation can:
- Destroy impeller blades
- Cause violent vibration
- Reduce pump performance dramatically
- Trigger catastrophic pump failure

### The Inducer: Cavitation's Answer

This is why the Purdue design uses **inducers** ahead of the main impellers — a pre-compressor for liquids that gently raises pressure before the main pump stage, preventing bubbles from forming in the first place.

| | |
|---|---|
| ![Cavitation visualisation near inducer blades](images/turbopump/cavitationVisualizationNearInducerBlades.png) | ![Static pressure contours at inducer hubs and blades](images/turbopump/staticPressureContoursInducerHubsBlades.png) |
| *Cavitation forming near inducer blades* | *Static pressure contours — the inducer raising pressure before the main stage* |

### The Design Tradeoff

Rocket engineers want:
- **Low tank pressure** → lighter rocket
- **High pump performance** → higher thrust

But lower tank pressure makes cavitation *more* likely. So the inducer geometry becomes incredibly delicate. Tiny changes in blade angle, inlet diameter, rotational speed, or fluid temperature can completely determine whether the pump survives.

---

## A Turbopump Is Designed in Layers of Physics

Engineers cannot design this by intuition alone. The modern multi-stage workflow:

| Stage | What It Solves |
|---|---|
| **1D calculations** | Flow rates, pressures, shaft power, cavitation limits |
| **2D/3D CAD** | Blade geometry, flow passages, turbine layout |
| **CFD simulations** | Pressure waves, flow separation, turbulence |
| **Rotor dynamics** | Shaft vibration, resonances, bearing loads |
| **Finite Element Analysis** | Thermal expansion, stress, fatigue life |
| **Physical testing** | High-speed cameras, cold-flow water testing, vibration validation |

---

## The Materials Problem

Different parts of the same machine operate in radically different environments simultaneously:

| Component | Material |
|---|---|
| Pump housings | Stainless steel |
| Turbine blades | Nimonic 90 |
| Hot sections | Inconel 718 |
| Shaft | Inconel 625 |

![Turbopump material selection](images/turbopump/turboPumpMaterialSelection.png)

Modern rockets increasingly use **additive manufacturing** (metal 3D printing) and laser sintering to create complex internal cooling passages — because many of these shapes are nearly impossible to machine conventionally.

![3D-printed turbopump prototype](images/turbopump/3DPrintedPrototype.png)

---

## What a Turbopump Actually Is

A turbopump operates:
- At **jet-engine rotational speeds**
- With **explosive propellant flow rates**
- Under **extreme thermal and structural stress**
- While balancing **unstable fluid physics**

It is simultaneously:
- A **turbine**
- A **compressor**
- A **precision bearing system**
- A **thermal machine**
- A **controlled explosion support system**

![Pressure and velocity contours — oxidizer pump impeller and volute](images/turbopump/pressureVelocityContoursOxidizerPumpImpellerVolute.png)

*Pressure and velocity contours inside the oxidizer pump impeller and volute*

---

Which is why, historically, **turbopumps have been one of the main reasons rockets fail**.

---

<!-- NAV-FOOTER -->
**Navigation:** [← Back: The Heart of the Beast](slide-06-turbopump.md) | [Index](INDEX.md) | [Next: Manufacturing the Shell →](slide-07-manufacturing.md)
