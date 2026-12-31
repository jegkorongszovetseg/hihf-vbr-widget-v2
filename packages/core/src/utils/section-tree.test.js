import { describe, expect, it } from 'vitest';
import { getFirstPhaseId } from './section-tree';

describe('getFirstPhaseId', () => {
  it('returns the first child phase ID', () => {
    expect(getFirstPhaseId({
      phaseTypeId: 371,
      children: [{ phaseId: 46552 }, { phaseId: 46551 }],
    })).toBe(46552);
  });

  it('returns the phase ID on a node without children', () => {
    expect(getFirstPhaseId({ phaseTypeId: 383, children: [], phaseId: 46341 })).toBe(46341);
  });

  it('follows the first branch through multiple levels', () => {
    expect(getFirstPhaseId({ children: [{ children: [{ phaseId: 42 }] }] })).toBe(42);
  });

  it('returns undefined if no section is available', () => {
    expect(getFirstPhaseId(undefined)).toBeUndefined();
  });
});
