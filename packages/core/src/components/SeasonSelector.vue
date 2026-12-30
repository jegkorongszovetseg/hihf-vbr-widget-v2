<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '../composables';
import BaseSelect from './BaseSelect.vue';
import FormField from './FormField.vue';

const props = defineProps({
  seasons: {
    type: Array,
    default: () => [],
  },

  championshipId: {
    type: Number,
    default: 0,
  },

  sections: {
    type: Array,
    default: () => [],
  },

  sectionId: {
    type: Number,
    default: 0,
  },

  phases: {
    type: Object,
    default: () => ({}),
  },

  phaseId: {
    type: Number,
    default: 0,
  },

  isSectionSelectionDisabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['onChangeSeason', 'onChangeSection', 'onChangePhase']);

const { t } = useI18n();

const championshipId = computed({
  get() {
    return props.championshipId;
  },
  set(value) {
    emit('onChangeSeason', value);
  },
});

const sectionId = computed({
  get() {
    return props.sectionId;
  },
  set(value) {
    emit('onChangeSection', value);
  },
});

const phaseId = ref();

function changePhase(id) {
  emit('onChangePhase', id);
  phaseId.value = id;
}
</script>

<template>
  <div class="flex-container mb-md">
    <FormField :label="t('selection.season')" name="season">
      <BaseSelect id="season" v-model="championshipId">
        <option v-for="season in seasons" :key="season.championshipId" :value="season.championshipId">
          {{ season.seasonName }}
        </option>
      </BaseSelect>
    </FormField>
    <FormField v-if="sections[0]?.children?.length > 1" :label="t('selection.section')" name="section">
      <BaseSelect id="sections" v-model="sectionId">
        <option v-for="section in sections[0]?.children ?? []" :key="section.id" :value="section.phaseTypeId">
          {{ section.name }}
        </option>
      </BaseSelect>
    </FormField>

    <slot />
  </div>
  <nav v-if="props.phases?.children?.length > 0 && !isSectionSelectionDisabled" class="tabs underlined mb-md">
    <div role="tablist" :aria-label="t('selection.sections')">
      <button
        v-for="phase in props.phases.children"
        :key="phase.phaseId"
        role="tab"
        type="button"
        :aria-selected="phase.phaseId === props.phaseId"
        @click="changePhase(phase.phaseId)"
      >
        {{ phase.name }}
      </button>
    </div>
  </nav>
</template>
