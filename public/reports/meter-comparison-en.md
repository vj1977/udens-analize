# Sontex Superaqua 1 vs. Apator Ultrimis NEO
### Technical & Anti-Tampering Comparison

*Prepared: March 2026 | Annas Brigaderes iela 3, Rīga*

---

## Key Specifications

| Specification | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| **Measurement** | Mechanical single-jet, inductive scan | Ultrasonic 3D transit-time (W-Sonic) |
| **Moving parts** | Yes (impeller) | None |
| **MID R-class** | R500 H / R315 V (max) | **R2000** (4× higher) |
| **Starting flow (DN15)** | 1–2 l/h | **0.75 l/h** |
| **Battery life** | 15 years | 16 years |
| **Temperature** | **T90** (up to 90°C) | T70 (up to 70°C) |
| **IP / Pressure** | IP68 / PN16 | IP68 / PN16 |
| **Communication** | wM-Bus, LoRaWAN, NFC | wM-Bus, LoRaWAN, NFC |
| **Encryption** | AES-128 | AES-128 |
| **Data logging** | 15 months monthly | **100 months monthly + 320 days daily** |
| **EMC class** | E1 | **E2** (higher immunity) |
| **DN sizes** | DN13, DN15, DN20 | DN15–DN50 |
| **Weight (DN15)** | ~0.4 kg | ~0.31 kg (composite) |
| **Installation** | Horizontal preferred | **Any orientation** (R1600 all positions) |

> **Note:** Superaqua 1 supports T90 — a meaningful advantage for hot water above 70°C.

---

## Anti-Tampering Comparison

| Attack Method | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| **External magnets** | Reduced risk (inductive scan) + alarm | **Immune** — no magnetic components |
| **Backflow** | Detected (alarm) | **Immune** — logs forward/reverse separately |
| **Low-flow theft** | 1–2 l/h threshold | **0.75 l/h** threshold |
| **Air injection** | Can disrupt impeller | "No water" detection alarm |
| **Physical bypass** | Pattern analysis only | **Bypass flow alarm** (>Q4 for 30s) |
| **Orientation change** | R-class drops if tilted | **No effect** — R1600 all orientations |
| **Pipe obstruction** | Can jam impeller | Minimal effect — full-bore design |
| **NFC tampering** | Password-based (default: 0x1234) | **Security Credits** — 40 lifetime changes |

### Alarm Capabilities

**Superaqua 1** — 8 alarm types: system error, low battery, manipulation, radio error, pipe rupture, leakage, over-flow, backflow.

**Ultrimis NEO** — 12+ alarm types including: reverse flow, small leak, large leak/bypass, frost warning, Legionella warning, no flow (30 days), no water, low battery, housing tamper, magnetic manipulation, over-temperature, zero flow. Sends **instant emergency telegrams** on tampering events.

---

## Accuracy & Long-Term Performance

The R-class ratio (Q3/Q1) determines how accurately a meter captures the full range of real-world flows.

| Metric | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| **Max R-class** | R500 (horizontal) | **R2000** |
| **Standard delivery** | R160 | R100 (configurable to R800+) |
| **At R160, min flow Q1** | 15.6 l/h | 15.6 l/h |
| **At R800, min flow Q1** | N/A | **3.13 l/h** |
| **Accuracy over time** | Degrades (impeller wear) | **Stable** (no moving parts) |
| **Self-calibration** | None | **Auto-Signal Leveling** (weekly) |

Academic research confirms mechanical meter degradation:
- Starting flow rates increase from ~7 l/h (new) to 40+ l/h after 9 years *(Karadirek, 2023)*
- New mechanical meters already under-read by ~4% *(Arregui et al., 2018)*
- Ultrasonic meters show no wear-related accuracy loss

---

## Certifications

| Certification | Superaqua 1 | Ultrimis NEO |
|:---|:---:|:---:|
| **MID 2014/32/EU** | Yes | Yes |
| **OIML R49 / ISO 4064** | Yes | Yes |
| **ACS** (France) | Yes | Yes |
| **KTW/W270** (Germany) | Yes | Yes |
| **DVGW** (Germany) | — | Yes |
| **WRAS** (UK) | — | Yes |
| **KIWA** (Netherlands) | — | Yes |
| **SVGW** (Switzerland) | Yes | — |
| **ÖVGW** (Austria) | Yes | — |

Superaqua 1 has stronger DACH-region coverage. Ultrimis NEO covers a broader European footprint.

---

## How They Work

**Superaqua 1:** Water enters through a nozzle onto an impeller wheel. Rotation speed = flow velocity. An inductive sensor detects impeller rotation electronically (no magnetic coupling), reducing magnetic fraud risk versus traditional designs. Still subject to bearing wear, deposits, and debris.

**Ultrimis NEO:** Two piezoelectric transducers send ultrasonic pulses along a W-shaped path through the measurement chamber. Transit-time difference between upstream/downstream pulses = flow velocity. No moving parts, no obstructions in flow path, no wear. Auto-Signal Leveling compensates for transducer aging.

---

## Installation Best Practices

Both meters are rated **U0/D0** — no straight pipe sections required.

| Requirement | Superaqua 1 | Ultrimis NEO |
|:---|:---|:---|
| Orientation | Horizontal preferred | Any orientation |
| Activation | Auto after ~10L flow | Auto after flooding + 6L flow |
| Filters required | No | No |
| Check valve | External (recommended) | OCEAN backflow preventer (optional) |

**Anti-tampering installation checklist:**
- Tamper-evident serialized seals on all couplings
- Backflow prevention valve downstream
- Locked meter enclosure with utility-specific locks
- Change default NFC passwords immediately (Superaqua 1: default is 0x1234)
- Log all seal serial numbers in utility database

---

## Conclusion

Both meters are certified, reliable instruments suitable for residential water metering.

**Superaqua 1 strengths:**
- T90 hot water rating (the only option above 70°C)
- 15-year battery life
- SVGW/ÖVGW approvals for Swiss and Austrian markets
- Inductive scan — significantly better than traditional magnetic-coupling meters
- Proven track record in Latvian residential buildings

**Ultrimis NEO strengths:**
- Physics-based magnetic fraud immunity (no magnets, no moving parts)
- R2000 metrological range (4× higher)
- 0.75 l/h starting flow captures micro-consumption
- No accuracy degradation over time
- 100 months of data logging
- Broader European certification portfolio
- NFC Security Credits prevent electronic tampering

The choice depends on building priorities. For hot water systems above 70°C, the Superaqua 1 is the clear choice. For maximizing measurement accuracy, anti-tampering security, and long-term maintenance-free operation, the Ultrimis NEO offers advantages inherent to ultrasonic technology. Both solutions effectively address water loss when properly installed with tamper-evident seals and remote monitoring.

---

*Sources: Sontex Superaqua 1 Datasheet (ref. 24/11), Apator Ultrimis NEO Datasheet (ref. 2024.153.EN.G), Arregui et al. (2018), Karadirek (2023), Monedero et al. (2015), OIML R49-1:2013*
