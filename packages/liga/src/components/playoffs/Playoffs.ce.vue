<script setup>
import { ErrorNotice, I18NProvider, Image, LoadingIndicator, ResponsiveTable, SeasonSelector } from '@mjsz-vbr-elements/core/components';
import { useErrorProvider, useLazyLoadingState, useServices } from '@mjsz-vbr-elements/core/composables';
import { gameProps } from '@mjsz-vbr-elements/core/props';
import { externalGameLinkResolver, format, getLocalTimezone, head } from '@mjsz-vbr-elements/core/utils';
import { computed, onMounted, ref } from 'vue';
import en from '../../locales/en.json';
import hu from '../../locales/hu.json';

const props = defineProps({
  locale: {
    type: String,
    default: 'hu',
  },

  apiKey: {
    type: String,
    default: '',
  },

  championshipName: {
    type: String,
    default: '',
  },

  championshipId: {
    type: Number,
    default: 0,
  },

  // gameProps = externalGameResolver, isGameTargetExternal
  ...gameProps,
});

const DEFAULT_LIGA_GAME_RESOLVER = '/game/id/{gameId}';

const timezone = getLocalTimezone();
const messages = { en, hu };

const championshipId = ref();
const isLoaded = ref(false);

const { onError, error, hasError } = useErrorProvider();

const { state: seasons, isLoading: isSeasonsLoading, execute: fetchSeasons } = useServices({
  options: {
    path: '/v2/championship-seasons',
    apiKey: props.apiKey,
    params: computed(() => ({ championshipName: props.championshipName })),
  },
  onError,
});

const { state: playoffs, isLoading: isPlayoffsLoading, execute } = useServices({
  options: {
    path: '/v2/playoffs-tree',
    apiKey: props.apiKey,
    params: computed(() => ({ championshipId: championshipId.value })),
  },
  onError,
  onSuccess: () => isLoaded.value = true,
});

const isLoading = useLazyLoadingState([isSeasonsLoading, isPlayoffsLoading], { delay: 1000 });

onMounted(async () => {
  await fetchSeasons();
  championshipId.value = props.championshipId || head(seasons.value)?.championshipId;
  await execute();
});

function externalGameResolver(game) {
  return externalGameLinkResolver(props.externalGameResolver || DEFAULT_LIGA_GAME_RESOLVER, game);
}

const externalGameTarget = computed(() => props.isGameTargetExternal ? '_blank' : '_self');

const formatGameDate = date => format(date, 'L dddd', timezone, props.locale);
const formatGameTime = date => format(date, 'HH:mm', timezone, props.locale);

function onChangeSeason(id) {
  championshipId.value = id;
  isLoaded.value = false;
  execute();
}
</script>

<template>
  <div class="playoffs">
    <I18NProvider v-slot="{ t }" :locale="props.locale" :messages="messages">
      <ErrorNotice v-if="hasError" :error="error" />

      <SeasonSelector
        v-if="seasons.length > 0"
        :seasons="seasons"
        :championship-id="championshipId"
        is-section-selection-disabled
        @on-change-season="onChangeSeason"
      />

      <LoadingIndicator v-if="isLoading" />

      <h6 v-if="playoffs.length === 0 && isLoaded" class="text-center">
        {{ t('playoffs.info') }}
      </h6>

      <div v-for="playoff in playoffs" :key="`${playoff.divisionStage2Name}-${playoff.divisionStageNumber}`">
        <div class="section-title">
          {{ t(`playoffs.${playoff.divisionStage2Name}`) }}<span v-if="playoff.divisionStageNumber">-{{ playoff.divisionStageNumber }}</span>
        </div>
        <div class="section-details">
          <div class="is-team-name text-end">
            {{ playoff.homeTeam?.longName }}
          </div>
          <div>
            <Image class="is-logo-image" :src="playoff.homeTeam.logo" />
          </div>
          <div class="is-result">
            {{ playoff.seriesStandings }}
          </div>
          <div>
            <Image class="is-logo-image" :src="playoff.awayTeam.logo" />
          </div>
          <div class="is-team-name">
            {{ playoff.awayTeam?.longName }}
          </div>
        </div>

        <ResponsiveTable>
          <div
            v-for="game in playoff.games"
            :key="game.id"
            class="table-grid" :class="{ 'is-optional': game.optional }"
          >
            <div class="text-dimmed">
              {{ game.gameName }}
            </div>
            <div class="text-muted">
              {{ formatGameDate(game.gameDate) }}
            </div>
            <div class="text-muted">
              {{ formatGameTime(game.gameDate) }}
            </div>
            <div class="responsive-team-name">
              <div class="text-highlighted text-end font-bold">
                <span class="team-name-long">{{ game.homeTeam?.longName }}</span>
                <span class="team-name-short">{{ game.homeTeam?.shortName }}</span>
              </div>
            </div>
            <div class="text-center">
              <span v-if="game.gameStatus === 0" class="text-highlighted">-:-</span>
              <a
                v-else
                :href="externalGameResolver(game)"
                :target="externalGameTarget"
                class="font-bold"
                :class="[{ 'text-highlighted': game.gameStatus !== 1, 'is-text-accent': game.gameStatus === 1 }]"
              >
                {{ game.homeTeamScore }}:{{ game.awayTeamScore }}
              </a>
            </div>
            <div>
              <span v-if="game.seriesStandings" class="badge xl inverted">{{ game.seriesStandings }}</span>
            </div>
            <div class="responsive-team-name">
              <div class="text-highlighted font-bold">
                <span class="team-name-long">{{ game.awayTeam?.longName }}</span>
                <span class="team-name-short">{{ game.awayTeam?.shortName }}</span>
              </div>
            </div>
            <div class="text-dimmed truncate text-end">
              {{ game.location?.locationName ?? '' }}
            </div>
          </div>
        </ResponsiveTable>
      </div>
    </I18NProvider>
  </div>
</template>

<style src="@mjsz-vbr-elements/shared/css/core.css" />

<style src="@mjsz-vbr-elements/shared/css/components/responsive-table.css" />

<style src="@mjsz-vbr-elements/shared/css/components/playoffs.css" />

<style src="@mjsz-vbr-elements/shared/css/components/badge.css" />

<style src="@mjsz-vbr-elements/shared/css/components/error-notice.css" />

<style src="@mjsz-vbr-elements/shared/css/components/form-field.css" />

<style src="@mjsz-vbr-elements/shared/css/components/typography.css" />
