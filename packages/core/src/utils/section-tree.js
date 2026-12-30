export function buildSectionTree(data) {
  return data.map((section) => {
    const phaseGroups = new Map();

    section.phases.forEach((phase) => {
      const typeId = phase.phaseType.phaseTypeId;

      // Ha ez a szakasztípus (pl. Alapszakasz) még nincs a Map-ben, létrehozzuk
      if (!phaseGroups.has(typeId)) {
        phaseGroups.set(typeId, {
          id: `type-${typeId}`, // Egyedi azonosító UI keretrendszerekhez (React/Vue)
          phaseTypeId: typeId,
          phaseBaseId: phase.phaseBaseId,
          name: phase.phaseType.phaseTypeName,
          children: [],
        });
      }

      const group = phaseGroups.get(typeId);

      // Ha van alszakasz (Nyugat/Kelet), betesszük gyermekként
      if (phase.phaseSubType && phase.phaseSubType.phaseSubTypeId) {
        group.children.push({
          id: `phase-${phase.phaseId}`,
          phaseId: phase.phaseId,
          phaseSubTypeId: phase.phaseSubType.phaseSubTypeId,
          name: phase.phaseSubType.phaseSubTypeName,
        });
      }
      else {
        // Ha nincs alszakasz, maga a csomópont kapja meg a konkrét phaseId-t
        group.phaseId = phase.phaseId;
      }
    });

    return {
      id: `section-${section.sectionId}`,
      sectionId: section.sectionId,
      leagueId: section.leagueId,
      name: section.sectionName,
      children: [...phaseGroups.values()],
    };
  });
}

export function getFirstPhaseId(section) {
  if (section?.children?.length)
    return getFirstPhaseId(section.children[0]);

  return section?.phaseId;
}
