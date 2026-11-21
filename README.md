# The Bentley Black Studio — first-pass visual redesign

This is a local review package built from the supplied standalone TSX implementation. It preserves the existing pages, navigation, coaching content, booking configuration structure, and inquiry pathway.

## Preview locally

```sh
npm install
npm run dev
```

Open the Local URL printed by Vite. To build static files, run `npm run build`.

## Review notes

- The transparent supplied wordmark and microphone artwork are in `public/assets/`. The microphone artwork is cropped to its nontransparent bounds for legible placement; its color and shape are unchanged.
- The design uses warm ivory, plum, charcoal, and restrained gold, with the supplied stage, studio, and youth performance photography.
- The homepage hero shows Bentley's full stage stance. The adult pathway shows Bentley and his client together with the award. The vocal image is framed from the singer's face, and the homepage dance section uses the young performers with fans.
- Coaching is one page with all three disciplines. Homepage links jump to the matching section, and the header and footer link directly to this page. Former discipline URLs redirect to their sections on the single page.
- The coaching page uses the piano duet, updated Beauty and the Beast photo, and Bentley ensemble photo. The homepage Acting section and About gallery use the Bentley ensemble photo too.
- The About page now has performance photographs in the biography as well as the gallery. Photo captions avoid attributing images to specific productions without confirmation.
- The Ostrander Award reference is removed from the visible gallery pending confirmation.
- Cal.com and Formspree remain unconfigured. Existing consultation and inquiry routes are retained for later integration. Social profile links need verified destinations.

This is a design review, not a launch package or deployment.
