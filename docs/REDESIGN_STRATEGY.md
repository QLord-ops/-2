# Svitart Deko — Premium Redesign Strategy

## Art direction
- **Premium industrial / architectural**: confident, high-end, not "local catalog". Large compositional blocks, strong contrast, restrained palette.
- **Color**: dark graphite (near-black) for headers and dark sections; warm off-white for light sections; muted terracotta/red as accent; subtle gradients only for overlays and depth.
- **Depth**: layered hero (gradient overlay, optional noise), soft shadows and elevation on cards, borders used sparingly for definition.

## Visual changes
- **Typography**: display font for main headlines (bolder, tighter tracking); clean sans for body; clear scale (e.g. 3rem+ hero, 2rem section titles); improved line-height and letter-spacing.
- **Layout**: hero with asymmetric copy + visual side; consistent max-width and vertical rhythm; alternating light/dark section backgrounds; more whitespace.
- **Hero**: full-bleed dark base, overlay, strong headline hierarchy, subline, CTAs with clear hierarchy; optional parallax or large background image.
- **Cards**: larger imagery, subtle zoom on hover, lift + shadow, optional terracotta border/glow on hover; category cards feel like "product" blocks.
- **Buttons**: primary = filled terracotta with hover lift/shadow; secondary = outline or ghost with hover state.
- **Trust/process**: clearer hierarchy; process steps with connector or numbers; optional animated counters for metrics.
- **FAQ**: smooth height animation, clear focus state.
- **CTA blocks**: full-width dark or accent strip, strong typography, single clear action.
- **Footer**: structured columns, subtle separation, no visual clutter.

## Animation system
- **Entrance**: hero headline (staggered words or lines), subtext fade-up, CTAs fade/slide, optional image/parallax.
- **Scroll**: sections reveal with fade-up (and optional stagger for cards); use Framer Motion + useInView.
- **Hover**: cards lift + shadow + image zoom; buttons scale/shadow; subtle border or overlay on interactive elements.
- **Header**: background/blur or opacity change on scroll.
- **FAQ**: AnimatePresence + height for accordion.
- **Counters**: optional number count-up for trust metrics.
- **Parallax**: hero background or one key section; subtle movement on scroll.
- **Easing**: ease-out or custom cubic-bezier; durations ~0.3–0.5s for most.
