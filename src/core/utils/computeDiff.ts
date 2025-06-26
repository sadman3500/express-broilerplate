import { create, DiffPatcher } from 'jsondiffpatch';
import {diff_match_patch} from 'diff-match-patch';
import 'jsondiffpatch/dist/formatters/index';

const dmpInstance = new diff_match_patch() as any;

const jsondiffpatch: DiffPatcher = create({
  objectHash: (obj: any) =>
    obj && typeof obj === 'object' && 'id' in obj ? obj.id : JSON.stringify(obj),

  arrays: {
    detectMove: true,
    includeValueOnMove: false,
  },

  textDiff: {
    diffMatchPatch: dmpInstance, // ✅ Now works with jsondiffpatch
    minLength: 60,
  },
});

/**
 * Computes a deep diff using jsondiffpatch
 * Can be used to track nested structure changes cleanly
 */
export function computeDiff<T extends Record<string, any>>(oldObj: T, newObj: T) {
  return jsondiffpatch.diff(oldObj, newObj);
}

/**
 * If you want to format the diff:
 * import { formatters } from 'jsondiffpatch';
 * const html = formatters.html.format(diff, oldObj);
 */