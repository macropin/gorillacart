# One-piece stack

[← All accessories](../README.md)

![The tool battery holder printed onto the bladed tool holder as one part, in orange, standing in a cutout on one side of the cart's rim](../media/one-piece-stack-assembled.png)

Two accessories in one cutout, or accessories on a side extension post, printed together as a single part. It does the job of a [bolted stack](side-extension-kit.md#stacking-accessories) with no bolts, nuts or stack locators.

It's optional. The separate accessories haven't changed, and still bolt together. Print one piece if the stack will stay as it is, and bolt if you want to swap parts around: a one-piece stack doesn't come apart, and if one part of it breaks you reprint the lot.

## What to print

Pick two things in the [STL generator](https://macropin.github.io/gorillacart/#one-piece-stack), or set them in [src/one-piece-stack.brep.ts](../src/one-piece-stack.brep.ts):

| Setting | Options |
| --- | --- |
| **Accessory** (`accessory`) | On the outside: battery holder (0, the default), pole tool holder (1) or bladed tool holder (2). On the inside, in the cart: tie-down block (3) |
| **Printed onto** (`onto`) | The bladed tool holder (0, the default), whose key drops into a cutout. A side extension post (1). Or both (2): the post with the bladed tool holder on its outside face, and the accessory outside that, or the tie-down block on the post's inside face |

Every combination builds. The settings of each part in the stack then appear below, the same ones as on its own page: the blade, the pole and its clip, the strap openings.

**On a post**, the stack replaces one of the kit's eight posts. Set its extension height, lean and groove width to match the rest of your kit, or the panels won't fit.

**To carry a pole**, print two the same, for neighbouring cutouts or posts. The clip stands further out than on a plain pole tool holder, so the two don't line up as a pair.

`make export` writes the default stack to `out/one-piece-stack/`, and the battery holder on the bladed tool holder on a post to `out/one-piece-stack-post/`.

The bladed tool holder is the only accessory another can go outside: a battery covers its holder's face, and the pole's clip needs clear space either side. The tie-down block goes on the other side, inside the cart with the load it holds down. The [mounting plate](mounting-plate.md) isn't included.

## Printing

| Accessory | How to print it |
| --- | --- |
| Battery or bladed tool | Standing on the bottom of the key, with a brim. No supports |
| Tie-down | Standing, with a brim. No supports, but the tops of the strap holes come out a little rough. Slits have a 22 mm bridge across the top |
| Pole tool, rigid clip | Standing, with a brim. No supports |
| Pole tool, compliant clip | Lying on one end face, so the spring bands bend along the layers, in PETG. No supports on the bladed tool holder. On a post, support the panel grooves: they lie across the bed, with an 8 mm bridge in the lower one and a 4 mm ledge in the upper |

A stack is taller than its parts. Check the height against your printer:

| Accessory | On the bladed tool holder | On a post | On both |
| --- | --- | --- | --- |
| Battery | 38.4 × 92 × 212.7 mm | 54.4 × 92 × 215.4 mm | 75.9 × 92 × 236.9 mm |
| Pole tool, compliant clip | 80.8 × 51 × 193.5 mm | 89.8 × 51 × 213.7 mm | 111.4 × 51 × 222.3 mm |
| Pole tool, rigid clip | 55.3 × 51 × 193.5 mm | 61.8 × 51 × 213.7 mm | 83.4 × 51 × 222.3 mm |
| Bladed tool | 38.4 × 51 × 219.7 mm | 55.1 × 51 × 222.3 mm | 76.7 × 51 × 243.9 mm |
| Tie-down | 58.4 × 72 × 193.5 mm | 69.9 × 72 × 213.7 mm | 90.1 × 72 × 222.3 mm |

## Fitting

Drop the key into a cutout with the holders outside the cart, or the tie-down block inside it. A stack on a post goes in as [the post does](side-extension-kit.md#fitting), its lean pointing out, and the panels slide down its grooves as usual.

The blade passes 8 mm behind the battery holder's back, so its handle has to sit more than 46 mm along the rim from the middle of the stack, past the ends of the rails.

The load hangs further out than on a single accessory, and all of it goes through the one key. Printed standing, the layers run across that key at the rim, where it bends hardest. It hasn't been load-tested, so build up to heavy loads gradually, and go easy on a strap through a tie-down.

## Dimensions

![The one-piece stack: the bladed tool holder with the tool battery holder joined to its outside face, its underside sloping up at 45°](../media/one-piece-stack.png)

| | |
|---|---|
| Insert | The bladed tool holder's or the post's own key, 19.2 × 51.0 mm, bottom 63.5 mm into the cutout |
| Joints | Fused face to face. Each part keeps its key's 1 mm chamfered edges, so the joints show as shallow grooves. No bolt holes, registration pockets or boss |
| Underside | Starts 5 mm above the rim, as a bolted-on key does, and slopes up and out at 45°, measured as fitted, lean included. So it needs no supports printed standing |
| Height | Each accessory sits just above the slope, 2 mm at its outside face. On the bladed tool holder, the battery holder is 26.2 mm higher than in a cutout. On a post, the first accessory is 30.7 mm higher up the post and a second is 54.4 mm. The tie-down block's head starts 49.2 mm up a post, or 56.7 mm above the rim on the bladed tool holder |
| Pole tool holder | Stands off what's behind it on a solid web, 23.2 mm for the default clip, so there's 4 mm clear beside the clip for it to spring open. It also keeps the clip off a post's grooves, so the panels can still slide in |
| Tie-down block | On the inside face, 20 mm off it, for a strap or hook to pass through. It reaches 48.8 mm into the cart from the middle of the cutout, a little less on a leaning post. The key flares out at 45° under the head's shoulders, which the rim holds up in a cutout |

![The one-piece stack on a side extension post: the post, the bladed tool holder and the tool battery holder in a row, leaning outward together](../media/one-piece-stack-post.png)

## Design notes

Each accessory comes from its own module, with its key shortened to a stub, so a change to an accessory carries through to the stack. The parts meet face to face and overlap nowhere, so the stack's declared volume is the sum of theirs, less the slope. `make verify` would catch a clip or a head that ran into the part behind it.

A bolted-on accessory sits 68.5 mm up a post, because its bolts go through the whole key. With no bolts, the stack sits as low as the slope allows. That keeps the load nearer the rim, and the default stack under 220 mm tall.
