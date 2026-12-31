import { describe, expect, it, vi } from 'vitest';
import { buildSectionTree, getFirstPhaseId } from '../../../core/src/utils/section-tree';
import { transformStandingSectionsTree } from './internal';

vi.mock('@mjsz-vbr-elements/core/utils', () => ({ buildSectionTree, getFirstPhaseId }));

describe('transformStandingSectionsTree', () => {
  it('only includes standing phases and selects the first remaining phase', () => {
    const sections = [
      {
        sectionId: 1,
        sectionName: 'Empty after filtering',
        phases: [{ phaseId: 1, phaseType: { phaseTypeId: 383, phaseTypeName: 'Other' } }],
      },
      {
        sectionId: 2,
        sectionName: 'Standings',
        phases: [
          { phaseId: 2, phaseType: { phaseTypeId: 383, phaseTypeName: 'Other' } },
          { phaseId: 3, phaseType: { phaseTypeId: 371, phaseTypeName: 'Regular' } },
          { phaseId: 4, phaseType: { phaseTypeId: 378, phaseTypeName: 'Playoffs' } },
          { phaseId: 5, phaseType: null },
        ],
      },
    ];
    const original = structuredClone(sections);
    const state = {};

    transformStandingSectionsTree(sections, state);

    expect(state.sections.map(section => section.sectionId)).toEqual([2]);
    expect(state.sections[0].children.map(phase => phase.phaseTypeId)).toEqual([371, 378]);
    expect(state.section).toBe(371);
    expect(state.phaseId).toBe(3);
    expect(sections).toEqual(original);
  });

  it('clears the selection when no phases match', () => {
    const state = { section: 371, phaseId: 3 };

    transformStandingSectionsTree([{ sectionId: 1, phases: [] }], state);

    expect(state.sections).toEqual([]);
    expect(state.section).toBeUndefined();
    expect(state.phaseId).toBeUndefined();
  });
});
