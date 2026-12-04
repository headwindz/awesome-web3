---
name: Awesome Web3
description: An immersive orbital explorer for Web3 history and learning.
colors:
  primary: "#c4f566"
  primary-foreground: "#19220c"
  background: "#10120f"
  foreground: "#eef1e8"
  card: "#181b16"
  popover: "#1d211a"
  secondary: "#282f21"
  muted: "#20251d"
  muted-foreground: "#a0a896"
  accent: "#2b3420"
  accent-foreground: "#d5f4a3"
  border: "#30362a"
  input: "#3c4434"
  destructive: "#f28a95"
  light-primary: "#426b11"
  light-primary-foreground: "#ffffff"
  light-background: "#f3f5ee"
  light-foreground: "#17201a"
  light-card: "#ffffff"
  light-secondary: "#e3e9da"
  light-secondary-foreground: "#294916"
  light-muted: "#e9ede3"
  light-muted-foreground: "#5b6658"
  light-accent: "#e2ebd2"
  light-border: "#d5dbcf"
  light-destructive: "#bd344b"
typography:
  display:
    fontFamily: "Geist, sans-serif"
    fontSize: "clamp(2.8rem, 5.6vw, 5.25rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.75rem"
  lesson-body:
    fontFamily: "Geist, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "2rem"
  label:
    fontFamily: "Geist Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
rounded:
  tag: "4px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "20px"
  6: "24px"
  7: "28px"
  8: "32px"
  10: "40px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "8px 16px"
  search:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
  year-filter:
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.md}"
    padding: "0 12px"
  resource-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "24px"
  story-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: Awesome Web3

## Overview

**Creative North Star: "The Orbital Explorer"**

Awesome Web3 is an immersive explorer for the decentralized internet. Graphite surfaces, acid green signals, geometric orbital diagrams, and precise typography give the interface a futuristic character while keeping history and educational content readable.

The default dark theme has a matching mineral light theme. Motion belongs to orbital geometry and explanatory diagrams. Reading surfaces remain quiet, with restrained borders, generous line height, and clear expansion controls.

**Key Characteristics:**

- Graphite foundations with acid green navigation and action signals.
- Geometric SVG orbital motion with reduced motion support.
- Generous headings paired with compact technical metadata.
- Shared navigation, footer, and consistent reading surfaces across sections.

## Colors

The palette combines green tinted graphite neutrals with a bright acid green signal. Frontmatter records the default dark values and corresponding `light-` values. Runtime semantic variables in `app/globals.css` remain the implementation source of truth.

### Primary

- **Acid Green:** Primary actions, active navigation, timeline landmarks, diagram routes, and orbital geometry. The light theme uses **Forest Signal** to maintain legibility against pale surfaces.
- **Primary Ink:** The dark text paired with acid green. Light mode pairs its forest primary with white.

### Neutral

- **Graphite Ground:** The main application background.
- **Graphite Panel:** Cards, search fields, and lesson paper. Popovers have a slightly raised tone.
- **Chalk Ink:** Headings and primary reading text.
- **Sage Metadata:** Descriptions, timestamps, counts, and supporting copy.
- **Graphite Line:** Thin dividers, card outlines, and timeline rails. Inputs use the stronger input tone.
- **Mineral Ground / White Paper:** The corresponding light theme foundation and card surface.
- **Tinted Green:** Secondary, muted, and accent surfaces distinguish selected controls and explanatory callouts without adding another brand accent.
- **Rose Alert:** Destructive actions. Lesson diagrams also use contextual green, amber, and danger colors for outcomes, not as competing brand accents.

**The Signal Rule.** Use the primary accent for actions, active states, landmarks, and orbital geometry. Keep long passages in neutral text.

## Typography

**Display Font:** Geist, sans-serif. **Body Font:** Geist, sans-serif. **Label/Mono Font:** Geist Mono, monospace.

Next font loads both families as `--font-geist` and `--font-geist-mono`; the Tailwind sans and mono families map to those variables. Large medium weight headings have tight tracking, while metadata uses small monospaced figures.

- **Display:** The timeline hero uses the responsive frontmatter display role.
- **Headline:** Shared page heroes start at the frontmatter headline size and grow to (60px) at the small breakpoint. The accent period is a recurring landmark.
- **Title:** Section headings use (24px); story headings range from (20px) to (24px).
- **Body:** Resource descriptions, dictionary definitions, and story copy use the body role with approximately (70–72ch) maximum reading width where applicable.
- **Lesson body:** Lessons use the dedicated role with (32px) line height and (72ch) maximum width.
- **Label:** Dates, counts, source domains, and data identifiers use mono. Ordinary control labels remain sans serif.

**The Reading Rule.** Keep story and lesson copy on quiet surfaces. Decorative motion must not compete with reading.

## Layout

The shared shell has a (1440px) maximum width, (20px) horizontal padding, and (40px) padding at the large breakpoint. The header is sticky and (64px) high. Desktop navigation appears at (1024px); smaller screens use an expanding navigation region. The footer follows the same container and changes from a stack to a row at (640px).

The timeline becomes a three column layout at (1024px): a (160px) year rail, fluid stories, and a (220px) learning aside with (40px) gaps. The year rail is sticky on desktop and becomes horizontally scrollable on smaller screens. Search and multi-year selection combine without replacing one another. Story expansion stays in the timeline flow.

Resources use one column, two from (640px), and three from (1024px), with (16px) gaps. The dictionary index uses topic groups with divider rows, a sticky desktop topic rail, and a collapsible mobile picker. Individual term pages use a single reading column with links to adjacent terms in the same topic. Shared page heroes use two columns on desktop with compact orbital geometry alongside the title.

Lesson layouts cap at (1280px), with a (210px) sidebar that narrows to (180px) below (1000px). Below (780px) the reading layout becomes one column, its section navigation moves above the content, and simulation controls use a bottom dock with safe area padding. Reading content reserves space beneath that dock. Do not impose desktop minimum widths on mobile diagrams; tables may scroll locally.

## Elevation & Depth

Depth comes primarily from tonal surfaces, thin borders, SVG line work, and a low opacity radial wash around the orbit. Story and resource cards do not lift or cast large shadows. The resource filter may use translucent background and backdrop blur when sticky. The shared primitive library uses a very small shadow for outlined buttons and inputs.

**The Tonal Depth Rule.** Separate major surfaces with background tone and thin borders before adding shadows.

## Shapes

Use gently rounded rectangles for controls and panels, compact corners for tags, and circles for timeline nodes and orbital paths. Cards use the large radius; generic buttons use the medium radius, while prominent actions and search surfaces use the large radius. Larger lesson explorers use the extra large radius. Borders are usually (1px). Directional arrows, a wireframe cube, orbit ellipses, and fine diagram strokes provide the technical character without raster assets.

## Components

### Buttons

Primary buttons pair semantic primary and primary foreground. Outlined buttons use a quiet surface with a thin border; secondary and ghost variants use tinted or transparent surfaces. Shared primitives are (36px) high, while prominent exploration and lesson actions use at least (44px). Hover changes color or tone. Keyboard focus uses a visible semantic primary ring or outline. Disabled actions reduce opacity and stop pointer interaction where supported.

### Inputs / Fields

Search combines an inline SVG search icon, transparent input, and card surface. The timeline search has a (44px) minimum height and (16px) horizontal padding. Focus within changes the border and adds a primary ring. Preserve clear input names and a labelled clear action when a query is present.

### Chips

Timeline tags are compact outlined labels. Year filters are mono buttons with counts: selected states use a primary tint and primary text. Resource filters use filled primary for the current category and outlined buttons for the others. Learning choices use border and tint changes with pressed state semantics.

### Cards / Containers

Story and resource cards use a card surface, thin semantic border, and large radius. Story padding grows from (20px) to (24px) at (640px); resource cards use (24px). Hover highlights the border and relevant title or arrow. Dictionary definitions use divider rows rather than an enclosing card for every term.

### Navigation

The header aligns the cube mark and wordmark, five destinations, theme switch, and supporting actions. The active desktop destination uses primary text and a thin bottom marker. Mobile navigation uses full width rows with a tinted active state. Navigation remains available across the application; Learn follows Timeline. The shared footer is understated, with a home link and a learning invitation.

### Timeline Stories

A fine vertical rail and small primary outlined nodes connect the events. Dates and category labels sit above each story. Plus/minus and Read story controls expose the same expansion state, with expanded content separated by a thin rule. Keep expansion accessible through `aria-expanded` and `aria-controls`.

### Orbital Geometry

The signature is a wireframe sphere, tilted ellipse, dotted orbit, peer marker, and central cube rendered as SVG. It uses current primary color, low opacity fine strokes, and a subtle radial fill. The outer image drifts over (9s); its orbit turns over (30s). Both decorative animations are enabled only with safe motion preference. The compact variation belongs alongside desktop page heroes.

### Learning Workbench

Keep the shared palette while reducing decorative density. Diagrams use semantic green for completed records, amber for caveats, and rose for errors. Storyboard controls, captions, and explicit actions explain the mechanism. Reduced motion and pause behavior must remain available; motion must communicate state without hiding the final result.

## Do's and Don'ts

### Do:

- **Do** use Tailwind utilities and keep reusable styling with its React component.
- **Do** use semantic theme colors so dark and light themes change together.
- **Do** preserve visible keyboard focus, meaningful active states, and reduced motion behavior.
- **Do** reuse the orbital SVG signature and the shared header, hero, and footer.
- **Do** keep timeline, resource, dictionary, and lesson copy readable with controlled line lengths.

### Don't:

- **Don't** introduce raster imagery to replace the established geometric SVG world.
- **Don't** place continuous decorative animation behind reading copy.
- **Don't** flatten the light theme into dark theme colors or hardcode dark text on semantic surfaces.
- **Don't** add standalone styling sheets except for animation keyframes and SVG behavior that utilities cannot clearly express.
