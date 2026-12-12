/**
 * The page's words: the introduction, the legend, each grammar's description, the
 * comparison, and the recommendation. Plain, per VOICE_AND_TONE.md.
 */
import { Scene } from './iso'

export const INTRO = (colorTitle: string) => `
<p class="lede">The same piece of work drawn three ways: Sistema's own Start run, from assessing the project to the foundations approval. Each drawing is generated from the workflow, the plays' contracts (what each one needs, writes, and checks), and the site's <code>sistema.json</code>. Nothing is placed by hand.</p>
<p style="max-width:70ch;color:var(--muted)">Each grammar shows the finished run, the run paused at the foundations approval with "${colorTitle}" selected, and small versions of how Upgrade and Maintain would begin. Colors are Sistema's tokens with the site's meanings: grays for structure, blue for where you are, yellow for what just changed, the inverse surface for what you approved, and green, amber, and red only as small check marks.</p>`

export function legend(): string {
  const s = new Scene(16)
  const items: Array<[string, string, string?, string?]> = [
    ['Not written yet', 'ghost'], ['Written', 'prod'], ['Checked', 'prod', 'pass'], ['Approved', 'prod', undefined, 'appr'],
    ['Selected', 'prod foc', undefined, 'halo'], ['Just changed', 'prod chg'],
  ]
  items.forEach(([text, cls, mark, extra], i) => {
    const x = i * 4.2, y = -i * 4.2
    s.box(x, y, 0, 2.6, 2.6, 0.3, extra === 'appr' ? 'base appr' : 'base')
    s.box(x + 0.7, y + 0.7, 0.3, 1.2, 1.2, 1.0, cls, 'k' + i)
    if (extra === 'halo') s.halo('k' + i, 0.3)
    if (mark) s.markOn('k' + i, mark)
    s.label([x + 2.6, y + 2.6, 0], text, { cls: 'lb', dy: 20, dx: -18 })
  })
  return s.svg({ label: 'Legend: not written yet, written, checked, approved, selected, just changed', minW: 560 }) +
    `<p style="font-size:13px;color:var(--muted);margin:8px 0 0">Check marks: green passed, amber passed with findings kept on purpose, red failed. A dashed ring is an approval waiting for you. Dashed outlines are work not done yet, or optional work not taken.</p>`
}

export interface GrammarCopy {
  name: string; concept: string; finished: string; mid: string; upgrade: string; maintain: string
  vocab: Array<[string, string]>; strengths: string[]; risks: string[]; complexity: string[]
}

export const GRAMMAR_COPY: Record<string, GrammarCopy> = {
  a: {
    name: 'Terraces: an architectural progression',
    concept: 'The work is a place you build and walk through. Each stretch of work between approvals is a terrace, a little higher than the last; a path crosses them, passes through a gate at each approval, and crosses a bridge where the tokens compile. Files stand on their terrace as objects whose shape says what they are.',
    finished: 'Both approvals are closed, so every terrace has settled: its sides turn to the inverse surface. Figma setup and Patterns are outlined because this run stopped at foundations, which is a complete result.',
    mid: 'The direction terraces are settled; the foundations terrace is still open ground.',
    upgrade: 'An existing system: token files exist but stand off the grid, two fail or need a look, and the records, DESIGN.md, and build are missing. The assessment, outlined and selected, is where the audit starts.',
    maintain: 'The settled world later on, with Figma added through Maintain. An audit flags spacing, and the route selects it.',
    vocab: [
      ['Terrace', 'Work between two approvals. Rises along the path; its sides turn inverse once approved.'],
      ['Path', 'The order of the work.'],
      ['Gate', 'An approval. Neutral while it waits, inverse once you approve.'],
      ['Bridge', 'The token build: compiling joins the sources to what the app uses.'],
      ['Stack of slabs', 'A document, one slab per section (DESIGN.md has seven).'],
      ['Rows of rising pillars', 'Color ramps: each row a ramp from light to dark.'],
      ['Block with studs', 'Color roles; the lower block beside it is the dark theme.'],
      ['Stair', 'The type scale: each riser grows by the scale ratio.'],
      ['Nested slabs, posts', 'Shape and spacing.'],
      ['Tower', 'A review page you open to see the result.'],
    ],
    strengths: ['Reads as a journey at a glance: you can see where you are and what is ahead.', 'Approvals are physical: you walk through them.', 'Objects carry meaning, so "foundations" looks like real things.', 'Scales up: Patterns becomes the next terrace.'],
    risks: ['Dependencies between files are mostly implied by place, not drawn.', 'Each file type needs its own shape; a new type is a design task.', 'Long runs get wide; needs a camera that follows the path.'],
    complexity: ['Medium. Packing, terraces, and gaps are rules; shapes are a small library.', 'Works well in SVG at this size.'],
  },
  b: {
    name: 'Landscape: the dependency topology',
    concept: 'The system is a network. Every file is the same pillar, standing in the column of the play that writes it, and its height is how many things depend on it. Lines on the ground are the contracts: what each play needs. Approvals are walls across the ground. Behind an approved wall the ground is settled: smooth, with no grid.',
    finished: 'DESIGN.md\'s overview and sistema.json are the tallest pillars: almost everything depends on them. The build gathers every token source.',
    mid: 'Color\'s links light up in blue: what it needed and what reads it.',
    upgrade: 'Pillars exist but stand off the grid; nothing links them, because there are no records or DESIGN.md yet.',
    maintain: 'The settled network, with spacing flagged and its links traced.',
    vocab: [
      ['Pillar', 'A file. Height: how many things depend on it.'],
      ['Column', 'The play that writes the files in it.'],
      ['Line on the ground', 'A dependency from a play\'s contract.'],
      ['Wall', 'An approval.'],
      ['Smooth ground', 'Approved work. Open ground still shows its grid.'],
    ],
    strengths: ['The most truthful: every line is in a contract.', 'Shows why order matters: what the color play needed, and what reads it.', 'One primitive; any new play or file just works.'],
    risks: ['Looks like a diagram more than a place; less feeling of something being built.', 'Lines get busy as workflows grow; needs filtering to the selection.', 'Uniform pillars hide what each file is.'],
    complexity: ['Low to medium. Routing is the hard part as edges multiply.', 'Easy in SVG; labels are the main layout problem.'],
  },
  c: {
    name: 'Layers: an exploded view of the system',
    concept: 'The system is a stack, from records at the bottom through direction, primitives, and roles, to what the app uses at the top. Each layer is a plane; files sit on the layer they belong to, and lines rise through the stack from what a file needs to what it feeds. Approvals are frames between layers.',
    finished: 'Every layer is settled. The lines show the path from a ramp, through a role, to the compiled output.',
    mid: 'Color\'s files are lit on their layers, with the lines that run through them.',
    upgrade: 'Primitives and roles exist, out of place; the layers above and below are empty.',
    maintain: 'The full stack, with spacing flagged on its layer.',
    vocab: [
      ['Plane', 'A level of the system: records, direction, primitives, roles and scales, output.'],
      ['Objects on a plane', 'Files, in the same shapes as Terraces.'],
      ['Vertical line', 'A dependency, rising from what is needed to what uses it.'],
      ['Frame between planes', 'An approval.'],
      ['Plane with inverse edges', 'Approved.'],
    ],
    strengths: ['Explains the architecture of a design system: primitives under roles under output.', 'Traceability is literal: follow a line from a color to the CSS.', 'Fits Maintain well: changes show where they ripple.'],
    risks: ['Says little about order or progress; the timeline has to do all of that.', 'Stacked planes hide each other; needs careful offsets.', 'Less obviously "a journey"; better as an explainer than as a home page.'],
    complexity: ['Medium. Layer offsets and occlusion need tuning.', 'Fine in SVG; rotation would want WebGL.'],
  },
}

export const COMPARISON = `<table><thead><tr><th></th><th>A. Terraces</th><th>B. Landscape</th><th>C. Layers</th></tr></thead><tbody>
<tr><td>Shows progress and what's next</td><td>Strong</td><td>Medium</td><td>Weak</td></tr>
<tr><td>Shows what was made</td><td>Strong</td><td>Weak (all pillars alike)</td><td>Strong</td></tr>
<tr><td>Shows how things connect</td><td>Weak</td><td>Strong</td><td>Strong</td></tr>
<tr><td>Written, checked, approved look different</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Upgrade and Maintain in the same grammar</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Feels like Sistema's brand</td><td>Yes, if kept calm</td><td>Yes, but plain</td><td>Yes</td></tr>
<tr><td>Readable on a phone</td><td>With a camera on the selected terrace</td><td>Hard: lines and labels</td><td>With fewer labels</td></tr>
<tr><td>A new play needs</td><td>Maybe a new shape</td><td>Nothing</td><td>Maybe a new shape</td></tr>
</tbody></table>`

export const RECOMMENDATION = `<p><b>Terraces (A) as the world, with the Landscape's lines drawn only for the selected task.</b> Terraces carry the feeling the brief asks for, the scale of what is being built and where you are on the way, and the approval gates make "produced, checked, approved" physical. Their weakness is that connections are implied; borrowing B's ground lines for the selection fixes that without the clutter of showing every link.</p>
<p>Keep Layers (C) for a different job: a still on the How Sistema works page or in the Library, explaining primitives, roles, and output.</p>
<p>One choice is already made in these drawings: approved ground turns only its sides to the inverse surface. Fully inverse terraces made the light theme nearly black and drowned the blue selection.</p>
<p style="margin:0">Open questions for the prototype (V8.6): how the camera follows the path on a phone (the whole run is too wide to read at 390 pixels); whether the terrace rise should mean anything beyond order; how the compiled output and the final gate avoid crowding at the end of the path; and whether a designer's key frame of the finished world would raise the bar (see the report).</p>`
