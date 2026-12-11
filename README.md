# Petals

A generator for layered paper mandalas, cut on a laser and stacked by hand.

Each ring of petals sits one layer deeper than the ring outside it. A layer's opening is the flower's silhouette out to the ring inside it, so the inner rings cover the base of the outer ones, the way petals overlap in a drawn mandala. The petals carry ornament (nested arches, fans, rows of dots, split leaves, petals inside petals, crosshatch, teardrops, and scalloped edges) cut through to the colors underneath, and the center steps down in rays and dots to the back layer.

## Settings

| Setting | Query | What it does |
|---|---|---|
| Petals in the first ring | `pt` | 5 to 16. Outer rings double the count when the petals get too wide |
| Petal shape | `ps` | `round`, `pointed`, `onion`, or `mixed` (a shape per ring) |
| Center size | `cs` | 12 to 30, as a percent of the flower's radius |
| Line thickness | `lt` | Paper left between cuts, in hundredths of an inch |
| Ornament | `rv` | `full`, or `half`: one side shows only the bare petals |
| Flower size | `bl` | `contain` (the whole flower inside the frame), `fill` (out to the frame, tips trimmed on the short sides), or `crop` (big enough that the frame cuts it off and the corners fill in) |
| Twist | `tw` | 0 to 15 degrees a ring. Each ring turns that much further than the last, so the petals sweep in a spiral |
| Placement | `pc` | `center`, `low`, or `side`. Off center, the flower is cropped by the frame like a close-up of a bloom |
| Accent ring | `ac` | `none` or `ring`: one ring of the flower takes a color of its own from the chosen palettes |
| Corner flowers | `cn` | `yes` or `no`. A quarter flower in each corner of the frame, wherever the main flower leaves room. Never with `crop` |

Layers (`l`, 6 to 24), palettes, size, mat, frame color and aspect ratio work as in the other generators (`c`, `c1` to `c3`, `s`, `aspect`).

With many layers the flower adds rings while they stay wide enough to carve, then widens the center so it steps down through every remaining layer; no layer is left blank. For testing, `or` forces one ornament on every ring (`arch`, `fan`, `dots`, `vein`, `archfan`, `nest`, `lattice`, `drops`, `scallop`).

Every layer is cut island-free: cuts are merged before they are made, and any paper they would enclose is cut away with them. Cuts are smoothed by a quarter millimeter, so no part of one is narrower than 0.5mm, and openings under 2mm² are left out. A cut that comes within a line's width of the frame is carried out to it, so no thin strip of paper is left along the inside of the frame.

Press **?** in the browser for shortcut keys.
