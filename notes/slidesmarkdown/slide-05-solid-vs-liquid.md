# Slide 05 — Solid vs Liquid: Grenades vs Plumbing

**Act 2: The Engineering Challenge**

---

## Solid vs Liquid: Grenades vs Plumbing

### Solid Rockets
- ✅ Simple, storable, reliable
- ✅ Ready to launch with minimal prep
- ❌ Once lit — **cannot throttle or stop**
- *Example:* Space Shuttle SRBs — 1.2M kg thrust each, burn for 2 minutes

### Liquid Rockets
- ✅ Higher performance
- ✅ Throttleable, restartable
- ❌ **Complex** — turbopumps, cryogenic propellants, plumbing
- *Example:* SpaceX Merlin (LOX + RP-1)

---

### Specific Impulse (Isp) — The Key Metric

> **Isp** = thrust per unit of propellant consumed per second (measured in seconds)
> Higher Isp = more efficient engine

| Engine Type | Typical Isp (sea level) |
|---|---|
| Solid propellant | ~270 s |
| Liquid (Merlin, LOX/RP-1) | ~282 s |
| Liquid (hydrogen/LOX) | ~450 s |

---

**The trade-off:** Simplicity vs Performance & Control

---

### Case Study: What a Serious Amateur Solid Rocket Looks Like

#### Stanford Student Space Initiative (SSI)
*Ad Astra Per Aspera — To the Stars Through Difficulties*

🌐 [ssi.stanford.edu](https://ssi.stanford.edu/)

In the US, amateur and student rocketry is a serious discipline. Stanford's SSI competes in the **Intercollegiate Rocketry Competition (IREC)** against university teams from around the world — building, testing, and flying high-power solid rockets to 10 km altitude and beyond.

**Annual budget: ~$30,000 USD**

[![Stanford SSI — launch footage](images/ssiStanford.jpg)](https://youtu.be/P0QfJPNTT3k?si=mtUbRqhnHLqTt_tZ&t=14)

---

#### The Redshift Rocket

| Spec | Value |
|---|---|
| Diameter | 10 cm |
| Length | 3.2 m |
| Wet mass | 26 kg |
| Motor | Cesaroni Technology N2900 |
| Total impulse | 14,000–15,000 N·s |
| Apogee | **10 km** |
| Airframe | Fibreglass with carbon fibre fins |
| Launch sites | Spaceport America (New Mexico), Black Rock (Nevada) |

![Redshift rocket cutaway — internal systems layout](images/rocketCutawayStanfordSSI.png)

*10 km is the cruising altitude of a commercial airliner.*

---

#### Why the Engineering Gets Interesting at 10 km

The Redshift is not just a tube with a motor. Each subsystem solves a specific problem that emerges at high altitude:

**Carbon fibre fins**
At supersonic speeds, fins flex. A flexible fin changes the aerodynamic forces on the rocket unpredictably. Carbon fibre's extreme stiffness-to-weight ratio keeps the fins rigid — and the rocket pointed up.

**Powered decoupling mechanism**
Standard high-power rockets separate their nosecone at apogee using a black powder charge — essentially a small explosive. At 10 km, the air is thin enough that the charge may not generate sufficient pressure to reliably split the airframe. SSI uses a mechanically actuated (motorised) system instead — guaranteed deployment regardless of ambient pressure.

**Software-defined GPS payload**
Under high dynamic loads — particularly near Max-Q — standard GPS can lose lock. A software-defined radio system gives the team the flexibility to adapt the signal processing for the specific conditions of each flight, maintaining accurate tracking throughout.

![Avionics bay — flight computer and radio system](images/flightcomputerStanfordSSI.png)

**High-gain antennas and specialised frequencies**
At 10 km range, a standard 433 MHz handheld radio won't maintain a reliable data link through the thin air and distance. SSI uses high-gain directional antennas and carefully chosen frequency bands to keep telemetry flowing throughout the flight.

---

![Stanford SSI rocket launch](images/L3RocketLaunchStanfordSSI.png)

---

### The first mass-produced rockets:The German V2s

[![V2 Rocket Cutaway](images/V2Cutaway3.png)](https://commons.wikimedia.org/wiki/File:V-2_Rocket_Assembling_and_Launching_1947.webm)

---

*Speaker note: The "grenade vs plumbing" framing is intentionally provocative. A solid rocket motor is elegant in its simplicity — and terrifying in its commitment. Segue into why liquids are worth the complexity.*

*Talk about:
-simple hobby rockets that people launch in the deserts of California here.
-what it takes, what it costs.
*

---

<!-- NAV-FOOTER -->
**Navigation:** [← Previous: Staging: Throwing Away the Ship](slide-04-staging.md) | [Index](INDEX.md) | [Next: The Heart of the Beast: The Turbopump →](slide-06-turbopump.md)
