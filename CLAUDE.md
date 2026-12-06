# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Next.js as a JAM stack application. Content is pre-rendered and served as static HTML via Netlify CDN.

**Tech Stack:**
- Next.js with static export (`output: "export"`)
- React with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- MDX for content rendering with YAML frontmatter
- Netlify for hosting and deployment

## Development Commands

```bash
# Development server (localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

**Working Directory:** All commands should be run from `/src/` directory.

## Architecture

### Content Management System
- **YAML + MDX Pipeline**: Custom loader (`src/Content/loader.tsx`) parses YAML frontmatter and serializes MDX content
- **Directory Structure**: 
  - `/content/blog/` - Blog posts with metadata (title, slug, date, categories, featuredImage)
  - `/content/projects/` - Project case studies with rich metadata (client, projectUrl, color, contributions)
  - `/content/pages/` - Static pages
- **Test/scratch content (`*.test.md`)**: Any content file ending in `.test.md` is treated as test/scratch content. `MDLoadDir` (`src/Content/loader.tsx`) skips these files unless the `INCLUDE_TEST_MD` env var is set, so they never ship to production builds. The `dev` script sets `INCLUDE_TEST_MD=true`, so they render on the local dev server but are excluded from `npm run build`. Use this for diagram/component experiments you want to keep in the repo without publishing.
- **Custom MDX Components**: Supports embedded JSX in Markdown:
  - `<NPM id="package-name" />` - Styled package cards
  - `<YouTube id="video-id" />` - Video embeds
  - `<Gist id="gist-id" />` - GitHub Gist iframes (renders via `/gist/?gist={id}`)
  - `<IFrame>`, `<Img>` with dialog slider integration
  - `<Carousel images={[{ src, alt }]} caption="..." height={420} />` - Horizontal scroll-snap image strip (arrows, dots, active-slide caption). Images stay in the DOM, so clicks open the shared lightbox. Use it for sets of like images (marker cards, phone screenshots, wireframe pages) instead of stacking `<Img>`s.
  - `<Mermaid chart="..." title="..." />` - Inline diagram (any mermaid syntax)
  - `<UserJourney title="..." actor="..." sections={[...]} />` - Mermaid-based simple journey diagram
  - `<UserJourneyMap persona={...} expectations={[...]} phases={[...]} />` - Rich custom journey map with persona card, phase columns, and SVG sentiment chart
  - Fenced ` ```mermaid ` blocks — intercepted by `Pre.tsx`, rendered as diagrams

### Diagram System (Mermaid)
- **Library**: `mermaid` (client-side only, dynamically imported in `useEffect`)
- **Core renderer**: `src/Content/render-blocks/MermaidDiagram.tsx` — handles SSR safety, theming, viewBox clipping
- **Theming**: `base` theme with slate palette (light) and zinc palette (dark); re-renders on theme toggle
- **ViewBox clipping**: `getBBox()` trims dead vertical space after render (important for journey/gantt diagrams)
- **Sizing**: after clipping, the SVG is capped at its *natural* size (`maxWidth = naturalWidth × scale`) and never upscaled. Diagrams taller than `MAX_HEIGHT` (560px) shrink proportionally. Upscaling a small diagram to fill the column is what renders four boxes at headline size, so don't reintroduce a bare `width: 100%`.

#### Drafting diagrams: aim for landscape-letter proportions

**Target aspect ratio ≈ 1.3 : 1 (horizontal 8.5×11).** Acceptable band is roughly
**1.1 : 1 to 1.8 : 1.** This is the single most important authoring constraint —
it governs orientation, label wrapping, and how much you put in one diagram.

Both failure modes are common and neither is obvious from the source:

| Failure | What it looks like | Cause |
|---|---|---|
| **Too tall** (< 1.1:1) | Runs past a screen height; reader loses the thread scrolling | A `TD` chain with many sequential levels |
| **Too wide** (> 1.8:1) | Shrinks to fit the column; type becomes unreadably small | An `LR` chain of many nodes, or long single-line labels |

Rules that keep a diagram in the band:

- **Count levels, not nodes.** Depth drives the aspect ratio far more than node
  count. In `TD`, keep it to **5–7 levels**; past that, merge steps or split
  into two diagrams.
- **Orientation follows semantics first, then shape.** Stacks and layers read
  `TD`; pipelines and state machines read `LR`. If the natural orientation
  overshoots the band, wrap it rather than flipping it.
- **Wrap long flows into rows** with `flowchart TB` + `direction LR` subgraphs.
  This is the main tool for fitting a 7+ step pipeline. The subgraph labels
  double as useful section headings.
- **`<br/>` makes nodes tall and narrow.** Use it to *widen* a too-tall diagram
  (fewer, wider boxes) and avoid it when a diagram is already too wide.
- **Very small diagrams (≤ 4 nodes) are fine tall** — they render at natural
  size and won't be blown up. Don't pad them out to hit a ratio.

Verify before committing. `getBBox` returns real numbers only in a browser, so
check the rendered diagram on the dev server (`npm run dev`) rather than
eyeballing the source — a definition that looks balanced as text frequently
isn't. Fenced ```mermaid blocks in `*.test.md` files are the intended scratch
pad for this (see the test-content note above); they render locally and are
excluded from `npm run build`.
- **Gallery integration**: Diagrams are included in the `DialogSlider` lightbox alongside images; clicking opens the fullscreen viewer. SVGs are serialized to data URLs at click time. `MutationObserver` in `renderer.tsx` watches for async diagram renders to keep the media list current.
- **Label resolution** (`extractDiagramLabel` in `MermaidDiagram.tsx`): caption priority is explicit `title` prop → mermaid frontmatter `title:` → inline `title` keyword → diagram type name → "Diagram"
- **Authoring patterns**:
  ```mdx
  # Fenced block (auto-detects type for caption)
  ```mermaid
  flowchart LR
    A --> B --> C
  ```

  # Direct component with explicit caption
  <Mermaid title="Auth Flow" chart={`graph TD
    A --> B`} />

  # Mermaid-based simple journey (score 1-5 per task)
  <UserJourney
    title="Onboarding"
    actor="User"
    sections={[
      { name: "Discovery", tasks: [{ label: "Finds page", score: 4 }] }
    ]}
  />

  # Rich journey map (persona + phases + SVG sentiment chart)
  <UserJourneyMap
    title="Checkout Flow"
    persona={{ name: "Alex", role: "First-time buyer", bio: "...", photo: "/img/..." }}
    expectations={["Fast checkout", "Clear pricing"]}
    phases={[
      { name: "Browse", steps: [{ id: 1, description: "Lands on PDP", sentiment: 4, quote: "Nice layout" }] },
      { name: "Purchase", steps: [{ id: 2, description: "Enters payment", sentiment: 2 }] }
    ]}
  />
  ```
- **`UserJourneyMap` props**: `title?` (string), `persona` (`{ name, role, bio, photo? }`), `expectations` (string[]), `phases` (`{ name, steps: { id, description, sentiment (1–5), quote? }[] }[]`)
- **Sentiment chart colors**: teal (avg ≥ 3.75), slate (2.75–3.75), red (< 2.75); quote callouts above/below the data point based on sentiment

### State Management Patterns
- **No External Libraries**: Uses React built-in state with specific patterns
- **Custom Hooks**: `useTheme`, `useIsRefVisible`, `useIsMobile`, `useIsScrollPastY`
- **Event-Driven**: PostMessage API, IntersectionObserver, MediaQuery listeners
- **Media Gallery System**: Auto-generated lightbox from MDX `<img>` tags and mermaid diagrams with swipe navigation; `MutationObserver` in `MDRenderer` keeps the list current as async content renders

### GitHub API Integration
- **Build-Time Fetching**: GraphQL API in `getStaticProps` for pinned repositories
- **Data Shape**: Repository metadata, language breakdown with percentages, custom OpenGraph images
- **Dynamic Layout**: Grid adapts based on `usesCustomOpenGraphImage` boolean

### Animation System
- **Tailwind Custom Animations**: Defined in `tailwind.config.ts` (featureSliderInKF, etc.)
- **Swipe Gestures**: `react-swipeable` for touch/mouse interaction
- **Framer Motion**: Page transitions and component animations
- **Image Preloading**: Feature slider preloads all images before display

### Styling Architecture
- **Tailwind + Custom CSS**: Dark mode via `class` strategy, prose styling with typography plugin
- **Dynamic Theming**: Projects have color metadata for component theming
- **Custom Breakpoints**: `hzphone` for horizontal phone layouts
- **Container Queries**: Support via `@tailwindcss/container-queries`

### Type System
- **Strict TypeScript**: Full type safety with custom MDX document interfaces
- **Generic Content Types**: `MDXDocument<T>` supports typed frontmatter
- **Key Interfaces**: `FeatureProjectData`, `Blog`, content loaders

## Development Workflow

### Adding New Content
- **Blog Posts**: Create `.md` file in `/content/blog/` with YAML frontmatter (title, slug, description, featuredImage, date, categories)
- **Home page post selection** (`src/util/selectHomepageBlogs.ts`): the home page shows 3 posts. Plain recency lets a burst of related posts take every slot, so two optional frontmatter keys control it:
  - `series: <name>` — posts sharing a name collapse into **one** home-page slot, represented by the series' newest entry. They all still appear at `/blog`.
  - `seriesLead: true` — represent the series with this post instead of the newest one (use for the pillar post).
  - `homepage: false` — keep a post off the home page entirely.
- **Projects**: Create `.md` file in `/content/projects/` with project metadata (client, projectUrl, color, contributions array)
- **Custom Components**: Add to `/src/Content/render-blocks/` and import in `renderer.tsx`

### Component Patterns
- **Theme Support**: Import `useTheme` hook, destructure `{ isDark }`, use `dark:` Tailwind classes
- **Responsive Design**: Use `useIsMobile` hook for conditional rendering, `hzphone` breakpoint for horizontal mobile
- **Animation**: Framer Motion with consistent `initial/animate/exit` patterns, custom Tailwind animations for complex sequences
- **Image Handling**: Static assets live in **`src/public/`** (the Next.js public dir), served at the site root — e.g. a file at `src/public/img/foo.png` is referenced as `/img/foo.png`. ⚠️ Gotcha: the Next app root is `/src`, so the public dir is `src/public/`, **not** a `public/` folder at the repo root. Putting images in a repo-root `public/` silently fails — the build won't copy them into `out/` and they 404 in production. Images are organized by content type under `src/public/img/`; use the Next.js `Image` component with `unoptimized: true`.

### Common Utilities
- **Content Loading**: Use `MDLoadFile<T>` for single files, `MDLoadDir<T>` for directories with typed frontmatter
- **Sorting**: Blog posts sorted by date in `sortBlogs.ts`, repositories sorted by `usesCustomOpenGraphImage`
- **Gist Integration**: Render via iframe route `/gist/?gist={id}` for CSP compliance and height auto-adjustment

## Performance Considerations
- **Static Generation**: All pages pre-rendered at build time via `getStaticProps`/`getStaticPaths`
- **Image Optimization**: Disabled for static hosting, manual optimization recommended
- **Bundle Size**: No external state management, minimal dependencies, tree-shaking enabled
- **Loading States**: Image preloading in sliders, progressive enhancement patterns

## Deployment

- **Static Export**: Builds to `/out/` directory as static files
- **Netlify Configuration**: `netlify.toml` with Next.js plugin and legacy redirects
- **Post-Build**: Automatic sitemap generation via `next-sitemap`
- **Environment**: No server-side dependencies, pure static hosting