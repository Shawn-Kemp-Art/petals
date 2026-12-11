# Petals

A generator for layered paper mandalas, cut on a laser and stacked by hand.

Each ring of petals sits one layer deeper than the ring outside it. A layer's opening is the flower's silhouette out to the ring inside it, so the inner rings cover the base of the outer ones, the way petals overlap in a drawn mandala. The petals carry ornament (nested arches, fans, rows of dots, split leaves) cut through to the colors underneath, and the center steps down in rays and dots to the back layer.

## Settings

| Setting | Query | What it does |
|---|---|---|
| Petals in the first ring | `pt` | 5 to 16. Outer rings double the count when the petals get too wide |
| Petal shape | `ps` | `round`, `pointed`, `onion`, or `mixed` (a shape per ring) |
| Center size | | 12 to 30, as a percent of the flower's radius |
| Line thickness | `lt` | Paper left between cuts, in hundredths of an inch |
| Ornament | `rv` | `full`, or `half`: one side shows only the bare petals |

Layers (`l`), palettes, size, mat, frame color and aspect ratio work as in the other generators (`c`, `c1` to `c3`, `s`, `aspect`).

Every layer is cut island-free: cuts are merged before they are made, and any paper they would enclose is cut away with them. Holes under 2mm² or thinner than 0.5mm are left out.

Press **?** in the browser for shortcut keys.
