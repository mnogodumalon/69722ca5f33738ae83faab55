# Design Brief: Test-Management Dashboard

## 1. App Analysis

### What This App Does
This is a comprehensive Test Management system for tracking quality assurance testing. It manages test subjects (components, systems, hardware, software, products), defines test procedures, and records test execution results. The system connects test definitions with subjects and tracks pass/fail outcomes over time.

### Who Uses This
Quality assurance managers and test engineers who need to:
- Monitor overall test success rates
- Track recent test executions
- Quickly start new test runs
- Identify problem areas (subjects with high failure rates)

### The ONE Thing Users Care About Most
**Pass Rate** - Users want to see immediately whether tests are passing or failing. The overall success rate tells them if their quality is on track or if there are problems requiring attention.

### Primary Actions (IMPORTANT!)
1. **Neuen Test starten** → Primary Action Button - Users frequently need to start new test executions
2. View recent test results
3. Filter by test subject or test definition

---

## 2. What Makes This Design Distinctive

### Visual Identity
A clinical, precise aesthetic befitting quality assurance work. The design uses a cool slate-blue base with a distinctive deep teal accent that conveys trustworthiness and technical precision. Clean lines and structured layouts reflect the methodical nature of testing workflows. The color palette intentionally avoids the typical "red=bad, green=good" cliché by using more sophisticated status indicators.

### Layout Strategy
- **Hero: The Pass Rate** - A large circular progress indicator dominates the top, showing overall test success rate
- **Asymmetric 2-column desktop layout** - Hero/chart on the left (65%), recent activity on the right (35%)
- **Visual interest through size variation** - The hero pass rate is dramatically larger than secondary KPIs
- **Status colors are subtle** - Using muted tones rather than harsh traffic-light colors

### Unique Element
The hero pass rate uses a **thick arc progress indicator** with an animated fill effect. The arc is intentionally incomplete (270° sweep) creating visual tension and clearly showing progress. A large percentage number sits centered within the arc, with "Bestanden" label below. This creates a focal point that feels like a gauge or meter - appropriate for a testing/measurement context.

---

## 3. Theme & Colors

### Font
- **Family:** Space Grotesk
- **URL:** `https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap`
- **Why this font:** Space Grotesk has a technical, precise character with distinctive numerals that work beautifully for data-heavy dashboards. Its geometric construction suits the scientific/engineering context of test management.

### Color Palette
All colors as complete hsl() functions:

| Purpose | Color | CSS Variable |
|---------|-------|--------------|
| Page background | `hsl(210 20% 98%)` | `--background` |
| Main text | `hsl(215 25% 17%)` | `--foreground` |
| Card background | `hsl(0 0% 100%)` | `--card` |
| Card text | `hsl(215 25% 17%)` | `--card-foreground` |
| Borders | `hsl(210 15% 90%)` | `--border` |
| Primary action | `hsl(175 55% 35%)` | `--primary` |
| Text on primary | `hsl(0 0% 100%)` | `--primary-foreground` |
| Accent highlight | `hsl(175 45% 92%)` | `--accent` |
| Muted background | `hsl(210 15% 95%)` | `--muted` |
| Muted text | `hsl(215 15% 50%)` | `--muted-foreground` |
| Success/positive | `hsl(160 50% 40%)` | (component use) |
| Error/negative | `hsl(0 65% 50%)` | `--destructive` |

### Why These Colors
The cool blue-gray base creates a calm, professional environment suitable for analytical work. The deep teal primary (`hsl(175 55% 35%)`) is distinctive without being distracting - it signals interactivity and draws attention to the most important actions. The success green is deliberately different from the primary teal to avoid confusion between "interactive" and "passed" states.

### Background Treatment
A subtle cool off-white (`hsl(210 20% 98%)`) with a barely perceptible blue tint. This prevents the stark clinical feel of pure white while maintaining the clean, professional aesthetic appropriate for QA work.

---

## 4. Mobile Layout (Phone)

### Layout Approach
The hero pass rate dominates the first viewport, creating immediate impact. Below, KPIs stack vertically with clear visual hierarchy through size variation. The layout feels like a focused report card for test quality.

### What Users See (Top to Bottom)

**Header:**
- Left: "Test-Management" title in 500 weight
- Right: Primary action button "Test starten" (compact on mobile)

**Hero Section (The FIRST thing users see):**
- Large circular arc progress indicator showing pass rate percentage
- Takes approximately 50% of viewport height
- Arc uses primary teal color with 8px stroke width
- Center: Large number (48px, 700 weight) showing percentage
- Below number: "Bestanden" label in muted text
- Below arc: "Letzte 30 Tage" context label
- Why hero: Pass rate is THE metric that tells users if quality is on track

**Section 2: Quick Stats Row**
- Horizontal row of 3 compact KPIs (not cards, just inline values)
- Total Tests | Fehlgeschlagen | Aktive Subjekte
- Numbers in 24px 600 weight, labels in 12px muted
- Saves vertical space while showing key context

**Section 3: Trend Chart**
- Line chart showing pass rate over last 30 days
- 200px height
- Simple, minimal axes
- Single teal line showing trend
- Title: "Testverlauf"

**Section 4: Letzte Tests (Recent Tests)**
- List of 5 most recent test executions
- Each item: Subject name, test name, result badge, relative date
- Result badges use subtle background colors (not harsh)
- Tappable to see details

**Bottom Navigation / Action:**
- Fixed bottom button: "Neuen Test starten" (full width, primary color)
- 16px margin from edges, 16px from bottom safe area

### Mobile-Specific Adaptations
- Chart simplified: fewer grid lines, no hover states
- KPI row uses horizontal scroll if needed (but 3 should fit)
- Recent tests show condensed view (no notes preview)

### Touch Targets
- All tappable items minimum 44px height
- Result badges have 8px padding for easy tapping
- Bottom CTA button is 48px tall

### Interactive Elements
- Tapping a test in "Letzte Tests" opens a sheet with full details (tester, notes, measurements)

---

## 5. Desktop Layout

### Overall Structure
Two-column asymmetric layout:
- **Left column (65%):** Hero pass rate + trend chart stacked vertically
- **Right column (35%):** Quick stats + recent tests list

This creates a clear visual hierarchy where the most important data (pass rate, trends) gets primary attention, while supporting information (recent activity) sits in the secondary column.

### Section Layout

**Top Area (full width):**
- Header bar with "Test-Management" title and "Neuen Test starten" primary button

**Left Column (65%):**
1. Hero Card: Pass rate arc (larger on desktop - 280px diameter)
   - Arc with centered percentage
   - "Letzte 30 Tage" subtitle
   - Additional context: "von X Tests bestanden" below
2. Trend Chart Card:
   - 300px height
   - Full 30-day view with more detailed axes
   - Hover shows exact values for each day

**Right Column (35%):**
1. Stats Grid (2x2):
   - Total Tests durchgeführt
   - Fehlgeschlagen
   - Aktive Testsubjekte
   - Definierte Tests
2. Recent Tests Card:
   - "Letzte Testergebnisse" header
   - 8 most recent tests
   - Table-like layout: Subject | Test | Ergebnis | Datum
   - Click row to expand details inline

### What Appears on Hover
- Chart points show tooltip with exact value and date
- Test rows highlight and show "Details anzeigen" hint
- Stats cards show subtle background change

### Clickable/Interactive Areas
- Each test in the recent list expands to show full details (tester name, notes, measurements)
- Chart is not clickable (viewing only)

---

## 6. Components

### Hero KPI
The MOST important metric that users see first.

- **Title:** Pass-Rate
- **Data source:** testergebnisse (app_id: 69722c8e283f1ad30d21a398)
- **Calculation:** Count of records where `ergebnis_status = "bestanden"` divided by total count, filtered to last 30 days by `durchfuehrungsdatum`
- **Display:** Large arc progress indicator with percentage in center
  - Arc: 270° sweep, 8px stroke, rounded caps, primary color
  - Number: 48px mobile / 64px desktop, 700 weight
  - Label: "Bestanden" in muted text below number
  - Context: "Letzte 30 Tage" small text below arc
- **Context shown:** Percentage with visual arc representing progress toward 100%
- **Why this is the hero:** Pass rate immediately tells users if quality is acceptable. Everything else supports understanding this number.

### Secondary KPIs

**Tests Durchgeführt**
- Source: testergebnisse
- Calculation: Count of all records in last 30 days
- Format: number
- Display: Inline stat (not card) on mobile, small card in grid on desktop

**Fehlgeschlagen**
- Source: testergebnisse
- Calculation: Count where `ergebnis_status` in ["nicht_bestanden", "abgebrochen"] in last 30 days
- Format: number with destructive color accent
- Display: Inline stat / small card

**Aktive Testsubjekte**
- Source: testsubjekte
- Calculation: Count where `status = "aktiv"`
- Format: number
- Display: Inline stat / small card

**Definierte Tests** (desktop only)
- Source: testdefinitionen
- Calculation: Total count
- Format: number
- Display: Small card in grid

### Chart

- **Type:** Line chart - shows trend over time, perfect for tracking quality trajectory
- **Title:** Testverlauf (letzte 30 Tage)
- **What question it answers:** "Is our pass rate improving, stable, or declining?"
- **Data source:** testergebnisse (grouped by date from durchfuehrungsdatum)
- **X-axis:** Date (last 30 days), formatted as "DD.MM"
- **Y-axis:** Pass rate percentage (0-100%)
- **Calculation:** For each day, calculate (passed tests / total tests) * 100
- **Colors:** Line in primary teal, area fill with 10% opacity
- **Mobile simplification:** Fewer date labels (every 7 days), smaller height, no grid lines

### Lists/Tables

**Letzte Testergebnisse**
- Purpose: Shows recent activity so users can spot issues quickly
- Source: testergebnisse
- Fields shown:
  - testsubjekt_referenz (resolved to subjekt_name)
  - testdefinition_referenz (resolved to test_name)
  - ergebnis_status (as badge)
  - durchfuehrungsdatum (relative: "vor 2 Std.", "Gestern")
  - On expand: tester_vorname + tester_nachname, beobachtungen, messwerte
- Mobile style: Compact list with badge
- Desktop style: Table-like rows with inline expansion
- Sort: durchfuehrungsdatum descending
- Limit: 5 mobile, 8 desktop

### Primary Action Button (REQUIRED!)

- **Label:** "Neuen Test starten" (mobile: "Test starten" for space)
- **Action:** add_record
- **Target app:** testdurchfuehrung (app_id: 69722c8ee3f9099feed7586b)
- **What data:**
  - subjekt_auswahl (dropdown from testsubjekte where status = aktiv)
  - test_auswahl (dropdown from testdefinitionen)
  - datum_zeit (auto-populated with current date/time)
  - durchfuehrender_vorname (text input)
  - durchfuehrender_nachname (text input)
  - resultat (radio: bestanden/nicht_bestanden/teilweise_bestanden/abgebrochen)
  - notizen (textarea, optional)
  - messergebnisse (textarea, optional)
- **Mobile position:** bottom_fixed
- **Desktop position:** header
- **Why this action:** Running new tests is the core workflow. Users need to record test results quickly and frequently.

---

## 7. Visual Details

### Border Radius
Rounded (8px) - creates a modern, approachable feel without being too soft for a technical tool

### Shadows
Subtle - cards have `0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)` shadow. Creates minimal depth without distraction.

### Spacing
Normal - 16px base unit. Cards have 20px padding, 16px gap between elements, 24px between sections.

### Animations
- **Page load:** Stagger fade-in for cards (100ms delay between each)
- **Arc progress:** Animated fill on load (600ms ease-out)
- **Hover effects:** Cards get subtle translateY(-2px) and increased shadow
- **Tap feedback:** Quick scale(0.98) on buttons

---

## 8. CSS Variables (Copy Exactly!)

The implementer MUST copy these values exactly into `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

:root {
  --background: hsl(210 20% 98%);
  --foreground: hsl(215 25% 17%);
  --card: hsl(0 0% 100%);
  --card-foreground: hsl(215 25% 17%);
  --popover: hsl(0 0% 100%);
  --popover-foreground: hsl(215 25% 17%);
  --primary: hsl(175 55% 35%);
  --primary-foreground: hsl(0 0% 100%);
  --secondary: hsl(210 15% 95%);
  --secondary-foreground: hsl(215 25% 17%);
  --muted: hsl(210 15% 95%);
  --muted-foreground: hsl(215 15% 50%);
  --accent: hsl(175 45% 92%);
  --accent-foreground: hsl(175 55% 25%);
  --destructive: hsl(0 65% 50%);
  --border: hsl(210 15% 90%);
  --input: hsl(210 15% 90%);
  --ring: hsl(175 55% 35%);
  --radius: 0.5rem;

  --font-sans: 'Space Grotesk', sans-serif;

  /* Custom colors for status badges */
  --success: hsl(160 50% 40%);
  --success-bg: hsl(160 45% 92%);
  --warning: hsl(35 85% 50%);
  --warning-bg: hsl(35 80% 92%);
}
```

---

## 9. Implementation Checklist

The implementer should verify:
- [ ] Font loaded from URL above (Space Grotesk)
- [ ] All CSS variables copied exactly
- [ ] Mobile layout matches Section 4 (hero arc, quick stats row, chart, recent tests, fixed bottom button)
- [ ] Desktop layout matches Section 5 (65/35 two-column, hero left, stats+list right)
- [ ] Hero element is prominent as described (arc progress with large centered percentage)
- [ ] Colors create the mood described in Section 2 (clinical, precise, teal accent)
- [ ] Primary action button positioned correctly (bottom_fixed mobile, header desktop)
- [ ] Arc animation plays on load
- [ ] Recent tests list is tappable/clickable with expansion
- [ ] Pass rate calculated correctly from testergebnisse with 30-day filter
- [ ] applookup fields use extractRecordId() for resolving references
