/**
 * The one-piece stack on a side extension post: the bladed tool holder on the
 * post and the tool battery holder outside it, everything else at the defaults,
 * so `make verify`, `make render` and `make export` cover a leaning stack as
 * they do the one in a cutout. It is ./one-piece-stack.brep.ts with `onto` set
 * to both, as the STL generator builds it.
 */
import type { ValidSolid } from 'brepjs';

import { defaults, design, ONTO } from './one-piece-stack.brep.js';

const onPost = design({ ...defaults, onto: ONTO.both });

export default function onePieceStackPost(): ValidSolid {
  return onPost.model();
}

export const { expected } = onPost;
