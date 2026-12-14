# The world: visual system specification

**Status:** draft for the owner's approval (V8.7), 2026-12-14. Decisions D59 to D63 and the V8.5 study rounds behind it are in `docs/v2/decisions.md` and `SESSION_LOG.md`.

**What it covers.** The walkway scene on the home page: how it's built, what each part means, how it moves, and how it's composed at each width. It's for whoever adds a step, changes a part, or draws a new illustration, so that none of those needs a new design decision.

**Where it lives.**

| Place | What |
|---|---|
| `src/components/world/world.js` | The scene the site runs. |
| `src/components/world/HomeJourney.tsx` | The home page's text, scroll, and layout around it. |
| `src/lib/journey/story.ts` | The home page's steps, their words, and which scene item shows each (`SCENE`). |
| `docs/v2/comparisons/world-studies/path-kit.html` | The study. Try changes here first, then port them. |
| `docs/v2/comparisons/world-studies/illustration-sheet.html` | The parts on their own, for illustrations. |

---

## 1. Grid and coordinates

- **One unit is the walkway's width.** Every deck, arch, pier, stair cell, and column sits on the 1-unit grid. Nothing is placed off it.
- **y is up.** The first platform's deck is at y = 0. The walkway steps down 1.5 units (`DROP`) at each approval and at the color stairway, so the run descends as it goes.
- **Heights land on quarter units.** Deck levels, column tops, and drops are whole quarter units. Anything that rises or sinks comes to rest on one.
- **The path turns only between +x and +z.** Seen from the camera, it runs down and to the right, then down and to the left, and so on. It never runs back toward the top of the screen.
- **Piers go down to y = -12 (`BASE`),** inside the mist, so structures never show a bottom.

## 2. Camera and atmosphere

- **Projection:** orthographic, looking along (40, 34, 40), the same view everywhere. No perspective, no rotation, no zoom.
- **View height:** 14 units (`VIEW`), whatever the screen size. Width follows the screen.
- **Focus:** the camera follows the orb, easing (rate 2.6 × speed). It holds on the first platform until the orb leaves it, so the arrival stair can be seen without the view moving.
  - Wide screens: the focus sits 36% of the half-width right of center, clear of the text column.
  - Phones: the focus sits 25% of the half-height above center, clear of the slides at the bottom.
- **Fog is centered on the view, not the orb.** Distance haze begins 3.2 units from the focus and is full at 9.5 (94% at most). Height mist covers everything from y = -11.5 up to y = -6.5. The fog's color is the page's `surface` token, so the scene has no edge.
- **Light:** a warm sun from above and to the left, and a sky light that tints faces turned away from it blue.

| Theme | Stone | Sky / ground light | Sun |
|---|---|---|---|
| Light | `#FFFFFF` | `#ffffff` / `#9fb3df`, intensity 3.1 | `#ffe6c8`, 1.4 |
| Dark | `#3C4148` | `#c9d6f0` / `#3b5bb0`, intensity 2.3 | `#ffd7a3`, 1.0 |

- **Dark theme only:** colored parts give off a little of their own light (emissive 0.28 × how finished they are), and a bloom pass (strength 0.4, radius 0.45, threshold 0.32) gives them a soft glow. Stone keeps about the same contrast with the page as in light.

## 3. Structure (stone)

Stone is the scene's ground. It's never colored, except where a mechanism colors its own parts.

| Part | Rule |
|---|---|
| **Span** | A straight run of n cells, one profile. Arches are 1 unit wide with a half-circle crown springing 1.2 units below the deck. Odd n ends on full piers (the last arch one unit in from each end). Even n ends on half piers (the end falls at the middle of a leg). |
| **Ledge** | A span beside the walkway, at deck level, for a mechanism to stand on. |
| **Spur** | A short span off the open side of the walkway (toward the viewer), a quarter unit below the deck. Optional steps sit on spurs. |
| **Stair cell** | One cell with two treads, each dropping half of the stair's per-cell drop. Solid to `BASE`, or, in an arcade, carried on an arch between solid neighbors. |
| **Gate** | A wall 3 units wide and 1 deep across the walkway. A doorway 1 unit wide, shaped like the arches. Straight sides to 2.15 units above the deck, then a half-circle top as wide as the wall. Two stair cells after it take the walkway down `DROP`. |
| **Platform** | The end of the run: 3 by 3 cells, an arch through each face, corner piers, and a round dais in two levels (radius 0.7, then 0.45). |
| **Column** | 1 by 1, solid to `BASE`. Used for Patterns, around the platform, at least one unit clear of it and of the walkway, on three levels by position: behind the platform 0.5 below its deck, to the sides 1, in front 2.5 (so the arches stay in view). |

**Arrival:** the run arrives down a 14-cell stair from out of the fog, onto a 3 by 3 plaza. The stair is an arcade: every other cell is carried on an arch one unit wide, springing 1.2 below its lower tread, between solid cells, so the arches step down with it (owner, 2026-12-14).

## 4. Marks (what floats or lights)

| Mark | Rule |
|---|---|
| **Activator** | A round plate on the walkway (radius 0.27). When the orb reaches it, it presses down slightly and lights in its step's color, and the step's mechanism plays. Every step that produces something has one. Approvals and the finish don't. |
| **Logo shapes** (D60) | Circle (yellow), rounded square (blue), rounded triangle (red), in the brand colors. Over a gate when it's approved: it rises out of the wall's top by about a unit, spinning five turns and slowing to rest (ease-out), without scaling. The circle marks the first approval, the square the second. The triangle is kept for a third. These shapes mean "approved by you" and nothing else. |
| **The mark** | Sistema's logo, from its own paths, over the platform's dais at the end. It spins in like the shapes, starting near its final height so its rise is short. |
| **Finials** | Small colored shapes (sphere, cube on its corner, cone, ring) on top of Patterns columns. Each rises through a round opening in the column's top that opens first and closes behind it, then sits on the stone. |
| **Lanterns** | On the three direction paths. All light while options are shown, and only the chosen one stays lit. |

## 5. Color

- **Color appears only where work has been done.** Stone is plain until a mechanism colors its parts. Unreached work is the same stone, faded by the fog. It's never transparent and never outlined.
- **Each step has one color**, its activator's, from Sistema's palette library. Two steps in a row never share one, so the orb changes color at every step.

| Step | Color | Library stop |
|---|---|---|
| Assess | `#4087F8` | accent 450 |
| Direction | `#f6c948` | lantern yellow |
| DESIGN.md | purple ramp, `#b782fc` on the plate | purple 200 to 600 |
| Voice and tone | `#e5b93b` | yellow 300 |
| Color | the accent ramp, 12 stops dark to light; `#2073F0` on the plate | accent 900 to 200 |
| Type | teal ramp, `#65d0c3` on the plate | teal 200 to 500 |
| Shape | clay (red) ramp, `#fa7064` on the plate | red 250 to 450 |
| Spacing | green ramp, `#60d57d` on the plate | green 200 to 400 |
| Token build | `#8793fc` | indigo 400 |
| Figma | `#e567f5` | fuchsia 400 |
| The finish | `#f6c948` | lantern yellow |

- **Brand yellow, blue, and red appear only in the logo shapes and the mark.** Red ramps on Shape and green on Spacing are category colors, never status.
- **No status in the scene.** Checks, warnings, and failures are in the text, not drawn (owner, 2026-12-14).

## 6. The orb (D61)

- **What it is:** where you are. A small crystal (an icosahedron, 0.19 units) lit from inside, turning slowly, with a glow at its heart, a halo that breathes gently, a light that colors the stone near it, and a pool of its color on the surfaces beneath and beside it (owner's choice from `orb-study.html`, 2026-12-14). It bobs gently.
- **Color:** the primary blue until the first activator, then the color of the last activator it passed, eased (rate 5). Going back restores earlier colors.
- **Path:** it rides 0.55 units above the deck, along the walkway's center line, and stops on activators, gate doorways, and the dais.
- **No flicker:** nothing attached to the crystal may pass through the surfaces it moves over: its pool of light isn't an object at all: each surface's shader works out how much of the crystal's light falls on it (by distance, and only on faces turned toward it), so the light ends at a path's edge, catches a doorway's side, and never bobs or blinks. The halos are drawn toward the camera so the deck can't cut them. A new effect on a moving object follows the same rule; light that should land on surfaces is computed on the surfaces, not drawn as a shape.
- **In illustrations:** the same crystal (`crystalOrb`). An illustration can give it a path of its own: the loop's hops between activators, the plan's walk on hover.

## 7. Mechanisms: how each step shows it's done

Each step that produces something has one mechanism, made of the moves below. Moves are mechanical, never fades.

| Move | Used by |
|---|---|
| Rings turn into place and take color | Assess (an armillary on the plaza) |
| Paths sink away into the fog | Direction (the two unchosen paths turn away and step down out of view) |
| Slabs set down from above, one by one | DESIGN.md (a stack of five) |
| A bell swings and takes color | Voice and tone, on a spur |
| Columns slide down into a stair and take a ramp | Color (12 columns form the stairway the orb walks down) |
| Slabs rise, each taller by the scale's ratio | Type |
| Blocks with rounder corners turn a quarter | Shape |
| Bars stacked at the foot of a frame slide up to the scale's gaps | Spacing (a fixed frame, two tracks joined at the top) |
| Bands light from the bottom up, then a bridge slides into a gap | The token build (one band per foundation, in its color) |
| A smaller twin's bands spin into color, then its spur sinks into the fog | Figma |
| Columns rise out of the fog and finials emerge | Patterns |

**Assembly rules.**

- A step's mechanism stands on a ledge beside the walkway, or on a spur if the step is optional. It never sits on the walkway, except the color stairway and the bridge, which are the walkway.
- Walkway lengths: 5 cells for a step with a ledge mechanism, 3 for a small one, 1 to 2 between steps. Its activator sits where the orb can see the mechanism.
- Anything that leaves the run (an unchosen option, a finished side task) descends 11 units into the mist, slowly at first. It never vanishes.
- Moving parts never pass through stone, and they come to rest on the grid.

## 8. Motion

- **The orb and the scenery move separately.** Scrolling, or Previous and Next, sets the orb's stopping point: the activator of the step before. The orb heads there at once, easing in, holding a constant speed through bends (4.5 units a second, 1.5 times that over long distances), and easing out. A new stop redirects it mid-way.
- **Each mechanism plays on its own clock** when the orb passes its activator, and plays back when the orb passes back. Durations, at 1.5 times the first studies' speed:

| Item | Duration |
|---|---|
| Most steps | 0.87 s |
| Color stairway | 1.6 s |
| Direction, Figma | 1.73 s |
| Approvals (the logo shape) | 2.27 s |
| Patterns | 2.53 s |
| The finish (the mark) | 2.8 s |

- **The orb waits only where its path doesn't exist yet:** at the color stairway and at the build's bridge, until they finish.
- **Patterns plays only when you reach it.** It shares the dais with the finish, and it waits for its own stop.
- **Reduced motion:** every item jumps to its state and the orb jumps to its stop, with no movement. The scene is the same picture.
- **Stagger:** parts of one mechanism start one after another (cubic ease-out), so a mechanism reads as a sequence.

## 9. Composition on the page

- **Wide screens (768px and up):** the scene fills the screen under the header, behind the hero and the steps. A scrim from the page color on the left keeps the text column readable. The text column is 520px for the hero (the headline runs wider) and 44 characters for steps.
- **Phones:**
  - The hero comes first.
  - Then a stretch of scenery, so the scene has settled before step 1.
  - Then the scene fills the screen and the steps show one at a time at the bottom over the fog, like slides. The old slide fades as it rises, then the new one rises into place. Previous, Next, and Back to top stay fixed under the slide.
- **The cue:** "See how it works" sits on the scene just under the first activator, and goes straight to step 1.
- **Steps map to items by `SCENE`** (`story.ts`). A test fails if the home page's steps and the scene's items (`WORLD_ITEMS`) differ in number or order.

## 10. Loading and fallbacks

- three.js loads as its own chunk (about 132 KB compressed), when the page is idle, only in browsers with WebGL. The page's first load doesn't include it.
- **Without WebGL or script,** the scene is left out and the text is the page, in the same order.
- **Cost controls:**
  - Rendering stops when the scene is off screen.
  - Pixel density is capped at 2.
  - The bloom pass runs only in dark.
- **Theme:** the scene follows the site's theme switch and the system setting, and rebuilds when either changes.

## 11. Adding a step or a part

1. **Does the step produce something?** If it only checks or orients, it gets no structure: it's text. If it produces files, it gets an activator and a mechanism.
2. **Pick its color:** the next unused hue from the palette library, at a bright middle stop (300 to 450). It must differ from the steps on either side.
3. **Pick its mechanism** from the moves in section 7. Choose the one closest to what the step does to the system: adding layers (set down), growing (rise), reshaping (turn), measuring (slide to positions), compiling (light up), copying elsewhere (twin). Only invent a move if none fits. A new move is an owner's decision, recorded here.
4. **Place it:** a ledge for a required step, a spur toward the viewer for an optional one. Use the walkway lengths in section 7.
5. **An approval** is a gate with the next logo shape and a `DROP` after it.
6. **Wire it:** add the item in `world.js` and the path kit, add its words and its `SCENE` entry in `story.ts`, and check that the test passes. Then check it in the path kit at both themes, and on the home page at desktop and phone width.

## 12. Illustrations

The illustration sheet draws these parts on their own, from the same code, on a transparent background where the mist fades to nothing. Each has an animated and a static version. Which illustrations the site uses is decided after the content (owner). Static ones can ship as images; animated or prominent ones run live, sharing one renderer, with the page color behind them so dark mode keeps its glow.

## 13. Open decisions

- **Upgrade and Maintain scenes.** Not built. The brief has Upgrade start partly built and Maintain as a loop. These need the owner's direction before any rules are written.
- **Setting the scene apart from Monument Valley.** Open. The owner turned down openings in logo shapes, visible unit seams, labels in the scene, and flatter light.
- **The illustrations to use,** once the goal pages' content settles.
