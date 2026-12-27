# Tie-down block

[← All accessories](../README.md)

![Two tie-down blocks, in orange, fitted to neighbouring cutouts on one side of the cart's rim](../media/tie-down-block-assembled.png)

A strap point for holding down an oversize load such as branches. The key drops into a cutout. The head on top rests on the rim either side of the cutout and has two holes through it, across the rim, for a rope or hook. For flat strap webbing, the [STL generator](https://macropin.github.io/gorillacart/#tie-down-block?openings=2) can give it one or two horizontal slits instead.

## What to print

One block per cutout, as many as you need. The render shows two. Source: [src/tie-down-block.brep.ts](../src/tie-down-block.brep.ts).

## Printing

Print it lying on one broad face. Both faces are flat apart from the registration pocket in the key, whose 45° sides close in over the bed, so the holes or slits print upright and nothing needs support. The key's 1 mm chamfered edges rise from the bed at 45°. Lying down, the layers also run the length of the key, which is stronger when a strap pulls sideways on the head.

## Fitting

The block is held in by friction fit alone. Pinning or bolting it would mean drilling the cart, but in use that isn't needed: run the strap through one hole and down to the cart to pull the block into its cutout, and through the other to tie down the load. With slits, pass a strap through one, or weave it through both.

The head is flush with the key across the rim, so it doesn't overhang the rim's inner or outer edge.

### Bolting it to a post

With the side extension kit fitted, bolt the key to the inside of a post, for a strap point above the raised walls. The other [stacking accessories](side-extension-kit.md#stacking-accessories) go on the outside; this one goes in the cart, with the load.

Turn the block so its counterbores face into the cart, and hold it against the post's inside face with its bottom 5 mm above the rim, so the holes line up. Push two M5 × 45 cap screws through from inside, and put a washer and nut on each outside the post. With an accessory on the outside of the post too, use M5 × 55, with the nuts in its counterbores. The boss is on the post's other face, so the bolts alone line the block up.

The post stands right beside the key, so the block needs a stand to lift its holes or slits over the post's top. Without one, the post blocks them. A bolted-on key starts 5 mm up the post, so the head clears the top once `standHeight`, **Height above the rim** in the [STL generator](https://macropin.github.io/gorillacart/#tie-down-block?standHeight=85), is at least the post's extension less 68.5 mm:

| Extension | Least stand height | Suggested |
|---|---|---|
| 150 mm, the kit's default | 81.5 mm | 85 mm, 3.5 mm clear of the post's top |
| Any | Extension − 68.5 mm | A few mm more |

The default is no stand, for a cutout, so print a separate block for a post. An accessory on the outside of the post can stand taller than the block: the post's thickness leaves 19.2 mm between them for the strap.

A strap pulls harder on the key the higher the head stands. The block hasn't been load-tested on a stand, so keep it to light loads.

Or print it as one part with a post or the bladed tool holder, with no bolts: see [One-piece stack](one-piece-stack.md). It goes inside the cart there too, but stands off the post instead of over it, so it sits lower.

## Dimensions

![The tie-down block: a key with a trapezoid head on top, pierced by two strap holes](../media/tie-down-block.png)

| | |
|---|---|
| Insert | 19.2 × 51.0 mm key, bottom 63.5 mm into the cutout |
| Head | Trapezoid standing on the rim: 72 mm along the rim at the base, 56 mm at the top, 40 mm high; top corners rounded at 6 mm |
| Stand | None by default, so the head rests on the rim. Up to 185 mm of the key's section between the rim and the head, to [bolt it to a post](#bolting-it-to-a-post) |
| Shoulders | 10.5 mm of the head's base overhangs the cutout at each end and rests on the rim |
| Thickness | 19.2 mm across the rim, flush with the key on both faces |
| Holes | Two Ø20 mm through the head across the rim, 28 mm apart, centred 20 mm above the rim |
| Material around the holes | 8 mm between them, 7.7 mm to each sloping end (measured square to the slope), 10 mm above and 10 mm below to the rim |
| Slits, in place of the holes | One or two through the head across the rim, each a 28 × 6 mm stadium long along the rim, for 25 mm webbing. A single slit is centred 20 mm above the rim; a pair sits either side of that, 8 mm of head between them. Set with `openings` in the source, or in the STL generator |
| Edges | 1 mm chamfer on every edge of both broad faces above the rim, hole and slit mouths included, so straps don't wear on a sharp edge |
| Bolt holes | Two Ø5.5 mm through the key across the rim, on its centreline, 15 and 45 mm above its bottom. A Ø9.5 × 5.5 mm counterbore on one face for the cap heads. Teardrops, pointing up, though printed flat they stand upright |
| Registration pockets | One in each broad face of the key, around the bolt holes: 18.3 × 52.3 mm at the face, 3.3 mm deep with 45° sides, centred 30 mm above the bottom of the key. Either drops over a [mounting plate's boss](mounting-plate.md#bolting-an-accessory-to-it). On a post, the block goes on the other side from the boss |
| Overall | 19.2 (X) × 72 (Y) × 103.5 (Z) mm; head top 40 mm above the rim |
