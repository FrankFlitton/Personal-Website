---
title: ARPELEUM
slug: arpeleum-ar-dinosaur-exhibits
featured: false
description: Augmented reality exhibits that bring a museum's dinosaur skeletons back to life.
featuredImage: /img/projects/arpeleum/featured.jpg
client: University of Waterloo Earth Sciences Museum
clientUrl: https://uwaterloo.ca/earth-sciences-museum/
projectUrl: https://uwaterloo.ca/earth-sciences-museum/
cta: Visit the Museum
color: "#2e7d32"
category: AR / Museum Exhibit
contributions:
  - UX Research
  - UX Design
  - Visual Design
  - Kiosk Wireframes
  - Unity3D
  - C#
  - Vuforia
  - Microsoft Kinect
longDescription: |
  ARPELEUM was a suite of augmented reality exhibits for the University of Waterloo's Earth Sciences Museum, funded through the museum's partnership with Equitable Life of Canada.

  The flagship piece is an AR dinosaur puzzle kiosk: visitors use physical cards to find, move and align a dinosaur's bones in 3D, and as each piece snaps into place the screen teaches them something new about the animal.

  I worked on it part-time from September 2015 to September 2017 as the AR UX Designer, owning visual design and user experience across the exhibits and building UI features in Unity3D, C# and JavaScript.
---

<Img src="/img/projects/arpeleum/kiosk-prototype.jpg" alt="The puzzle kiosk prototype: sliding a marker card on the table moves its bone in the live camera view on screen." />

## The problem

The museum's dinosaur pit is full of real skeletons, but a skeleton behind
glass asks a lot of a ten-year-old's imagination. The museum wanted
experiences that:

- Engage students from grade 4 through high school with the fossils on display
- Complement classroom curricula and existing Waterloo Science outreach
- Work for a walk-up audience with no instructions and no staff nearby

The funding came through the museum's partnership with Equitable Life of
Canada, which set out to build 3D, AR and VR exhibits that reach students both
inside the museum and beyond its walls.

{/* TODO: confirm the Equitable Life partnership figure (five years, $200,000)
against the original UWaterloo article before adding it here. */}

## My role

I joined as the AR UX Designer, working part-time for two years alongside a
small team. I owned the visual design and user experience across the exhibits
and built UI features in Unity3D, C# and JavaScript.

## What we built

### 1. Puzzle Pit: the AR dinosaur puzzle

The ARPELEUM kiosk, branded Puzzle Pit on the gallery floor. Printed AR cards
act as physical controllers: each card carries one piece of the skeleton, and
moving the card moves the piece in 3D.

- Visitors move and align each body part by sliding cards around the table.
- Educational facts appear as pieces are placed correctly.
- A hologram projected above the kiosk works as the attract loop, drawing
  people in from across the gallery.
- A Kinect trigger detects when someone walks up and starts the experience.

<Img src="/img/projects/arpeleum/installed-dinosaur-room.jpg" alt="Puzzle Pit installed in the museum's dinosaur room, beside the Albertosaurus skeleton." />

<Img src="/img/projects/arpeleum/kiosk-render.jpg" alt="The concept renders it started from: a screen and card table, with a pyramid hologram projector mounted on top." />

The cards are the interface, so they had to work twice: as bold, collectible
objects a kid wants to pick up, and as high-contrast targets the camera can
track under gallery lighting. Each one pairs a fossil with its own colour and
border pattern, so a visitor can tell them apart at a glance.

<Img src="/img/projects/arpeleum/marker-cards.jpg" alt="The five puzzle marker cards." />

<Carousel
  caption="Puzzle markers"
  height={360}
  images={[
    { src: "/img/projects/arpeleum/marker-triceratops.jpg", alt: "Triceratops" },
    { src: "/img/projects/arpeleum/marker-trex-red.jpg", alt: "Tyrannosaurus rex" },
    { src: "/img/projects/arpeleum/marker-parasaurolophus.jpg", alt: "Parasaurolophus" },
    { src: "/img/projects/arpeleum/marker-trex-purple.jpg", alt: "Dinosaur skull and ribs" },
    { src: "/img/projects/arpeleum/marker-ammonite.jpg", alt: "Ammonite" },
  ]}
/>

{/* TODO: confirm the species on the purple marker. */}

<Carousel
  caption="Play-testing"
  height={400}
  images={[
    { src: "/img/projects/arpeleum/puzzle-prototype.jpg", alt: "Five cards on the table assemble a full Triceratops on screen." },
    { src: "/img/projects/arpeleum/puzzle-in-play.jpg", alt: "Each card drives one piece of the skeleton." },
    { src: "/img/projects/arpeleum/testing-in-museum.jpg", alt: "Testing the build in the museum, beside the real skeletons." },
  ]}
/>

### 2. AR Dinosaur Viewer (iOS and Android)

Point a phone at the printed marker and a 3D dinosaur stands up on the page,
alongside its size, weight, diet and age. Tap to snap a photo and share it.
Every dinosaur in the app can be found in the museum itself.

{/* TODO: the store screenshots say "5 different dinosaurs" but the marker
sheet lists three. Confirm the count before adding it back. */}

<Carousel
  caption="AR Dino Viewer"
  height={520}
  images={[
    { src: "/img/projects/arpeleum/viewer-store-1.jpg", alt: "Pick a dinosaur and read about it." },
    { src: "/img/projects/arpeleum/viewer-store-2.jpg", alt: "Point the camera at the marker and the dinosaur comes to life." },
    { src: "/img/projects/arpeleum/viewer-store-3.jpg", alt: "Share the photo with #UWPuzzlePit." },
    { src: "/img/projects/arpeleum/viewer-marker.jpg", alt: "The printable marker, which doubles as a fact sheet." },
  ]}
/>

### 3. Water Cycle app (iOS and Android)

The same toolkit applied to a second curriculum topic: a floating low-poly
island where students tap through each stage of the water cycle.

<Img src="/img/projects/arpeleum/water-cycle-island.jpg" alt="The Water Cycle app: a low-poly floating island with tappable info points on the lake, mountain, clouds and groundwater." framed />

## Process

### Research before pixels

User stories, journey maps, and brainstorming with "thinking hats" came before
any digital design.

### A visual language for kids

The style boards set a fun, illustrative direction: detailed line work against
paper, thick strokes, heavy shapes, and one or two colours plus paper. That
language carried straight onto the puzzle cards, the viewer marker and the
Puzzle Pit branding.

<Img src="/img/projects/arpeleum/puzzle-pit-banner.jpg" alt="Puzzle Pit banner artwork." />

### Wireframing a screen with no touchscreen

The kiosk has a screen and a card table, and nothing else. The wireframes pair
the two for every state: an attract loop that says "pick up a card to start", a
dinosaur picker driven by printed buttons on the table (covering a button with
your hand "presses" it), and the puzzle itself, where each piece follows its
card through XYZ space.

<Carousel
  caption="Kiosk wireframes"
  height={560}
  images={[
    { src: "/img/projects/arpeleum/kiosk-wireframe-1.jpg", alt: "Attract loop: pick up a card to start." },
    { src: "/img/projects/arpeleum/kiosk-wireframe-2.jpg", alt: "Select your dino, using hand-covered buttons printed on the table." },
    { src: "/img/projects/arpeleum/kiosk-wireframe-4.jpg", alt: "Each puzzle piece follows its card across the table." },
  ]}
/>

### Prototype in cardboard, test early and often

- Paper prototypes and storyboards mapped the puzzle flow.
- A cardboard kiosk was tested against a 4.6 ft user, the height of a typical
  young visitor.
- The hologram was tested with an acrylic pyramid before committing to the
  kiosk design.
- 3D printing gave quick physical prototypes of parts.
- Low-cost 360 degree imaging produced 3D scans of real specimens.

<Carousel
  caption="Prototyping"
  height={400}
  images={[
    { src: "/img/projects/arpeleum/cardboard-prototype.jpg", alt: "Building the cardboard kiosk." },
    { src: "/img/projects/arpeleum/user-4ft6.jpg", alt: "The 4.6 ft cardboard user, the height of a typical young visitor." },
    { src: "/img/projects/arpeleum/hologram-test.jpg", alt: "Testing the pyramid hologram." },
    { src: "/img/projects/arpeleum/printing-3d.jpg", alt: "A 3D-printed monitor mount." },
    { src: "/img/projects/arpeleum/scanning-360.jpg", alt: "Low-cost 360 degree imaging of specimens for 3D scans." },
  ]}
/>

### Designing around the camera

Markers were tested against camera quality, marker size, level of detail and
gallery lighting, then revised until tracking was reliable in the actual space.

## Outcome

- Shipped an AR puzzle kiosk, an AR dinosaur viewer and a water cycle app.
- Puzzle Pit was installed in the museum's dinosaur room, beside the
  Albertosaurus, and appears in the museum's
  [virtual tour](https://storage.net-fs.com/hosting/6282594/0/).
- In 2017 the codebase and assets were handed to a new student team at the
  museum.

{/* TODO (open questions from the handoff):
- Co-presented talk with Sam Qorbani: confirm before adding back.
- App store release: did the Viewer and Water Cycle apps ship to the App Store
  and Google Play? Store screenshot sets exist in Drive, but that isn't proof.
- Proof points: visitor numbers, install dates, school group counts, quotes.
- "What I'd do differently" section from the post-mortem. */}

## Team

| Name | Role |
| --- | --- |
| Corina McDonald | Museum Curator |
| H. Sam Qorbani | Project Manager, 3D Modeler |
| Nick Fagan | Developer |
| Frank Flitton | Design, UX |
| Eric Bender | Development Co-op |
| Allysa Misola | Intern |
| Ana Flitton | Intern |

Supported by Equitable Life of Canada.
