# Slide 10.5 — The ASLV Era: Trial by Fire

**1987–1994: Four Flights, Hard Lessons, One Success**

---

## Building on the SLV

The **Augmented Satellite Launch Vehicle (ASLV)** was ISRO's next step — a bridge between the tiny SLV-3 and the massive PSLV that was already on the drawing board.

The approach: take the SLV core and strap two additional solid boosters onto its sides. Simple in concept, brutal in execution.

| Spec | Value |
|---|---|
| Height | 23.5 m |
| Diameter | 1 m |
| Mass | 41 tonnes |
| Stages | 5 (SLV core + 2 strap-on boosters) |
| Fuel | Entirely solid |
| Target payload | 150 kg to 400 km LEO |

The strap-on configuration ISRO first attempted here — igniting boosters mid-air, managing asymmetric thrust, then cleanly separating spent stages — is the same fundamental architecture used in the **PSLV and GSLV** today.

---

## The Engineering Challenge

Two new problems ISRO had never faced before:

**1. Mid-air booster ignition**
The strap-on boosters had to ignite at altitude, in flight, precisely as the first stage burned out. Timing, ignition reliability, and the resulting asymmetric thrust load all had to be managed simultaneously.

**2. Aeroelastic instability**
The ASLV's height-to-diameter ratio was extreme. A tall, thin rocket bends and vibrates as it pushes through the atmosphere — and the ASLV was particularly susceptible. Critically, several key events (core ignition, booster separation) were timed to occur near the **tropopause**, where dynamic aerodynamic loads on the vehicle are at their maximum.

This phase of flight is called **Max-Q** — you may have heard it called out during SpaceX launches. For the ASLV, Max-Q was where everything went wrong.

This aerodynamic characterisation work was conducted at the **NAL (National Aeronautics Laboratory) 1.2m Trisonic Wind Tunnel Facility**.

---

## The Failures

![ASLV rocket lifts off](images/ASLVD1Launch.jpeg)

### D1 — 1987
The first flight. The strap-on boosters burned normally — then the **core motor failed to ignite** as they separated. The rocket fell back.

### D2 — 1988
The second attempt. The rocket lifted off, flew for **46 seconds**, then became aerodynamically unstable and broke apart. Root cause: **control law failure** — the guidance system couldn't compensate for atmospheric turbulence fast enough. The rocket's own motion overwhelmed the computer trying to correct it.

Two high-profile, public failures. Both taught ISRO things that couldn't have been learned any other way:

- **Aeroelasticity** — how a rocket's structure flexes and resonates in flight, and how that feeds back into control
- **Closed-loop guidance robustness** — the guidance system needed to react faster, with wider margins, to real atmospheric disturbance rather than the smooth conditions of a wind tunnel

---

## Partial Success, Then Victory

### D3 — 20 May 1992
Carrying the **106 kg SROSS-C satellite**. A partial failure — the satellite reached orbit but in a lower-than-intended trajectory, limiting its operational life. Progress, not success.

### D4 — 5 May 1994
Carrying the **113 kg SROSS-C2 satellite**. **Success.** Four flights. Seven years. One clean orbital insertion.

---

## What ASLV Really Was

The ASLV never became an operational rocket. It flew four times and retired. But that was always part of the plan.

ISRO used it as a **live test programme** for every subsystem the PSLV would need: strap-on ignition, stage separation at Max-Q, aeroelastic control, closed-loop guidance at scale. The failures of D1 and D2 were, in retrospect, expensive but essential.

By the time PSLV flew in 1993, ISRO had already learned — the hard way — everything the ASLV had to teach.

---

<!-- NAV-FOOTER -->
**Navigation:** [← Back: India's Rocket Story](slide-10-india-rockets.md) | [Index](INDEX.md) | [Next: Reusability →](slide-11-reusability.md)
