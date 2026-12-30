# Component and motion system

This project uses a custom, source-owned component layer. It draws selectively from the following component ecosystems; components are adapted to the Anushri design system rather than pasted unchanged as unrelated demos.

- **React Bits:** SplitText-style word reveals and interactive presentation patterns.
- **Magic UI:** NumberTicker-style impact statistics.
- **Aceternity UI:** restrained hover-border and image-depth interaction patterns.
- **Motion Primitives:** viewport reveal and reusable motion transitions.
- **Cult UI:** refined action-button micro-interaction patterns.
- **shadcn/ui:** composable interface conventions and accessible control patterns.

Runtime animation is handled primarily by Motion for React. GSAP is used for the intro's one-time cinematic entrance sequence. React Three Fiber renders a small, brand-specific 3D open-book/flame crest on the intro; it is not used as a decorative background across every section.

The project intentionally avoids loading six different component frameworks at runtime. The registries are source collections, so selected patterns are locally owned and customised. This reduces dependency duplication and keeps visual consistency.

## Visual principles

- Real photography leads; 3D is a restrained accent.
- Avoid generic gradient blobs, floating cubes, random particles and sci-fi visual language.
- No fabricated Trust activities or portraits.
- Demo photos are labelled as illustrative and must be replaced by authorised Trust photography.
- Respect the operating system's reduced-motion preference; use transform/opacity for motion where practical.
- Every major image needs meaningful alt text and an identified source/licence record.

## Current sources

- React Bits: https://www.reactbits.dev/
- Magic UI: https://magicui.design/
- Aceternity UI: https://ui.aceternity.com/
- Motion Primitives: https://motion-primitives.com/
- Cult UI: https://www.cult-ui.com/
- shadcn/ui: https://ui.shadcn.com/
- Motion: https://motion.dev/
- React Three Fiber: https://r3f.docs.pmnd.rs/
