import { describe, expect, it } from 'vitest';
import { STARTER_COURSES } from '../../src/data/seed/starters';
import { importPgnToNodes } from '../../src/core/chess/pgnImport';
import { RepertoireNodeSchema } from '../../src/core/validation/schemas';

describe('starter courses', () => {
  it('includes Italian Game (White) and Sicilian Najdorf (Black) with zero warnings or conflicts', () => {
    expect(STARTER_COURSES.map((c) => c.id)).toEqual([
      'catalog-italian-white',
      'catalog-sicilian-najdorf-black',
    ]);

    for (const course of STARTER_COURSES) {
      const res = importPgnToNodes(course.pgn, course.id, course.color);
      expect(res.warnings).toEqual([]);
      expect(res.conflicts).toEqual([]);
      expect(res.nodes.length).toBeGreaterThan(10);

      for (const node of res.nodes) {
        expect(() => RepertoireNodeSchema.parse(node)).not.toThrow();
      }

      // Verify every attached exercise key actually matches a node in the course
      const sanPlySet = new Set(res.nodes.map((n) => `${n.san}:${n.ply}`));
      for (const key of Object.keys(course.exercisesBySanPly)) {
        expect(sanPlySet.has(key)).toBe(true);
      }
    }
  });
});
