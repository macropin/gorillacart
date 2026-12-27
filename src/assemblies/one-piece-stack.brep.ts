/**
 * The one-piece stack as fitted: the bladed tool holder with the tool battery
 * holder printed onto it, in the middle cutout of the right long side, standing
 * on the schematic cart. For rendering only.
 *
 * Frame as in ./cart.brep.ts.
 */
import { type Compound } from 'brepjs';

import onePieceStack from '../one-piece-stack.brep.js';
import { cartBodies, half, onRim, RIGHT, sideX, stage } from './cart.brep.js';

export default function onePieceStackScene(): Compound {
  return stage([...cartBodies(), onRim(onePieceStack(), RIGHT, sideX(1), -half)]);
}
