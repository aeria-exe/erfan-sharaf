/* Site content: every text and every photo on the site lives here.
   Edit it with the editor (Edit site.bat), or by hand in any text editor.
   Images go in the img folder; refer to them as "img/file-name.jpg".
   In texts, *word* becomes italic. */
window.SITE = {
  "name": "Erfan Sharaf",
  "nav": { "index": "Index", "selected": "Selected", "studies": "Studies", "series": "KKK", "erfan": "Erfan", "about": "About", "contact": "Contact" },

  "hero": {
    "image": "img/erfan-hero-red.jpg",
    "mask": "img/erfan-hero-red-mask.png",
    "alt": "Erfan Sharaf seated in a swivel chair, cap and glasses, hand at his chin",
    "role": "Photographer & visual artist",
    "place": "Shiraz, Iran",
    "hint": "Move closer"
  },

  "index": {
    "title": "Index of works",
    "note": "Editions available",
    "works": [
      { "image": "img/iron-and-ash.jpg", "ratio": "1200/1800", "mono": true, "year": "2021", "title": "Iron & Ash",
        "caption": "*Iron & Ash*, 2021 — silk print, 100 × 70 cm, edition of 3",
        "alt": "An old man in profile with a cigar, black and white, plain light backdrop",
        "specs": [["Edition", "1 / 3"], ["Size", "100 × 70 cm"], ["Paper", "Silk, professional print"], ["Signed", "On the back"], ["Price", "140,000,000 Toman · $790"]] },
      { "image": "img/ritual-of-the-forbidden.jpg", "ratio": "946/1426", "mono": false, "year": "2025", "title": "Ritual of the Forbidden",
        "caption": "*Ritual of the Forbidden*, 2025 — silk print, 50 × 70 cm, edition of 5",
        "alt": "A figure in a chrome mask, the whole frame flooded red, a trail of light behind the head",
        "specs": [["Edition", "1 / 5"], ["Size", "50 × 70 cm"], ["Paper", "Silk, professional print"], ["Signed", "On the back"], ["Price", "57,000,000 Toman · $330"]] },
      { "image": "img/work-unseen-still.jpg", "ratio": "756/1050", "mono": true, "year": "2025", "title": "Unseen, Still",
        "caption": "*Unseen, Still*, 2025 — C-print, 100 × 70 cm. Present, yet peripheral. A subculture that persists, even when unseen.",
        "alt": "A man in profile wearing a respirator mask, his face burned white by light against black",
        "specs": [["Medium", "C-print"], ["Size", "100 × 70 cm"], ["Edition", "On request"]] },
      { "image": "img/work-withheld.jpg", "ratio": "563/800", "mono": true, "year": "Diptych · I", "title": "Withheld",
        "caption": "*Withheld* — C-print, 100 × 70 cm. First of a pair with *The Other Within*.",
        "alt": "A woman in a black turtleneck, eyes closed, both hands pressed over her face",
        "specs": [["Medium", "C-print"], ["Size", "100 × 70 cm"], ["Edition", "On request"]] },
      { "image": "img/work-the-other-within.jpg", "ratio": "563/798", "mono": true, "year": "Diptych · II", "title": "The Other Within",
        "caption": "*The Other Within* — C-print, 100 × 70 cm. Second of a pair with *Withheld*.",
        "alt": "The same woman laughing behind her fingers",
        "specs": [["Medium", "C-print"], ["Size", "100 × 70 cm"], ["Edition", "On request"]] },
      { "image": "img/untitled-ascent.jpg", "ratio": "1260/1800", "mono": true, "year": "Iron & Ash series", "title": "Iron & Ash, II",
        "caption": "*Iron & Ash, II* — silk print, a companion to *Iron & Ash*.",
        "alt": "The same old man in profile, face turned up to the light, grey backdrop",
        "specs": [["Edition", "On request"], ["Signed", "On the back"]] }
    ]
  },

  "selected": {
    "title": "Selected works",
    "help": "Scroll or drag to turn",
    "works": [
      { "image": "img/sel-01.jpg", "mono": true, "year": "Photograph", "title": "Nº 01", "caption": "Erfan Sharaf — photograph.", "alt": "A woman in a leather jacket in profile, a cigarette between her lips", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-02.jpg", "mono": false, "year": "Photograph", "title": "Nº 02", "caption": "Erfan Sharaf — photograph.", "alt": "A woman in black leather turning back over her shoulder, the frame flooded red", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-03.jpg", "mono": true, "year": "Photograph", "title": "Nº 03", "caption": "Erfan Sharaf — photograph.", "alt": "The same woman standing in profile against a pale ground, long braids down her back", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-04.jpg", "mono": true, "year": "Photograph", "title": "Nº 04", "caption": "Erfan Sharaf — photograph.", "alt": "A figure dissolving in a long exposure, hair streaking down", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-05.jpg", "mono": true, "year": "Photograph", "title": "Nº 05", "caption": "Erfan Sharaf — photograph.", "alt": "A tattooed man bent forward, pulling his shirt over his head", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-06.jpg", "mono": false, "year": "Photograph", "title": "Nº 06", "caption": "Erfan Sharaf — photograph.", "alt": "An inverted figure lying in grass, the head twisted into a spiral", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-07.jpg", "mono": false, "year": "Photograph", "title": "Nº 07", "caption": "Erfan Sharaf — photograph.", "alt": "A woman in a fur hat looking down, warm low light", "specs": [["Edition", "On request"]] },
      { "image": "img/sel-08.jpg", "mono": false, "year": "Photograph", "title": "Nº 08", "caption": "Erfan Sharaf — photograph.", "alt": "A woman with curly hair and a spiked mask, in red light", "specs": [["Edition", "On request"]] }
    ]
  },

  "studies": {
    "title": "Studies",
    "note": "Touch them",
    "intro": "Three photographs taken apart and put back together in space. Move and click; nothing here can break.",
    "walk": { "name": "Walk", "hint": "Move over it · the frames walk", "frames": ["img/study-walk-1.jpg", "img/study-walk-2.jpg", "img/study-walk-3.jpg", "img/study-walk-4.jpg"] },
    "flood": { "name": "Flood", "hint": "Click · one colour floods the frame", "image": "img/study-flower.jpg" },
    "lens": { "name": "Lens", "hint": "Move the lens · click to widen it", "image": "img/study-lens.jpg" }
  },

  "series": {
    "eyebrow": "Series",
    "note": "Five images · sketches and finals",
    "title": "KKK",
    "bio": ["Three figures in an empty, overcast land, crowned with pointed black forms.", "It began as an ink sketch, then became a series of images."],
    "cta": "Enter the series",
    "figures": ["img/kkk-2-cut.webp", "img/kkk-1-cut.webp", "img/kkk-3-cut.webp"],
    "sketch": "img/kkk-sketch-a.jpg",
    "sketchPaper": "img/kkk-sketch-a.jpg",
    "finals": ["img/kkk-1.jpg", "img/kkk-2.jpg", "img/kkk-3.jpg"]
  },

  "about": {
    "title": "About",
    "statement": "Strip the noise, keep the form. Erfan Sharaf removes the everyday until only the sculptural essence of a subject is left, so that a single profile becomes a *monument.*",
    "studioImage": "img/erfan-studio.jpg",
    "studioRatio": "960/1280",
    "studioAlt": "Erfan Sharaf in the studio between two large softboxes, seated, holding a sculptural prop",
    "studioCaption": "In the studio, Shiraz",
    "cta": "Erfan Sharaf, in pictures",
    "bio": "His photographs sit between appearance and inner reality: one subject, a seamless ground, a profile held in silence. Most of the work is black and white with deep blacks and paper-white highlights. When colour arrives, it floods the whole frame."
  },

  "portraits": [
    { "image": "img/portrait-mirror.jpg", "note": "Self-portrait in a round mirror", "mono": false },
    { "image": "img/erfan-portrait-hd.jpg", "note": "Profile, looking up", "mono": true },
    { "image": "img/portrait-cube.jpg", "note": "On the cube", "mono": false },
    { "image": "img/portrait-jacket.jpg", "note": "Patterned jacket", "mono": true },
    { "image": "img/portrait-work.jpg", "note": "At work", "mono": false }
  ],

  "recognition": {
    "title": "Recognition",
    "items": [["35AWARDS", "International photography award"], ["Sina Awards", "Photography"], ["Art Limited", "Featured artist"]],
    "exhibitionTitle": "Exhibition",
    "exhibitionNote": "2025",
    "exhibitions": [["Appreciation", "to Duran Art Project · HS Art Gallery · 12.03 – 26.04.2025"]]
  },

  "contact": {
    "title": "Contact & collect",
    "handle": "@erfansharafn",
    "url": "https://www.instagram.com/erfansharafn/",
    "text": "Every print is a numbered edition on silk paper, signed on the back. To ask about a work, its availability or a commission, send a message on Instagram."
  },

  "fonts": {
    "display": { "name": "system" },
    "text": { "name": "system" },
    "serif": { "name": "system" },
    "displayScale": 1,
    "displayWeight": 0
  },

  "footer": { "left": "© Erfan Sharaf", "right": "Shiraz" }
};
