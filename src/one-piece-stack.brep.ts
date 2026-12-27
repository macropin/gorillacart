/**
 * One-piece stack.
 *
 * An accessory stacked on another, or on a side extension post, and printed
 * with it as a single part: no bolts, no nuts, no stack locator. It is the
 * bolted stack of ./stacking.ts with the joints fused, so none of its parts
 * carry the bolt holes or the registration.
 *
 * `accessory` is the one added, and `onto` is what it's printed onto:
 *
 * - the bladed tool holder, whose key drops into a cutout as usual
 * - a side extension post, in place of one of the kit's
 * - both: the post, with the bladed tool holder on its outside face
 *
 * The holders go on the outside. The bladed tool holder is the only one another
 * can go outside: the battery covers its holder's face, and the pole's clip
 * needs clear space either side. The tie-down block goes on the inside, in the
 * cart with the load it holds down: on a post, that's the other side of it from
 * the bladed tool holder.
 *
 * Each accessory is its own part, from its own module, with its key cut down to
 * a stub that joins it to what's behind. The stack hangs over the rim, so its
 * underside slopes up at 45° from just above the rim, across every key, and a
 * stack printed standing needs no support there. The slope sets how high each
 * accessory sits: its key's stub ends just above it.
 *
 * Two accessories stand off what's behind them, on a web as deep as the gap:
 *
 * - The pole tool holder's clip is wider than its key, and springs open. It
 *   stands off far enough to clear what's behind it, so it needn't sit above
 *   it, and it leaves a post's grooves open for the panels to slide down.
 * - The tie-down block's strap has to pass through its openings and out behind.
 *   Its head is also longer than its key. In a cutout the rim holds its
 *   shoulders up. Here the key flares out to them at 45°, for printing.
 *
 * Units and axes as in ./key.ts: Z up from the cutout floor at z = 0, centred
 * in X/Y on the key in the cutout, X across the rim, Y along it. +X is outward,
 * so fit it with the holders outside the cart, and the tie-down block, on the
 * -X side, inside it. The rim is at z = insertDepth.
 */
import { cut, fuse, rotate, Sketcher, translate, unwrap, type ValidSolid } from 'brepjs';

import * as bladedToolHolder from './bladed-tool-holder.brep.js';
import { cart, plugFor } from './cart.js';
import { key, keySectionArea } from './key.js';
import { type Point } from './outline.js';
import {
  casesOf,
  DesignError,
  fitToleranceSpec,
  type Conditions,
  type Numeric,
  type ParamSpec,
  type Schema,
} from './params.js';
import * as poleHolder from './pole-holder.brep.js';
import * as sideExtension from './side-extension.brep.js';
import { single } from './solid.js';
import { bolt } from './stacking.js';
import * as tieDownBlock from './tie-down-block.brep.js';
import * as toolBatteryHolder from './tool-battery-holder.brep.js';

// ---------------------------------------------------------------------------
// Parameters
// ---------------------------------------------------------------------------

/** The accessory added, as the `accessory` parameter numbers it. The tie-down block goes inside the cart, the rest outside. */
export const ACCESSORIES = { battery: 0, pole: 1, blade: 2, tieDown: 3 } as const;

/** What it's printed onto, as the `onto` parameter numbers it. */
export const ONTO = { blade: 0, post: 1, both: 2 } as const;

export const defaults = {
  // Every part's own dimensions. Where two share a name, the value is the same.
  ...sideExtension.defaults,
  ...bladedToolHolder.defaults,
  ...toolBatteryHolder.defaults,
  ...tieDownBlock.defaults,
  ...poleHolder.defaults,

  /** See ACCESSORIES and ONTO. */
  accessory: ACCESSORIES.battery,
  onto: ONTO.blade,

  /** Fused, so nothing to bolt or line up. */
  boltHoles: 0,
  registration: 0,

  /** The pole's clip and the tie-down block's head stand straight on their keys' stubs. */
  standHeight: 0,

  /** Where the underside starts, above the rim: as a bolted-on key does. */
  rimClearance: bolt.standOff,

  /** Upright key left above the sloping underside, on the outside face. */
  land: 2,

  /**
   * Clear space between the pole's clip at its widest and what's behind it. The
   * compliant clip's heads swing out by half the snap, 3 mm at most.
   */
  clipRoom: 4,

  /** Clear space behind the tie-down block's head, for a strap or a hook. */
  strapRoom: 20,
} as const;

export type Params = Numeric<typeof defaults>;

const POST = { onto: [ONTO.post, ONTO.both] };

/**
 * A part's own settings, in a section of their own, shown only while the part
 * is in the stack: under any of `cases`. The stacking features, the height above
 * the rim and the fit are left out: a one-piece stack has none of the first,
 * works out the second, and has one fit for the lot.
 */
function settings<P>(schema: Schema<P>, group: string, ...cases: Conditions[]): Schema<P> {
  const LEFT_OUT = ['boltHoles', 'registration', 'standHeight', 'fitTolerance'];
  const entries = (Object.entries(schema) as [string, ParamSpec][]).filter(([name]) => !LEFT_OUT.includes(name));
  return Object.fromEntries(
    entries.map(([name, spec]) => [
      name,
      { ...spec, group, when: cases.flatMap((c) => casesOf(spec).map((own) => ({ ...c, ...own }))) },
    ]),
  ) as unknown as Schema<P>;
}

export const schema: Schema<Params> = {
  accessory: {
    kind: 'choice',
    label: 'Accessory',
    options: [
      { value: ACCESSORIES.battery, label: 'Battery' },
      { value: ACCESSORIES.pole, label: 'Pole tool' },
      { value: ACCESSORIES.blade, label: 'Bladed tool' },
      { value: ACCESSORIES.tieDown, label: 'Tie-down' },
    ],
    help: 'A holder goes on the outside of the stack. The tie-down block goes on the inside, in the cart.',
    group: 'Stack',
  },
  onto: {
    kind: 'choice',
    label: 'Printed onto',
    options: [
      { value: ONTO.blade, label: 'Bladed tool' },
      { value: ONTO.post, label: 'Post' },
      { value: ONTO.both, label: 'Both' },
    ],
    help: 'A bladed tool holder, a side extension post in place of one of the kit’s, or the holder on the post.',
    group: 'Stack',
  },
  ...settings(toolBatteryHolder.schema, 'Battery', { accessory: [ACCESSORIES.battery] }),
  ...settings(poleHolder.schema, 'Pole tool', { accessory: [ACCESSORIES.pole] }),
  ...settings(tieDownBlock.schema, 'Tie-down', { accessory: [ACCESSORIES.tieDown] }),
  ...settings(
    bladedToolHolder.schema,
    'Bladed tool',
    { accessory: [ACCESSORIES.blade] },
    { onto: [ONTO.blade, ONTO.both] },
  ),
  ...settings(sideExtension.schema, 'Post: match your side extension kit', POST),
  fitTolerance: fitToleranceSpec,
};

/** Overshoot so cuts clear the faces instead of leaving zero-thickness skins. */
const OVER = 1;

// ---------------------------------------------------------------------------
// Model
// ---------------------------------------------------------------------------

/** The base's outside face, or its inside one. */
type Side = 1 | -1;

/** One accessory in the stack. */
interface Layer {
  /** In place on the base, leaning with it. */
  model(): ValidSolid;
  volume: number;
  tolerancePct: number;
  /** Its half-length along the rim. */
  halfLength: number;
  /** Its far face, out from the face of the base it's stacked on. */
  out: number;
  /** The furthest it goes along a unit vector in XZ, from the middle of the key at the rim. */
  reach(direction: Point): number;
}

export function design(params: Params = defaults) {
  const plug = plugFor(params.fitTolerance);
  const half = plug.x / 2; // 9.6
  const rim = params.insertDepth; // 63.5

  if (!Object.values<number>(ACCESSORIES).includes(params.accessory)) {
    throw new DesignError(`accessory is ${params.accessory}: 0 for battery, 1 for pole, 2 for bladed tool, 3 for tie-down`);
  }
  if (!Object.values<number>(ONTO).includes(params.onto)) {
    throw new DesignError(`onto is ${params.onto}: 0 for the bladed tool holder, 1 for a post, 2 for both`);
  }

  const onPost = params.onto !== ONTO.blade;
  const lean = onPost ? params.lean : 0;
  const rad = (lean * Math.PI) / 180;

  /**
   * How much the underside rises for each mm away from the base, square to the
   * key, on the base's outside (+1) or inside (-1) face. It's 45° once fitted,
   * so on a post it's steeper by the lean outside, and shallower by it inside.
   */
  const riseOn = (side: Side) => Math.tan(Math.PI / 4 + side * rad);

  /** Cuts the sloping underside from a bar `width` across the rim, its bottom at z = 0. */
  function undercut(bar: ValidSolid, width: number, rise: number): ValidSolid {
    const reach = 2 * plug.y + params.headBase;
    const below = new Sketcher('XZ', [0, reach / 2, 0])
      .movePointerTo([-width / 2 - OVER, -OVER * rise])
      .lineTo([width / 2 + OVER, -OVER * rise])
      .lineTo([width / 2 + OVER, (width + OVER) * rise])
      .close()
      .extrude(reach);
    return single(unwrap(cut(bar, single(below))));
  }

  /** The volume that takes: the bar is symmetric, so the slope's height at its middle times its section. */
  const undercutVolume = (section: number, width: number, rise: number) => (section * width * rise) / 2;

  /**
   * The accessory `which`, stacked on the base's outside or inside face, `from`
   * out from it. Worked out as if on the outside, then turned about for the
   * inside.
   */
  function layer(which: number, side: Side, from = 0): Layer {
    const rise = riseOn(side);
    const pole = which === ACCESSORIES.pole;
    const tieDown = which === ACCESSORIES.tieDown;

    /** The accessory with a key `stub` long, from its own module. */
    const accessory = (stub: number) => {
      const p = { ...params, insertDepth: stub };
      if (pole) return poleHolder.design(p);
      if (tieDown) return tieDownBlock.design(p);
      if (which === ACCESSORIES.blade) return bladedToolHolder.design(p);
      return toolBatteryHolder.design(p);
    };

    /** The pole's clip overhangs its key by this much each side; nothing else does. */
    const overhang = accessory(rim).expected.bounds.xMax - half;
    const gap = pole ? overhang + params.clipRoom : tieDown ? params.strapRoom : 0;

    /** The tie-down block's shoulders, past the key at each end. */
    const shoulder = tieDown ? (params.headBase - plug.y) / 2 : 0; // 10.5

    const out = from + gap + plug.x;

    // Heights above the rim. The web, across the gap, and the key's stub each
    // start on the slope, and both run up to `level`, where the accessory's own
    // rim would be.
    const webFoot = params.rimClearance + from * rise;
    const foot = webFoot + gap * rise;
    const level = foot + plug.x * rise + params.land + shoulder;

    const built = accessory(level - foot);
    const { expected } = built;
    const web = { x: gap, y: plug.y };
    const webHeight = level - webFoot;
    /** The key's middle, from the middle of the base's key: both are half a key from the faces `out` is between. */
    const centreX = out;

    function model(): ValidSolid {
      let part = built.model();
      if (shoulder > 0) {
        const flare = new Sketcher('YZ', -half)
          .movePointerTo([-plug.y / 2, level - foot - shoulder])
          .lineTo([plug.y / 2, level - foot - shoulder])
          .lineTo([params.headBase / 2, level - foot])
          .lineTo([-params.headBase / 2, level - foot])
          .close()
          .extrude(plug.x);
        part = single(unwrap(fuse(part, single(flare))));
      }
      part = translate(undercut(part, plug.x, rise), [centreX, 0, rim + foot]);
      if (gap > 0) {
        const spacer = undercut(key(webHeight, web), gap, rise);
        part = single(unwrap(fuse(translate(spacer, [half + from + gap / 2, 0, rim + webFoot]), part)));
      }
      // Built upright, then leaned with the post about the rim line, as the post is.
      if (side === -1) part = rotate(part, 180, { axis: [0, 0, 1] });
      return onPost ? rotate(part, lean, { at: [0, 0, rim], axis: [0, 1, 0] }) : part;
    }

    const section = keySectionArea(plug);
    const volume =
      expected.volume -
      undercutVolume(section, plug.x, rise) +
      // The flare, less the key inside it.
      shoulder * (((plug.y + params.headBase) / 2) * plug.x - section) +
      (gap > 0 ? keySectionArea(web) * webHeight - undercutVolume(keySectionArea(web), gap, rise) : 0);

    /**
     * Where a leaning stack reaches furthest: the clip's outline, or the corners
     * of the accessory's top, and on the inside, the bottom of its far face.
     */
    const top = expected.bounds.zMax + foot;
    const c = tieDown ? params.edgeChamfer : 0;
    const corners: Point[] = [
      ...[half, -half].flatMap((x): Point[] => [
        [centreX + x, top - c],
        [centreX + x - Math.sign(x) * c, top],
      ]),
      [centreX + half, foot + plug.x * rise],
    ];
    const reach = ([across, dz]: Point) => {
      const dx = side * across;
      return 'outline' in built
        ? centreX * dx + level * dz + built.outline.reach([dx, dz])
        : Math.max(...corners.map(([x, z]) => x * dx + z * dz));
    };

    return {
      model,
      volume,
      tolerancePct: expected.tolerancePct,
      halfLength: expected.bounds.yMax,
      out,
      reach,
    };
  }

  const base = onPost ? sideExtension.design(params) : bladedToolHolder.design(params);

  const layers: Layer[] = [];
  if (params.onto === ONTO.both) layers.push(layer(ACCESSORIES.blade, 1));
  layers.push(
    params.accessory === ACCESSORIES.tieDown
      ? layer(ACCESSORIES.tieDown, -1)
      : layer(params.accessory, 1, layers[0]?.out),
  );

  function model(): ValidSolid {
    return layers.reduce((stack, l) => single(unwrap(fuse(stack, l.model()))), base.model());
  }

  // -------------------------------------------------------------------------
  // Declared intent — asserted by `brep verify --check`
  // -------------------------------------------------------------------------

  // The parts meet face to face and overlap nowhere, so their volumes add. The
  // bottom of the base's key stays the furthest down.
  const across: Point = [Math.cos(rad), Math.sin(rad)];
  const inward: Point = [-Math.cos(rad), -Math.sin(rad)];
  const up: Point = [-Math.sin(rad), Math.cos(rad)];
  const halfLength = Math.max(base.expected.bounds.yMax, ...layers.map((l) => l.halfLength));

  const expected = {
    volume: layers.reduce((sum, l) => sum + l.volume, base.expected.volume),
    bounds: {
      xMin: Math.min(base.expected.bounds.xMin, ...layers.map((l) => -l.reach(inward))),
      xMax: Math.max(base.expected.bounds.xMax, ...layers.map((l) => l.reach(across))),
      yMin: -halfLength,
      yMax: halfLength,
      zMin: 0,
      zMax: Math.max(base.expected.bounds.zMax, ...layers.map((l) => rim + l.reach(up))),
    },
    tolerancePct: Math.max(base.expected.tolerancePct, ...layers.map((l) => l.tolerancePct)),
  };

  return { model, expected };
}

const standard = design();

export default function onePieceStack(): ValidSolid {
  return standard.model();
}

export const { expected } = standard;
