# STR-S1 · Forces and members from zero

**Structural Design Mastery Playbook · Stage 1 · Forces and members**

| Field | Value |
|---|---|
| Version / date | 0.1 · 10 Dec 2026 (built into HAMWE 2 0.12) |
| Replaces | STR-V01's modules M01–M10 and the week-one setup. V01 stays in Learn as a reference volume |
| Prerequisites | None. Assumes school arithmetic and nothing else |
| Hour budget | Lesson zero 0.5 h · R01 4 h · R02 5 h · R03 4 h (this batch) |
| AI | Explains only. See lesson zero, part 4, in Software's pilot volume |
| Codes | None in Stage 1. Loads are given in each question; Stage 2 brings the Eurocodes, with BS alongside |

## 0. About this volume

### 0.1 Why this volume exists

STR-V01 was written for someone coming back to mechanics. It opened with a fast track keyed to a diagnostic, and taught its maths in the last module, after the modules that needed it. This volume starts from zero and climbs in rungs, one idea at a time. Maths is taught in the part that first uses it.

Two structures run through the whole stage: a **steel carport** and a **two-storey house**. Each rung fills in one more piece of them, and Stage 1 ends with you taking each one through on your own.

### 0.2 The ramp

| Rung | The one idea | Planned | Then, outside (Sundays) |
|---|---|---|---|
| L00 | How Structural lessons work | Mon 14 Dec | — |
| R01 | Forces, weight and units | Mon 14 – Wed 16 Dec | Sun 20 Dec: *Engineering Statics* ch. 1 |
| R02 | Forces as arrows: components, resultants, balance at a point | Wed 16 – Fri 18 Dec | Sun 20 Dec: ch. 2 (flat parts); Sun 27 Dec: ch. 3 (flat parts) |
| R03 | Moments: the turning effect | Fri 18 – Tue 22 Dec | Sun 27 Dec: ch. 4 (flat parts) |
| R04 | Supports and free-body diagrams | Tue 22 – Thu 24 Dec | Sun 3 Jan: ch. 5.1–5.4 |
| R05 | Equilibrium: finding the reactions | Thu 24 – Wed 30 Dec | Sun 10 Jan: ch. 5.6–5.7 |
| R06 | Distributed loads and the load path | Wed 30 Dec – Mon 4 Jan | Sun 10 Jan: ch. 7.8 |
| R07 | Trusses I: the method of joints | Mon 4 – Wed 6 Jan | Sun 17 Jan: ch. 6.1–6.4 |
| R08 | Trusses II: the method of sections | Wed 6 – Fri 8 Jan | Sun 17 Jan: ch. 6.5 |
| R09 | Inside a beam: shear force and bending moment | Fri 8 – Wed 13 Jan | Sun 24 Jan: ch. 8.1–8.6 |
| R10 | Shear and moment diagrams, fast | Wed 13 – Fri 15 Jan | Sun 31 Jan: ch. 8.7–8.8 |
| R11 | Centroids and section properties | Fri 15 – Wed 20 Jan | Sun 7 Feb: ch. 7.1–7.5 and 10.1–10.4 |
| R12 | Stress, strain and materials | Wed 20 – Fri 22 Jan | Sun 14 Feb: *Strength of Materials* ch. 2–5 |
| R13 | Bending and shear stress | Fri 22 – Tue 26 Jan | Sun 21 Feb: ch. 9–10 |
| R14 | Deflection | Tue 26 – Fri 29 Jan | Sun 28 Feb: ch. 11 |
| R15 | Columns and buckling | Fri 29 Jan – Tue 2 Feb | Sun 7 Mar: ch. 15 |
| R16 | Axial and bending together | Tue 2 – Thu 4 Feb | Sun 7 Mar: ch. 14 |
| PR1 | Project 1, alone: the steel carport | Thu 4 – Thu 11 Feb | — |
| PR2 | Project 2, alone: the house frame | Thu 11 – Wed 17 Feb | — |
| Check | The Stage 1 check | Wed 17 – Thu 18 Feb | — |

At about 2 hours each weekday, with 25 Dec and 1 Jan off. *Engineering Statics: Open and Interactive* (Baker and Haynes) is free online at engineeringstatics.org. Do its end-of-chapter exercises on the Sunday shown, a week or more after the rung, without AI. Skip the 3D sections; Stage 1 stays flat.

### 0.3 This week (Mon 14 – Fri 18 Dec)

| Day | Do |
|---|---|
| Mon | Lesson zero · R01 why, parts 1–2 |
| Tue | R01 parts 3–5 |
| Wed | R01 Break it, summary, Do it cold, end check · R02 why, part 1 |
| Thu | R02 parts 2–4 |
| Fri | R02 part 5 to the end check · R03 why, part 1 |

### 0.4 How it works in HAMWE

Each calculation Try it has three steps: **Estimate first** (a rough number, locked before you calculate), **Calculate** in the calc sheet, then **Check my answer**, which compares your sheet with the lesson's answer to within 2%. Keep a sheet in the calc book when it belongs to the carport or the house. The pilot log runs here too: one line at the foot of each part.

### 0.5 Units and signs used throughout

- Forces in **kN**, lengths in **m** (section sizes in **mm**), moments in **kNm**, loads on an area in **kN/m²**, along a line in **kN/m**, unit weights in **kN/m³**.
- x is to the right, y is up. A force pointing right or up is positive.
- A moment that turns anticlockwise is positive.
- Angles are in degrees, measured from the horizontal unless a question says otherwise.

---

## [S1.L00] How Structural lessons work

**Time:** 30 min. **AI:** not needed.
**Practice:** the calc sheet in HAMWE, then pencil and paper.

This is short. You've already done Software's lesson zero, so the lesson shape, the hint ladder and "needed help" are the same here. This one covers what's different in Structural: estimating first, the calc sheet, the calc book and the field log.

### Part 1 · Estimate, calculate, check (10 min)

**The idea.** Before you work a number out, guess it roughly. Then work it out properly, then compare. The gap between the guess and the answer is how your judgement grows. An engineer who knows a beam load "should be about 20 kN/m" spots a slip that gives 200 at once.

Your estimate locks when you press **Lock it**, so it stays honest. HAMWE keeps every estimate and shows how close they get over the weeks. If you have no idea at all, press **No idea yet**: that's allowed, and it shows where to build a feel.

**Worked example.** A bedroom is 4.2 m by 3.6 m. How much floor is that?

Estimate first: about 4 × 4 = 16 m². Then calculate: 4.2 m × 3.6 m = **15.1 m²**. The estimate was 6% high: close.

**Try it.** The sitting room is 5.4 m by 4.8 m. Find its floor area.
**Result:** 25.9 m²

<details><summary>Hint 1</summary>

Area of a rectangle is length times width. On the calc sheet, one line does it: `A = 5.4 m * 4.8 m`.
</details>

<details><summary>Answer</summary>

`A = 5.4 m * 4.8 m` gives **25.9 m²** (25.92 m²). A good estimate was about 5 × 5 = 25 m².
</details>

### Part 2 · The calc sheet (10 min)

**The idea.** The calc sheet is a page where you write a calculation one step a line, the way you would on paper. HAMWE does the arithmetic, carries the units and shows each line as a formula with its numbers.

- A line gives a **name** a value: `b = 3.6 m`. Names can have a small label after an underscore: `A_room`, `g_k`. Greek letters are spelled out: `gamma`, `sigma`, `theta`.
- **Numbers take units**, written right after them: `175 mm`, `3.6 m`, `25 kN/m3`, `9.81 m/s2`. Write `m2` for m² and `m3` for m³.
- `*` multiplies, `/` divides, `^` raises to a power, brackets work as usual. `sqrt( )`, `sin( )`, `cos( )` and `tan( )` are there too, in degrees.
- **Enter** starts a new line. A line starting with `#` is a heading or a note.

**Worked example.** How many 600 mm square tiles cover the bedroom from part 1?

```calc
A_room = 4.2 m * 3.6 m
A_tile = 600 mm * 600 mm
n = A_room / A_tile
```

The sheet shows A_room = 15.1 m², A_tile = 3.60×10⁵ mm² (that's 0.36 m²), and n = **42.0**. The units cancelled, so n is a plain number: 42 tiles, before any cutting waste.

**Try it.** The house's veranda is 6.0 m by 2.4 m, paved with 400 mm square blocks. How many blocks?
**Result:** 90

<details><summary>Hint 1</summary>

Find the veranda's area, then one block's area, then divide. Three lines.
</details>

<details><summary>Answer</summary>

```calc
A_v = 6.0 m * 2.4 m
A_b = 400 mm * 400 mm
n = A_v / A_b
```

A_v = 14.4 m², A_b = 0.16 m², so n = **90.0** blocks.
</details>

### Part 3 · When the sheet complains (5 min)

**The idea.** The sheet won't let units clash. Three messages you'll meet:

| The sheet says | Usually means |
|---|---|
| You can't add m² and m | one of the numbers is the wrong kind of thing, or is missing a unit |
| I don't know `b` yet | the name isn't defined above, or its capitals differ (`B` is not `b`) |
| 4.2 has no unit | fine for a plain factor; for a length or a load, write its unit |

Read the message, fix the line, and the lines below it update by themselves.

**Try it.** A line reads `A = 4.2 m * 3.6 m + 2.0 m`, and the sheet says "You can't add m² and m". In your own words: what's wrong, and what might the person have meant?

<details><summary>Answer</summary>

4.2 m × 3.6 m is an area (m²), and 2.0 m is a length. You can't add an area to a length, any more than you can add kilograms to metres. They probably meant to add another area, for example 2.0 m × 1.5 m for a corridor: `A = 4.2 m * 3.6 m + 2.0 m * 1.5 m`.
</details>

### Part 4 · The calc book and the field log (5 min)

**The idea.** Two things keep your work.

- **The calc book.** When a calc sheet belongs to the carport or the house, press **Keep in calc book**. It gets a number (C-001, C-002 …), a date and a link to the lesson it came from. Stage 1 ends with each project printed as a calc package: the start of your evidence for EBK.
- **The field log.** Each Sunday there's a short spotting task tied to the week's rung: a photo of a real structure you pass in Nairobi, with its load path marked in ink. Structures are everywhere; looking at them with the week's idea makes the idea stick.

Both live in Structural's **Calc book** section.

### Self-check quiz S1.Q00

1. Why do you estimate before you calculate?
2. What does the calc sheet do that a pocket calculator doesn't?
3. How do you write 25 kilonewtons per cubic metre on the calc sheet?
4. The sheet says "I don't know B yet", but two lines up you wrote `b = 3.6 m`. Why?
5. When should you press Keep in calc book?

**Done when:** every part is read; S1.Q00 ≥ 80%.

---

## [S1.R01] Forces, weight and units

**Time:** about 4 h over two or three sittings. **AI:** explains only.
**You need:** nothing but HAMWE. A pencil helps.
**Practice:** the calc sheet in HAMWE, then pencil and paper.

**Learning outcomes.** By the end, without help, you can:

1. **Say** the difference between mass and weight, and turn kilograms into kilonewtons.
2. **Tell apart** a point load (kN), a line load (kN/m) and an area load (kN/m²), and turn one into another.
3. **Work out** the self-weight of a slab, a wall or a column from its unit weight and size.
4. **Catch** a unit mistake from the result's unit, or from an estimate that's far off.

### Why this lesson (5 min)

Every structure is there to carry weight: its own, and whatever sits on it or blows against it. Engineers count weight as a force, in **kilonewtons**, and spread it over areas and along lines. Nearly every calculation in this track starts by turning "a 1,000 litre tank" or "a 175 mm slab" into kN, kN/m² or kN/m.

Unit slips are among the most common errors on small projects: a size in millimetres used as metres, or kilograms used as kilonewtons. Each gives an answer 10, 100 or 1,000 times wrong. This lesson builds the habit that catches them.

By the end you'll have the first number for the house: the load on its first beam, B1.

### Part 1 · Mass and weight (15 min)

**The idea.** **Mass** is how much stuff something is made of, in kilograms (kg). **Weight** is the force with which gravity pulls that mass down. A force is measured in **newtons** (N).

To turn mass into weight, multiply by gravity, g = 9.81 m/s²:

$$W = m \times g$$

A newton is small, about the weight of an apple, so structures are counted in **kilonewtons**: 1 kN = 1,000 N.

A handy rule of thumb: **1 kN is about 100 kg** (it's 102 kg, exactly). So a 50 kg bag of cement weighs about 0.5 kN.

**Worked example.** A solar panel (PV module) has a mass of 28 kg. What does it weigh?

```calc
m = 28 kg
W = m * 9.81 m/s2
```

W = 28 kg × 9.81 m/s² = 275 N, which the sheet shows as **0.275 kN**. Rule of thumb check: 28 kg is about a quarter of 100 kg, so about 0.25 kN. ✓

**Try it.**

1. A 50 kg bag of cement. What does it weigh, in kN?
**Result:** 0.491 kN
**Calc:** Weight of a cement bag
2. A car with a mass of 1,500 kg parks in the carport. What does it weigh, in kN?
**Result:** 14.7 kN
**Calc:** Weight of a car
**Project:** carport

<details><summary>Hint 1 for 1</summary>

Weight is mass times g. On the sheet: `W = 50 kg * 9.81 m/s2`.
</details>

<details><summary>Answer to 1</summary>

W = 50 kg × 9.81 m/s² = 490.5 N = **0.491 kN**. About half a kN, as the rule of thumb says.
</details>

<details><summary>Hint 1 for 2</summary>

Same as the cement bag. The rule of thumb says 1,500 kg is about 15 kN.
</details>

<details><summary>Answer to 2</summary>

W = 1,500 kg × 9.81 m/s² = 14,715 N = **14.7 kN**.
</details>

### Part 2 · Loads spread over an area: kN/m² (15 min)

**The idea.** A lot of weight sits spread out over a floor or a roof: people and furniture, a screed, roof sheets. That's an **area load**, in kilonewtons per square metre, **kN/m²**. You'll also see it as **kPa** (kilopascals): 1 kPa is exactly 1 kN/m².

- Area load × area = total load (kN).
- Total load ÷ area = area load (kN/m²).

The design codes give the area loads for each use of a building. That comes in Stage 2. Until then, each question gives you the numbers.

**Worked example.** A bedroom floor, 4.2 m by 3.6 m, is designed for people and furniture at 2.0 kN/m². What's the total?

```calc
q = 2.0 kN/m2
A = 4.2 m * 3.6 m
Q = q * A
```

A = 15.1 m², so Q = 2.0 kN/m² × 15.1 m² = **30.2 kN**. About the weight of two cars, spread over the whole room.

**Try it.** A full 1,000 litre water tank (1,000 kg of water; ignore the tank itself) stands on the roof slab on a base 1.2 m by 1.2 m. What area load does it put on the slab under its base?
**Result:** 6.81 kN/m²
**Calc:** Area load under a 1,000 L tank

<details><summary>Hint 1</summary>

First its weight in kN. Then divide by the area of the base.
</details>

<details><summary>Hint 2</summary>

W = 1,000 kg × 9.81 m/s². The base is 1.2 m × 1.2 m = 1.44 m².
</details>

<details><summary>Answer</summary>

```calc
W = 1000 kg * 9.81 m/s2
A = 1.2 m * 1.2 m
q = W / A
```

W = 9.81 kN, A = 1.44 m², q = **6.81 kN/m²**. That's more than three times a bedroom's 2.0 kN/m², which is why a tank needs its own check.
</details>

### Part 3 · Loads along a line: kN/m (15 min)

**The idea.** A beam holds up a **strip** of floor or roof. The load reaches the beam as so many kilonewtons on each metre of its length: a **line load**, in **kN/m**.

To turn an area load into a line load, multiply by the width of the strip the beam carries:

$$w = q \times b$$

Then line load × length = total load on the beam (kN).

**Worked example.** A beam carries a 3.0 m wide strip of that 2.0 kN/m² bedroom floor, over a 4.0 m span.

```calc
q = 2.0 kN/m2
b = 3.0 m
w = q * b
P = w * 4.0 m
```

w = **6.00 kN/m**, and the beam's total is P = **24.0 kN**.

**Try it.** The carport roof weighs 0.15 kN/m² (sheets and purlins), and is designed for 0.40 kN/m² more for maintenance: 0.55 kN/m² in all. The purlins are 1.35 m apart, so each carries a 1.35 m strip.

1. What line load does one purlin carry?
**Result:** 0.743 kN/m
**Calc:** Line load on a carport purlin
**Project:** carport
2. A purlin spans 3.0 m between trusses. What's its total load?
**Result:** 2.23 kN
**Calc:** Total load on a carport purlin
**Project:** carport

<details><summary>Hint 1 for 1</summary>

Line load is area load times the width of the strip: 0.55 kN/m² × 1.35 m.
</details>

<details><summary>Answer to 1</summary>

w = 0.55 kN/m² × 1.35 m = **0.743 kN/m** (0.7425).
</details>

<details><summary>Hint 1 for 2</summary>

Line load times length.
</details>

<details><summary>Answer to 2</summary>

P = 0.743 kN/m × 3.0 m = **2.23 kN**. In R05 you'll see this splits equally between the two trusses it sits on.
</details>

### Part 4 · From density to load (15 min)

**The idea.** Every material has a weight per cubic metre: its **unit weight**, in **kN/m³**. A few you'll use all the time:

| Material | Unit weight |
|---|---|
| Reinforced concrete | 25 kN/m³ |
| Cement screed | about 22 kN/m³ |
| Steel | about 78 kN/m³ |
| Water | 9.81 kN/m³ |
| Timber | about 5 kN/m³ |

A slab's weight per square metre is its unit weight times its thickness, in metres: kN/m³ × m = kN/m².

Watch two words. **Density** is mass per volume (kg/m³; concrete is about 2,400 kg/m³). **Unit weight** is weight per volume (kN/m³). Density × g = unit weight.

**Worked example.** The house's ground-floor slab is 150 mm of concrete. A beam carries a 3.0 m strip of it.

```calc
t = 150 mm
gamma_c = 25 kN/m3
g_s = gamma_c * t
w = g_s * 3.0 m
```

g_s = 25 kN/m³ × 150 mm = **3.75 kN/m²**, and w = **11.3 kN/m** (11.25). Check the units as you go: m³ divided by m leaves m², and m² times m leaves m.

**Try it.** The house's first floor is 175 mm of concrete (25 kN/m³), with 50 mm of screed (22 kN/m³) and tiles at 0.50 kN/m². Beam B1 holds up a 3.2 m strip of it.

1. What does the floor weigh per square metre, all three layers together?
**Result:** 5.98 kN/m²
**Calc:** First-floor weight per square metre
**Project:** house
2. What load does B1 carry, in kN/m?
**Result:** 19.1 kN/m
**Calc:** Load on beam B1
**Project:** house

<details><summary>Hint 1 for 1</summary>

One line per layer: slab, screed, tiles. Then add them.
</details>

<details><summary>Hint 2 for 1</summary>

Slab: 25 kN/m³ × 175 mm. Screed: 22 kN/m³ × 50 mm. Tiles are already in kN/m².
</details>

<details><summary>Answer to 1</summary>

```calc
g_s = 25 kN/m3 * 175 mm
g_scr = 22 kN/m3 * 50 mm
g_t = 0.50 kN/m2
g_k = g_s + g_scr + g_t
```

4.38 + 1.10 + 0.50 = **5.98 kN/m²** (5.975).
</details>

<details><summary>Hint 1 for 2</summary>

Line load is area load times the strip's width.
</details>

<details><summary>Answer to 2</summary>

w = 5.98 kN/m² × 3.2 m = **19.1 kN/m** (19.12). This is the first number on the house's project board.
</details>

### Part 5 · Units in a calculation (15 min)

**The idea.** Most unit mistakes are one of three:

1. **Millimetres used as metres.** 150 instead of 0.150 makes a slab 1,000 times too heavy.
2. **Kilograms used as kilonewtons.** 1,000 kg is about 10 kN, not 1,000 kN.
3. **A missing unit.** A bare number times a load gives the wrong kind of answer.

The calc sheet catches most of them, if you **read the unit of every result**. A slab load must come out in kN/m², a beam load in kN/m, a total in kN. When the unit is wrong, the working is wrong, whatever the number looks like.

**Worked example.** A column is 300 mm by 300 mm and 3.0 m tall, in concrete at 25 kN/m³. What does it weigh?

```calc
A = 300 mm * 300 mm
V = A * 3.0 m
W = V * 25 kN/m3
```

A = 9.00×10⁴ mm², V = **0.270 m³**, W = **6.75 kN**. Each result's unit is right: an area, a volume, a force.

**Try it.** A 200 mm thick block wall, 2.8 m high, runs along the top of beam B1. The blocks weigh 15 kN/m³ including the mortar. What line load does the wall put on B1?
**Result:** 8.40 kN/m
**Calc:** Wall load on beam B1
**Project:** house

<details><summary>Hint 1</summary>

A wall on a beam is a line load: the weight of one metre's length of wall. That's unit weight × thickness × height.
</details>

<details><summary>Hint 2</summary>

`w = 15 kN/m3 * 200 mm * 2.8 m`. Check the unit comes out as kN/m.
</details>

<details><summary>Answer</summary>

w = 15 kN/m³ × 0.200 m × 2.8 m = **8.40 kN/m**. With the floor's 19.1 kN/m, B1 now carries about 27.5 kN/m. R06 puts the two together properly.
</details>

### Break it (30 min)

Make each mistake **on purpose** in the calc sheet under it. For each, write three lines in the box: what the sheet showed, why, and the fix. Then fix it and open the check.

1. A slab's thickness without its unit.
```calc
g = 25 kN/m3 * 150
```

<details><summary>Check 1</summary>

The sheet shows 3750 kN/m³. That's still a unit weight, not a load on an area, and it's huge. 150 has no unit, so the m³ never cancels. Fix: `g = 25 kN/m3 * 150 mm`, which gives 3.75 kN/m². **Read the unit of the result.**
</details>

2. Adding a mass to a weight.
```calc
W = 28 kg
W2 = W + 0.5 kN
```

<details><summary>Check 2</summary>

"You can't add kg and kN." 28 kg is a mass; 0.5 kN is a force. Turn the mass into a weight first: `W = 28 kg * 9.81 m/s2`. Then W + 0.5 kN = 0.775 kN.
</details>

3. A line load without the strip's width unit.
```calc
w = 2.0 kN/m2 * 3.0
```

<details><summary>Check 3</summary>

The sheet shows 6.00 kN/m² and says 3.0 has no unit. The answer is still an area load, not a line load. Fix: `3.0 m`, which gives 6.00 kN/m.
</details>

4. A slab 0.15 mm thick.
```calc
g = 25 kN/m3 * 0.15 mm
```

<details><summary>Check 4</summary>

No error, which makes this the sneaky kind: 0.00375 kN/m². The unit is right but the size is absurd, a thousand times too small. The thickness should be 0.15 m (or 150 mm). Only an estimate catches this: you expected about 4 kN/m².
</details>

5. Forgetting a column's height has a unit.
```calc
A = 300 mm * 300 mm
V = A * 3.0
```

<details><summary>Check 5</summary>

V comes out as 2.70×10⁵ mm²: an area, not a volume, and the sheet says 3.0 has no unit. Fix: `V = A * 3.0 m`, which gives 0.270 m³.
</details>

6. Multiplying a weight by g again.
```calc
W = 6.75 kN
W2 = W * 9.81 m/s2
```

<details><summary>Check 6</summary>

The result's unit is a strange mix of m, kg and s, not kN. A weight is already a force. Multiply by g only to turn **kilograms** into newtons, never kN.
</details>

7. A layer with no unit at all.
```calc
g = 25 kN/m3 * 0.175 m + 1.10
```

<details><summary>Check 7</summary>

"You can't add kN/m² and a plain number." The screed's 1.10 needs its unit: `+ 1.10 kN/m2`. Then g = 5.48 kN/m².
</details>

8. Capitals in a name.
```calc
g_k = 5.98 kN/m2
b = 3.2 m
w = g_k * B
```

<details><summary>Check 8</summary>

"I don't know B yet." Names are case-sensitive: `b` and `B` are different. Fix: `w = g_k * b`.
</details>

9. Density used as unit weight.
```calc
rho = 2400 kg/m3
g = rho * 150 mm
```

<details><summary>Check 9</summary>

g comes out as 360 kg/m²: a mass per area, not a load. Density is in kg/m³. Multiply by g first: `g = rho * 9.81 m/s2 * 150 mm` gives 3.53 kN/m². (25 kN/m³ is the usual round figure for reinforced concrete, which includes the steel.)
</details>

10. No sheet for this one. A colleague says a 150 mm concrete slab weighs 37.5 kN/m². Without calculating, is that believable?

<details><summary>Check 10</summary>

No. Rule of thumb: 25 kN/m³ × about 0.15 m is about 4 kN/m². 37.5 is ten times that, so a thickness of 1.5 m was used instead of 0.15 m. A quick estimate is the cheapest check there is.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**The units**

| | |
|---|---|
| kg → kN | × 9.81 m/s², then ÷ 1,000. Rule of thumb: 100 kg ≈ 1 kN |
| kN | a force: a point load, a total, a weight |
| kN/m² (= kPa) | a load spread over an area: floors, roofs, slabs |
| kN/m | a load along a line: what a beam carries |
| kN/m³ | unit weight: concrete 25, screed 22, steel 78, water 9.81 |

**Turning one into another**

| | |
|---|---|
| unit weight × thickness | kN/m³ × m = kN/m² |
| area load × strip width | kN/m² × m = kN/m |
| line load × length | kN/m × m = kN |
| total ÷ area | kN ÷ m² = kN/m² |

**Three habits**

1. Estimate first. A result ten times off your estimate is usually a unit slip.
2. Write the unit on every number. The calc sheet carries it for you.
3. Read the unit of every result. If it's the wrong kind of thing, the working is wrong.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. Estimate first, then use the calc sheet.

1. A house's roof slab is 200 mm of concrete (25 kN/m³) with 40 mm of screed (22 kN/m³). What does it weigh per square metre?
2. A beam carries a 2.8 m strip of it. What's the line load?
3. The beam spans 4.5 m. What's its total load?

<details><summary>What the sheet should show</summary>

g = 25 kN/m³ × 200 mm + 22 kN/m³ × 40 mm = 5.00 + 0.88 = **5.88 kN/m²**.
w = 5.88 kN/m² × 2.8 m = **16.5 kN/m** (16.46).
P = 16.46 kN/m × 4.5 m = **74.1 kN**.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. It comes back in three days with new numbers.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How do I turn a concrete slab's thickness into the load on the beam under it, and how do I catch a unit mistake?"* Then note in the pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** A 25 kg bag of tile adhesive and a 2,000 kg pickup. What does each weigh in kN?
- **Part 2.** A 2,000 litre tank (2,000 kg) on a 1.5 m by 1.5 m base. What area load is under it?
- **Part 3.** A floor beam carries a 2.6 m strip of a floor loaded at 2.5 kN/m², over a 3.8 m span. Find the line load and the total.
- **Part 4.** A 125 mm slab with 30 mm of screed and 0.4 kN/m² of tiles, on a beam carrying a 2.5 m strip. Find kN/m² and kN/m.
- **Part 5.** A 230 mm thick masonry wall, 3.0 m high, at 18 kN/m³. What line load does it put on the beam below?

### Self-check quiz S1.Q01

1. What's the difference between mass and weight? Give the unit of each.
2. Roughly what does 100 kg weigh, in kN?
3. Turn 75 kg into kN, to two decimal places.
4. What does kN/m² measure? What's another name for it?
5. A floor carries 1.5 kN/m². What's the total on a 4 m by 5 m room?
6. A beam carries a 2.5 m strip of a 4.0 kN/m² floor. What line load is that?
7. What's the unit weight of reinforced concrete used in this lesson?
8. What does a 100 mm concrete slab weigh per square metre?
9. Which is bigger, and by how much: a 200 mm slab's weight, or a 2.0 kN/m² floor load?
10. The calc sheet shows a slab load as 3750 kN/m³. What went wrong?
11. Density 2,400 kg/m³ or unit weight 25 kN/m³: which one do you multiply by a thickness to get a load?
12. A colleague's beam load is 190 kN/m for a house floor where you'd expect about 20. What's the first thing you check?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; S1.Q01 ≥ 80%.

**Then, outside:** *Engineering Statics* ch. 1 (Introduction to Statics: Newton's laws, units, forces), on Sun 20 Dec, with the week's field-log spot.

---

## [S1.R02] Forces as arrows: components, resultants and balance at a point

**Time:** about 5 h over three sittings. **AI:** explains only.
**You need:** HAMWE. A ruler and a protractor help for sketches.
**Practice:** the calc sheet in HAMWE, then pencil and paper.

**Learning outcomes.** By the end, without help, you can:

1. **Describe** a force by its size, its direction and where it acts.
2. **Use** sin, cos and tan to find the sides and angles of a right-angled triangle.
3. **Split** a force into its horizontal and vertical parts, with the right signs.
4. **Add** forces to find their resultant: its size and direction.
5. **Find** the forces in two cables holding a load still.

### Why this lesson (5 min)

R01's loads all pointed straight down. Real forces don't. Wind pushes sideways on the carport, a sloping roof member pushes at an angle, and a cable or a guy wire pulls along its own line.

So you need two skills you'll use in every rung from here: **splitting** an angled force into a horizontal part and a vertical part, and **adding** forces that point different ways. They rest on a little trigonometry, which this lesson teaches from scratch. By R07 you'll use exactly this to find the forces in the carport's truss.

### Part 1 · A force is an arrow (10 min)

**The idea.** A force has three things:

- a **size** (its magnitude), in kN;
- a **direction**, given as an angle;
- a **point** where it acts.

Draw it as an arrow: its length shows the size, its head shows the direction.

This track uses x to the right and y up. A force pointing right or up is positive; left or down is negative. A weight of 3.0 kN is written Fy = −3.0 kN, because it points down.

**Worked example.** A washing line is tied to a post and sags in the middle. Which way does the line pull on the post?

Along the line, towards the sag: partly sideways (towards the other post) and partly down. A cable can only **pull**, and only along its own length. That one fact drives the whole of part 5.

**Try it.** Wind blows on the side of the carport roof, and the roof sheets pull on their fixings. In your own words: which way does the wind's force on the roof point, and which way does a cable pull on whatever it's tied to?

<details><summary>Answer</summary>

Wind pushes on a surface, roughly at right angles to it: on the side of a carport roof, sideways and often up (wind can lift a light roof). A cable always pulls along its own line, away from the thing it's tied to and towards its other end.
</details>

### Part 2 · Right triangles: sin, cos and tan (20 min)

**The idea.** In a triangle with one right angle (90°), the side opposite the right angle is the **hypotenuse**, the longest side. Pick one of the other angles and call it θ (theta). Then:

- the side **opposite** θ, across from it;
- the side **adjacent** to θ, next to it (not the hypotenuse).

Three ratios link them, the same for any triangle with that angle:

| | | Remember |
|---|---|---|
| sin θ | opposite ÷ hypotenuse | **SOH** |
| cos θ | adjacent ÷ hypotenuse | **CAH** |
| tan θ | opposite ÷ adjacent | **TOA** |

And **Pythagoras**: hypotenuse² = opposite² + adjacent².

On the calc sheet, `sin(30)` is sin of 30°: angles are always in degrees. To find an angle from a ratio, use `atan( )`, `asin( )` or `acos( )`.

**Worked example.** A rafter 3.0 m long slopes up at 15°. How high does it rise, and how far does it run sideways?

```calc
L = 3.0 m
rise = L * sin(15)
run = L * cos(15)
check sqrt(rise^2 + run^2) <= L
```

rise = **0.776 m**, run = **2.90 m**. The check line confirms Pythagoras: the two sides give back the 3.0 m (it's equal, so "less than or equal" holds).

**Try it.** The carport roof slopes at 10° across its 5.4 m span.

1. How much higher is the high side than the low side?
**Result:** 0.952 m
**Calc:** Carport roof rise
**Project:** carport
2. How long is the sloping roof sheet, end to end?
**Result:** 5.48 m
**Calc:** Carport roof sheet length
**Project:** carport

<details><summary>Hint 1 for 1</summary>

The span is the side adjacent to the 10° angle. The rise is opposite it. Which ratio links opposite and adjacent?
</details>

<details><summary>Answer to 1</summary>

tan 10° = rise ÷ span, so rise = 5.4 m × tan(10) = **0.952 m**.
</details>

<details><summary>Hint 1 for 2</summary>

The sheet is the hypotenuse. cos 10° = adjacent ÷ hypotenuse.
</details>

<details><summary>Answer to 2</summary>

sheet = 5.4 m ÷ cos(10) = **5.48 m**. Check with Pythagoras: √(5.4² + 0.952²) = 5.48 m. ✓
</details>

### Part 3 · Components: splitting a force (20 min)

**The idea.** Any force at an angle can be replaced by two forces at right angles: a horizontal part Fx and a vertical part Fy. These are its **components**. With θ measured from the horizontal:

$$F_x = F \cos\theta \qquad F_y = F \sin\theta$$

Then give each part its sign by looking at the sketch: right and up are positive, left and down negative. Don't trust a formula for the signs; trust the arrow.

**Worked example.** A cable pulls a post with 10 kN, at 30° above the horizontal, towards the right.

```calc
F = 10 kN
F_x = F * cos(30)
F_y = F * sin(30)
```

Fx = **8.66 kN** (right, so positive), Fy = **5.00 kN** (up, positive). Most of the pull is sideways.

**Try it.** A guy wire holds a mast steady. It pulls on the mast with 12 kN, at 60° below the horizontal, towards the left.

1. What's its horizontal component, with its sign?
**Result:** -6.00 kN
**Calc:** Guy wire, horizontal part
2. What's its vertical component, with its sign?
**Result:** -10.4 kN
**Calc:** Guy wire, vertical part

<details><summary>Hint 1 for 1</summary>

Size first: F cos 60°. Then the sign: does the arrow point left or right?
</details>

<details><summary>Answer to 1</summary>

12 kN × cos(60) = 6.00 kN, pointing left: Fx = **−6.00 kN**. On the sheet: `F_x = -12 kN * cos(60)`.
</details>

<details><summary>Hint 1 for 2</summary>

F sin 60°, and the wire pulls down.
</details>

<details><summary>Answer to 2</summary>

12 kN × sin(60) = 10.4 kN, pointing down: Fy = **−10.4 kN**. A steep wire pulls mostly down.
</details>

### Part 4 · Adding forces: the resultant (20 min)

**The idea.** Several forces on one point can be replaced by one force that does the same job: their **resultant**, R.

1. Split every force into Fx and Fy, with signs.
2. Add all the x parts: Rx = ΣFx. Add all the y parts: Ry = ΣFy. (Σ, "sigma", means "the sum of".)
3. Size: R = √(Rx² + Ry²).
4. Direction: θ = atan(|Ry| ÷ |Rx|) from the horizontal. Then say which way, from the signs.

You never add sizes directly: 4 kN sideways and 3 kN down is 5 kN, not 7.

**Worked example.** A small PV table on one steel post. Wind pushes it sideways with 4.2 kN; its weight is 3.0 kN, down.

```calc
R_x = 4.2 kN
R_y = -3.0 kN
R = sqrt(R_x^2 + R_y^2)
theta = atan(3.0 / 4.2)
```

R = **5.16 kN**, at **35.5°** below the horizontal, leaning downwind. That's the push the post's foundation must take, in R03 and R05.

**Try it.** A bigger table: wind 5.0 kN sideways, weight 3.6 kN down.

1. What's the size of the resultant?
**Result:** 6.16 kN
**Calc:** Resultant on the bigger PV post
2. At what angle below the horizontal does it act?
**Result:** 35.8°
**Calc:** Direction of the resultant on the bigger PV post

<details><summary>Hint 1 for 1</summary>

Rx = 5.0 kN, Ry = −3.6 kN. Then R = √(Rx² + Ry²).
</details>

<details><summary>Answer to 1</summary>

R = √(5.0² + 3.6²) = √37.96 = **6.16 kN**.
</details>

<details><summary>Hint 1 for 2</summary>

tan θ = 3.6 ÷ 5.0. Use `atan( )`.
</details>

<details><summary>Answer to 2</summary>

θ = atan(3.6 / 5.0) = **35.8°** below the horizontal, downwind.
</details>

### Part 5 · When forces balance at a point (20 min)

**The idea.** A point that isn't moving has forces on it that cancel out: their resultant is zero. That's **equilibrium**. For a point, it means two equations:

$$\Sigma F_x = 0 \qquad \Sigma F_y = 0$$

This is how you find unknown forces. Draw the point, draw every force on it as an arrow (the unknowns too), split them into parts, and set each sum to zero.

**Worked example.** A 2.0 kN signboard hangs from a ring held by two cables, each at 30° above the horizontal, one to each side. What's the tension T in each cable?

By symmetry both tensions are equal. Their horizontal parts cancel each other. Vertically: two upward parts, T sin 30° each, hold up the 2.0 kN.

$$2\,T \sin 30° = 2.0 \text{ kN} \quad\Rightarrow\quad T = \frac{2.0}{2 \times 0.5} = 2.0 \text{ kN}$$

Each cable carries **2.0 kN**, as much as the whole sign. Flat cables carry far more than the load they hold up.

**Try it.**

1. A 1.5 kN light fitting hangs from two wires, each at 20° below the horizontal from its fixing, one to each side (the same shape as the sign). What's the tension in each wire?
**Result:** 2.19 kN
**Calc:** Tension in a light fitting's wires
2. In your own words: what happens to the tension as the wires get flatter, towards 0°? What does that tell you about a washing line pulled tight?

<details><summary>Hint 1 for 1</summary>

Two wires, each with an upward part T sin 20°, together hold up 1.5 kN.
</details>

<details><summary>Hint 2 for 1</summary>

2 × T × sin(20) = 1.5 kN. On the sheet: `T = 1.5 kN / (2 * sin(20))`.
</details>

<details><summary>Answer to 1</summary>

T = 1.5 kN ÷ (2 × sin 20°) = 1.5 ÷ 0.684 = **2.19 kN**. More than the fitting weighs.
</details>

<details><summary>Answer to 2</summary>

As the angle gets smaller, sin θ gets smaller, so T = W ÷ (2 sin θ) gets bigger, without limit. A line pulled perfectly straight would need an infinite pull to hold any weight at all. That's why washing lines always sag, and why a slack cable or a shallow truss member can carry a surprisingly large force.
</details>

### Break it (30 min)

Cause each fault on purpose in the calc sheet under it. Write what the sheet showed, why, and the fix. Then fix it and open the check.

1. An angle typed as if the calculator were in radians.
```calc
F_y = 10 kN * sin(0.52)
```

<details><summary>Check 1</summary>

F_y = 0.0908 kN, far too small. 0.52 is 30° in radians, but the calc sheet works in degrees, so this is the sine of half a degree. Fix: `sin(30)`. (A pocket calculator in the wrong mode gives the same kind of nonsense.)
</details>

2. sin and cos swapped.
```calc
F_x = 10 kN * sin(30)
```

<details><summary>Check 2</summary>

F_x = 5.00 kN, but a force at 30° above the horizontal is mostly horizontal: Fx should be the bigger part, 8.66 kN. With θ from the horizontal, Fx uses cos and Fy uses sin. Sketch the triangle when in doubt.
</details>

3. Sizes added straight.
```calc
R = 4.2 kN + 3.0 kN
```

<details><summary>Check 3</summary>

R = 7.20 kN, but the two forces are at right angles. Their resultant is √(4.2² + 3.0²) = 5.16 kN. Only parts in the same direction add straight.
</details>

4. A square forgotten.
```calc
R_x = 4.2 kN
R_y = -3.0 kN
R = sqrt(R_x^2 + R_y)
```

<details><summary>Check 4</summary>

"You can't add kN² and kN." The units caught a missing square: R_y needs `^2` too. Fix: `sqrt(R_x^2 + R_y^2)`.
</details>

5. The wrong sign.
```calc
F_y = 12 kN * sin(60)
```

<details><summary>Check 5</summary>

F_y = +10.4 kN, but the guy wire pulls **down**. The formula gives the size; the sketch gives the sign. Fix: `F_y = -12 kN * sin(60)`.
</details>

6. The angle measured from the other side.
```calc
T = 1.5 kN / (2 * sin(70))
```

<details><summary>Check 6</summary>

T = 0.798 kN, not 2.19 kN. The wires are 20° below the horizontal, which is 70° from the vertical. Using 70° in sin treats them as nearly vertical. Always check which line the angle is measured from.
</details>

7. A force with no horizontal part.
```calc
F_x = 3.0 kN * cos(90)
F_y = 3.0 kN * sin(90)
```

<details><summary>Check 7</summary>

F_x = 0 (to rounding), F_y = 3.00 kN. Not an error: a vertical force (90° from the horizontal) has no horizontal part. Worth knowing so it doesn't look wrong when you see it.
</details>

8. The direction from atan, without the sketch.
```calc
theta = atan(-3.0 / -4.2)
```

<details><summary>Check 8</summary>

θ = 35.5°, which says nothing about which way the force points. −3.0 ÷ −4.2 is the same as 3.0 ÷ 4.2, so the signs cancelled. Use the sizes in atan, then read the direction off the signs: Rx negative and Ry negative means down and to the left.
</details>

9. One cable counted, not two.
```calc
T = 2.0 kN / sin(30)
```

<details><summary>Check 9</summary>

T = 4.00 kN, double the right answer. Two cables share the load, each giving T sin 30° upward: 2 T sin 30° = 2.0 kN. Draw every force on the point before writing the sum.
</details>

10. No sheet for this one. A designer says a cable at 2° below the horizontal holds a 1 kN light with "about 1 kN" of pull. Believable?

<details><summary>Check 10</summary>

No. At 2°, T = 1 ÷ (2 × sin 2°) = about 14 kN. Nearly flat cables carry many times the load. An estimate from part 5's idea catches it without a calculator: the flatter, the bigger.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Triangles**

| | |
|---|---|
| sin θ = opposite ÷ hypotenuse | SOH |
| cos θ = adjacent ÷ hypotenuse | CAH |
| tan θ = opposite ÷ adjacent | TOA |
| hypotenuse² = opposite² + adjacent² | Pythagoras |
| angles from a ratio | `atan( )`, `asin( )`, `acos( )`; the sheet uses degrees |

**Forces**

| | |
|---|---|
| Fx = F cos θ, Fy = F sin θ | θ from the horizontal; signs from the sketch |
| R = √(Rx² + Ry²) | Rx = ΣFx, Ry = ΣFy; never add sizes straight |
| ΣFx = 0, ΣFy = 0 | a point that isn't moving |
| cables | only pull, along their line; the flatter, the bigger the pull |

**Three habits**

1. Sketch the arrows before writing anything.
2. Write which line each angle is measured from.
3. Give every component its sign from the sketch.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself.

1. Split an 8.0 kN force at 40° above the horizontal, pointing right, into its parts.
2. A 3.0 kN sign hangs from two cables, each at 25° below the horizontal from its fixing, one to each side. Find the tension in each.

<details><summary>What the sheet should show</summary>

1. Fx = 8.0 × cos 40° = **6.13 kN**, Fy = 8.0 × sin 40° = **5.14 kN**.
2. T = 3.0 ÷ (2 × sin 25°) = **3.55 kN**.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How do I find the pull in two cables holding up a sign, and why do flatter cables pull harder?"* Then note in the pilot log where you stalled.

### Comeback variants

- **Part 1.** Which way does each force point: a column pushing up on a beam, a tie rod holding a canopy, wind on a wall?
- **Part 2.** A ramp rises 0.9 m over 6.0 m of run. Find its angle and its sloping length.
- **Part 3.** A strut pushes on a joint with 15 kN, at 45° below the horizontal, towards the right. Find Fx and Fy with their signs.
- **Part 4.** Wind 3.2 kN sideways and weight 2.4 kN down on a post. Find R and its angle.
- **Part 5.** A 2.5 kN load hangs from two cables at 35° below the horizontal. Find the tension in each.

### Self-check quiz S1.Q02

1. Name the three things that describe a force.
2. In a right-angled triangle, which side is the hypotenuse?
3. What is sin θ, in words? What is tan θ?
4. What's sin 30°? What's cos 60°?
5. A 4.0 m ladder leans at 60° to the ground. How high up the wall does it reach?
6. Split a 20 kN force at 30° above the horizontal into Fx and Fy.
7. A force of 5 kN points straight down. What are its Fx and Fy?
8. Two forces: 6 kN to the right and 8 kN up. What's their resultant?
9. Why can't you add 6 kN and 8 kN straight to get the resultant in question 8?
10. Write the two equations for a point in equilibrium.
11. A 1.0 kN weight hangs from two cables at 30° below the horizontal. What's the tension in each?
12. The calc sheet gives Fx = 0.09 kN for a 10 kN force at 30°. What's the most likely mistake?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; S1.Q02 ≥ 80%.

**Then, outside:** *Engineering Statics* ch. 2 (the flat parts: 2.1–2.3 and 2.6) on Sun 20 Dec, and ch. 3 (3.1–3.4) on Sun 27 Dec.

---

## [S1.R03] Moments: the turning effect

**Time:** about 4 h over two sittings. **AI:** explains only.
**You need:** HAMWE and a pencil.
**Practice:** the calc sheet in HAMWE, then pencil and paper.

**Learning outcomes.** By the end, without help, you can:

1. **Say** what a moment is, and work one out as force × perpendicular distance, in kNm.
2. **Find** the lever arm of a force at an angle.
3. **Add** moments with their signs, clockwise and anticlockwise.
4. **Use** a couple, and find where a set of loads acts.

### Why this lesson (5 min)

A force doesn't only push. Applied away from a point, it also **turns**. A balcony's weight tries to rotate it off the wall; wind on a PV table tries to tip its post over; a load on a beam tries to bend it.

That turning effect is a **moment**. From R05 on, every beam, truss and footing is solved with moments, and in R09 bending moment becomes the number that sizes a beam. This lesson builds the habit of finding the lever arm and keeping the signs straight.

### Part 1 · What a moment is (15 min)

**The idea.** The moment of a force about a point is the force times its **lever arm**: the perpendicular distance from the point to the force's line.

$$M = F \times d$$

Its unit is kN × m = **kNm**. A moment has a direction too: it turns **clockwise** or **anticlockwise**. This track counts anticlockwise as positive.

You know this from a spanner: the same push does more turning on a long spanner than a short one.

**Worked example.** A 10 kN load hangs 2.0 m from a wall, at the end of a cantilever beam. What moment does it make at the wall?

```calc
F = 10 kN
d = 2.0 m
M = F * d
```

M = **20.0 kNm**, clockwise (the load pulls the tip down, turning the beam clockwise about the wall, seen with the wall on the left).

**Try it.** A person weighing 1.2 kN stands at the tip of a balcony that sticks out 1.5 m from the wall. What moment does the person make at the wall?
**Result:** 1.80 kNm
**Calc:** Moment of a person on a balcony
**Project:** house

<details><summary>Hint 1</summary>

Force times lever arm. The lever arm is the 1.5 m from the wall to the person.
</details>

<details><summary>Answer</summary>

M = 1.2 kN × 1.5 m = **1.80 kNm**, clockwise. Small, but it adds to the balcony's own weight, which R06 spreads along its length.
</details>

### Part 2 · The lever arm is perpendicular (15 min)

**The idea.** Only the **perpendicular** distance counts: measured at right angles to the force's line. A force whose line passes through the point makes no moment about it, however far away it acts.

For a force at an angle, the easiest way is to split it (R02) and take each part's moment separately. A part that points straight at the point, or straight away, makes no moment.

**Worked example.** A cable pulls the top of a 3.0 m post with 5.0 kN, at 30° above the horizontal. What's its moment about the post's base?

The vertical part, 5.0 sin 30° = 2.5 kN, runs straight along the post through the base: no moment. Only the horizontal part, 5.0 cos 30° = 4.33 kN, has a lever arm: the full 3.0 m height.

```calc
F_x = 5.0 kN * cos(30)
M = F_x * 3.0 m
```

M = **13.0 kNm**.

**Try it.** A guy wire pulls on a mast with 8.0 kN, at 60° below the horizontal. It's fixed 4.0 m up the mast. What moment does it make about the mast's base?
**Result:** 16.0 kNm
**Calc:** Guy wire's moment about the mast base

<details><summary>Hint 1</summary>

Split the pull. Which part runs along the mast, through the base?
</details>

<details><summary>Hint 2</summary>

The horizontal part, 8.0 kN × cos(60), has a lever arm of 4.0 m.
</details>

<details><summary>Answer</summary>

Fx = 8.0 × cos 60° = 4.00 kN, lever arm 4.0 m: M = **16.0 kNm**. The vertical part pushes straight down the mast and makes no moment about its base.
</details>

### Part 3 · Adding moments (15 min)

**The idea.** Moments about the same point add up, with their signs. Work each one out, decide whether it turns clockwise or anticlockwise, and sum them. Anticlockwise positive, clockwise negative, or just keep the two groups separate and subtract.

**Worked example.** The PV table from R02: wind 4.2 kN pushing sideways, 2.5 m above the post's base. Its weight, 3.0 kN, acts 0.15 m downwind of the post. Both turn the post the same way, downwind.

```calc
M_w = 4.2 kN * 2.5 m
M_g = 3.0 kN * 0.15 m
M = M_w + M_g
```

M_w = 10.5 kNm and M_g = 0.450 kNm, so M = 10.95 kNm, which the sheet shows to three figures as **11.0 kNm**. The foundation must resist it.

**Try it.** The bigger table: wind 5.0 kN at 3.0 m above the base, and its weight, 3.6 kN, acting 0.20 m downwind of the post. What's the total moment at the base?
**Result:** 15.7 kNm
**Calc:** Base moment on the bigger PV post

<details><summary>Hint 1</summary>

Two moments, both turning downwind. Work each out, then add.
</details>

<details><summary>Answer</summary>

5.0 × 3.0 = 15.0 kNm, plus 3.6 × 0.20 = 0.72 kNm: **15.7 kNm** (15.72). If the weight sat **upwind** of the post, it would turn the other way and you'd subtract: 14.3 kNm.
</details>

### Part 4 · Couples (10 min)

**The idea.** Two equal forces, pointing opposite ways along parallel lines, make a **couple**. They don't push the body anywhere (they cancel), but they turn it. A couple's moment is one force times the distance between them:

$$M = F \times d$$

and it's the same about **any** point. You turn a wheel spanner with a couple.

**Worked example.** You turn a wheel spanner with 0.15 kN up on one end and 0.15 kN down on the other, hands 0.40 m apart.

M = 0.15 kN × 0.40 m = **0.0600 kNm** (60 Nm).

**Try it.** A column base is held down by two bolt groups 0.30 m apart. Under wind, one side pulls up with 12 kN and the other pushes down with 12 kN. What moment do they resist together?
**Result:** 3.60 kNm
**Calc:** Couple at a column base

<details><summary>Hint 1</summary>

Equal and opposite, on parallel lines: a couple. One force times the gap between them.
</details>

<details><summary>Answer</summary>

M = 12 kN × 0.30 m = **3.60 kNm**. Spreading the bolts wider resists a bigger moment with the same bolt force.
</details>

### Part 5 · Where a set of loads acts (20 min)

**The idea.** Several downward loads can be replaced by one total load, acting at one point, the **centre** of the loads. The total is easy: add them. Its position x̄ ("x-bar") makes the same moment as all of them together about any point, so:

$$\bar{x} = \frac{\Sigma (F \times x)}{\Sigma F}$$

Measure every x from the same point, such as the left end.

**Worked example.** A beam carries 10 kN at 1.0 m and 20 kN at 4.0 m from its left end.

```calc
P = 10 kN + 20 kN
x_bar = (10 kN * 1.0 m + 20 kN * 4.0 m) / P
```

P = **30.0 kN**, acting at x̄ = **3.00 m**, closer to the bigger load. This is how R05 finds a beam's reactions in one step.

**Try it.** A 4.0 m strip of the house's roof slab carries two tanks: 6.0 kN at 1.0 m and 9.0 kN at 3.0 m from the left end.

1. What's the total load?
**Result:** 15.0 kN
**Calc:** Total of the two tank loads
**Project:** house
2. Where does it act, measured from the left end?
**Result:** 2.20 m
**Calc:** Where the two tank loads act
**Project:** house

<details><summary>Hint 1 for 1</summary>

Add the two loads.
</details>

<details><summary>Answer to 1</summary>

P = 6.0 + 9.0 = **15.0 kN**.
</details>

<details><summary>Hint 1 for 2</summary>

Σ(F × x) ÷ ΣF: (6.0 × 1.0 + 9.0 × 3.0) ÷ 15.0.
</details>

<details><summary>Answer to 2</summary>

x̄ = (6.0 + 27.0) kNm ÷ 15.0 kN = **2.20 m**, nearer the heavier tank.
</details>

### Break it (30 min)

Cause each fault on purpose in the calc sheet under it. Write what the sheet showed, why, and the fix. Then fix it and open the check.

1. The slanted distance used as the lever arm.
```calc
M = 8.0 kN * 4.62 m
```

<details><summary>Check 1</summary>

M = 37.0 kNm, more than double the right 16.0 kNm. 4.62 m is the length along the guy wire, not a perpendicular distance. Split the force, or measure at right angles to its line.
</details>

2. A distance with no unit.
```calc
M = 10 kN * 2000
```

<details><summary>Check 2</summary>

M comes out as 20000 kN: a force, not a moment. 2000 has no unit, so the sheet can't make kNm. Fix: `2000 mm` (or `2.0 m`); the sheet converts and gives 20.0 kNm. **Read the unit of the result.**
</details>

3. Divided instead of multiplied.
```calc
M = 10 kN / 2.0 m
```

<details><summary>Check 3</summary>

5.00 kN/m: that's a line load's unit, not a moment's. Moments are force **times** distance: kNm.
</details>

4. Opposite moments added as if the same way.
```calc
M_w = 5.0 kN * 3.0 m
M_g = 3.6 kN * 0.20 m
M = M_w + M_g
```

Here the weight sits **upwind** of the post.

<details><summary>Check 4</summary>

The sheet shows 15.7 kNm, but with the weight upwind it turns the other way. Subtract: M = 15.0 − 0.72 = 14.3 kNm. The sheet does the arithmetic; the directions are yours.
</details>

5. A force through the point.
```calc
M = 2.5 kN * 0 m
```

<details><summary>Check 5</summary>

M = 0. Not an error: the vertical part of the cable runs through the post's base, so its lever arm is zero. A force through a point makes no moment about it.
</details>

6. The centre found by dividing by the number of loads.
```calc
x_bar = (6.0 kN * 1.0 m + 9.0 kN * 3.0 m) / 2
```

<details><summary>Check 6</summary>

x̄ comes out as 16.5 kNm, a moment, not a distance. Dividing by the **count** of loads (2) leaves kN in the answer. Divide by the **total load**, 15.0 kN, to get 2.20 m.
</details>

7. A mass used in a moment.
```calc
M = 28 kg * 2.0 m
```

<details><summary>Check 7</summary>

The unit is a mix of m and kg, not kNm. A moment needs a force. Turn kilograms into kN first: `28 kg * 9.81 m/s2 * 2.0 m` gives 0.549 kNm.
</details>

8. The couple taken about a different point. Work out the bolt couple about a point 1.0 m to the left of the first bolt.
```calc
M = 12 kN * 1.30 m - 12 kN * 1.0 m
```

<details><summary>Check 8</summary>

M = 3.60 kNm, the same as before. Not a mistake: a couple's moment is the same about every point. Good to see once, so you trust it.
</details>

9. The lever arm measured to the wrong end.
```calc
M = 1.2 kN * 0.30 m
```

The person stands 0.30 m in from the tip of the 1.5 m balcony.

<details><summary>Check 9</summary>

M = 0.360 kNm, but the lever arm is from the **wall** to the person: 1.5 − 0.30 = 1.2 m, so M = 1.44 kNm. Always measure from the point you take moments about.
</details>

10. No sheet for this one. Someone says a 1 kN load at the end of a 3 m cantilever makes 300 kNm at the wall. Believable?

<details><summary>Check 10</summary>

No. 1 kN × 3 m = 3 kNm. 300 is a hundred times too big, so 3 m was taken as 300 (centimetres). An estimate catches it: a person's weight on a short balcony is a few kNm, not hundreds.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

| | |
|---|---|
| M = F × d | force × perpendicular distance; kNm |
| lever arm | at right angles to the force's line; zero if the line passes through the point |
| angled force | split it; take each part's moment |
| signs | anticlockwise +, clockwise −; or add each group and subtract |
| couple | two equal, opposite, parallel forces: M = F × gap, the same about any point |
| x̄ = Σ(F × x) ÷ ΣF | where a set of loads acts; divide by the total load |

**Three habits**

1. Name the point you're taking moments about.
2. Measure every lever arm from that point, at right angles to the force.
3. Mark each moment clockwise or anticlockwise before you add.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself.

1. A 2.0 kN load hangs 1.8 m out on a canopy bracket. Find the moment at the wall.
2. A cable pulls the top of a 2.4 m post with 6.0 kN, at 40° above the horizontal. Find its moment about the base.
3. Loads of 4.0 kN at 0.5 m and 6.0 kN at 2.5 m along a beam. Find their total and where it acts.

<details><summary>What the sheet should show</summary>

1. M = 2.0 × 1.8 = **3.60 kNm**.
2. Fx = 6.0 × cos 40° = 4.60 kN; M = 4.60 × 2.4 = **11.0 kNm** (11.03).
3. P = **10.0 kN**; x̄ = (4.0 × 0.5 + 6.0 × 2.5) ÷ 10.0 = **1.70 m**.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"What is a moment, how do I find the lever arm when the force is at an angle, and how do I add moments that turn different ways?"*

### Comeback variants

- **Part 1.** A 3.5 kN water tank sits 1.2 m out on a cantilever bracket. Find the moment at the wall.
- **Part 2.** A 10 kN pull at 45° above the horizontal on top of a 3.0 m post. Find its moment about the base.
- **Part 3.** Wind 4.0 kN at 2.0 m and weight 2.5 kN at 0.25 m downwind. Then the same with the weight upwind.
- **Part 4.** Two forces of 8 kN, opposite and parallel, 0.45 m apart. Find the couple.
- **Part 5.** Loads of 5 kN at 0.5 m, 5 kN at 1.5 m and 10 kN at 3.0 m. Find the total and where it acts.

### Self-check quiz S1.Q03

1. What is a moment, in one sentence, and what is its unit?
2. A 5 kN force acts 3 m from a point, at right angles. What's its moment?
3. What is the lever arm of a force whose line passes through the point?
4. A 6 kN force pulls at 30° above the horizontal on top of a 2 m post. Which part makes a moment about the base, and how big is it?
5. In this track, is a clockwise moment positive or negative?
6. Two moments about the same point: 12 kNm clockwise and 5 kNm anticlockwise. What's the total?
7. What is a couple?
8. Why is a couple's moment the same about every point?
9. Loads of 2 kN at 1 m and 2 kN at 3 m. Where does their total act?
10. The calc sheet shows a "moment" as 5.00 kN/m. What went wrong?
11. What's wrong with dividing Σ(F × x) by the number of loads?
12. A 1 kN load on a 3 m cantilever: about how big is the moment at the wall?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; S1.Q03 ≥ 80%.

**Then, outside:** *Engineering Statics* ch. 4 (the flat parts: 4.1–4.3 and 4.5), on Sun 27 Dec.

---

## Answer key

<details><summary><b>S1.Q00</b></summary>

1. To catch slips and build judgement: the gap between your guess and the answer is what you learn from. A result far from a sound estimate is usually a mistake.
2. It carries the units through every step, shows each line as a formula with its numbers, and flags units that clash.
3. `25 kN/m3`.
4. Names are case-sensitive: `B` and `b` are different names.
5. When the sheet belongs to the carport or the house (or another project), so it's numbered and kept as evidence.
</details>

<details><summary><b>S1.Q01</b></summary>

1. Mass is how much stuff, in kg. Weight is the force of gravity on it, in N or kN.
2. About **1 kN** (100 kg × 9.81 = 981 N).
3. 75 × 9.81 = 735.75 N = **0.74 kN**.
4. A load spread over an area. Also called kPa (kilopascals).
5. 1.5 × 4 × 5 = **30 kN**.
6. 4.0 × 2.5 = **10 kN/m**.
7. **25 kN/m³**.
8. 25 × 0.100 = **2.5 kN/m²**.
9. The slab: 25 × 0.200 = 5.0 kN/m², which is **2.5 times** the 2.0 kN/m² floor load.
10. The thickness had no unit (150 instead of 150 mm), so the m³ never cancelled.
11. The **unit weight** (25 kN/m³). Density (kg/m³) needs × g first.
12. The units: most likely millimetres used as metres, or a thickness or width with the wrong unit. An answer ten times too big is the classic sign.
</details>

<details><summary><b>S1.Q02</b></summary>

1. Its size (magnitude), its direction, and the point where it acts.
2. The side opposite the right angle; the longest side.
3. sin θ is the opposite side divided by the hypotenuse. tan θ is the opposite side divided by the adjacent side.
4. sin 30° = **0.5**; cos 60° = **0.5**.
5. 4.0 × sin 60° = **3.46 m**.
6. Fx = 20 × cos 30° = **17.3 kN**; Fy = 20 × sin 30° = **10 kN**.
7. Fx = **0**; Fy = **−5 kN**.
8. √(6² + 8²) = **10 kN**, at atan(8/6) = 53.1° above the horizontal.
9. They're at right angles to each other. Only forces along the same line add straight.
10. **ΣFx = 0** and **ΣFy = 0**.
11. T = 1.0 ÷ (2 × sin 30°) = **1.0 kN**.
12. The angle was given in radians (0.52) while the sheet works in degrees.
</details>

<details><summary><b>S1.Q03</b></summary>

1. The turning effect of a force about a point: force × perpendicular distance. Unit **kNm**.
2. 5 × 3 = **15 kNm**.
3. **Zero**, so it makes no moment.
4. The horizontal part, 6 × cos 30° = 5.20 kN, with a 2 m lever arm: **10.4 kNm**. The vertical part runs through the base.
5. **Negative.** Anticlockwise is positive.
6. 12 − 5 = **7 kNm clockwise**.
7. Two equal forces, pointing opposite ways along parallel lines, a distance apart.
8. They cancel as a push, so only their turning remains, and that's force × gap wherever you stand.
9. At **2 m** (4 kN total; (2 × 1 + 2 × 3) ÷ 4 = 2).
10. The force was **divided** by the distance instead of multiplied.
11. It leaves the answer in kNm (a moment), not m. Divide by the **total load**.
12. About **3 kNm**.
</details>
