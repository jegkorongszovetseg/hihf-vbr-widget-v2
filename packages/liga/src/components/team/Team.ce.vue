<script setup>
import { ErrorNotice, ErrorProvider, I18NProvider, Image } from '@mjsz-vbr-elements/core/components';
import { externalGameLinkResolver, externalPlayerLinkResolver } from '@mjsz-vbr-elements/core/utils';
import { useUrlSearchParams } from '@vueuse/core';
import { computed } from 'vue';
import en from '../../locales/en.json';
import hu from '../../locales/hu.json';
import ro from '../../locales/ro.json';
import DataProvider from './DataProvider.vue';
import PageGames from './pages/Games.vue';
import PageInfo from './pages/Info.vue';
import PageRoster from './pages/Roster.vue';
import Statistics from './pages/Statistics.vue';
import { PAGE_GAMES, PAGE_INFO, PAGE_PLAYER_STATS, PAGE_ROSTER } from './team.internal.js';

const props = defineProps({
  locale: {
    type: String,
    default: 'hu',
  },

  apiKey: {
    type: String,
    default: '',
  },

  teamId: {
    type: String,
    default: '',
  },

  championshipId: {
    type: String,
    default: '',
  },

  externalPlayerResolver: {
    type: String,
    default: '',
  },

  externalGameResolver: {
    type: String,
    default: '',
  },
});

const messages = { en, hu, ro };

const params = useUrlSearchParams('history');

const activeChampionshipId = computed(() => String(params.championshipId) || String(props.championshipId));
const activeTeamId = computed(() => String(params.teamId) || String(props.teamId));

const externalPlayerLink = params => externalPlayerLinkResolver(props.externalPlayerResolver, params);
const externalGameLink = params => externalGameLinkResolver(props.externalGameResolver, params);
</script>

<template>
  <div class="mb-md">
    <I18NProvider v-slot="{ t }" :locale="props.locale" :messages="messages">
      <ErrorProvider v-slot="{ hasError, error }">
        <ErrorNotice v-if="hasError" :error="error" />

        <DataProvider
          v-slot="{
            teamInfo,
            page,
            roster,
            games,
            isStatsLoading,
            playerStatsByTeam,
            onChangePage,
          }"
          :api-key="props.apiKey"
          :championship-id="activeChampionshipId"
          :team-id="activeTeamId"
        >
          <h1 class="uppercase">
            {{ teamInfo?.team?.longName }}
          </h1>
          <div class="hero" style="--overlay-radius: 0px">
            <div class="is-main-image">
              <Image
                :key="teamInfo?.team?.id"
                :src="teamInfo?.team?.teamPhoto"
                default-src="https://www.ersteliga.hu/assets/images/logo_liga@2x.png"
              />
            </div>
            <div class="is-ovarlay-image">
              <Image :key="teamInfo?.team?.id" :src="teamInfo?.team?.logo" />
            </div>
          </div>

          <nav class="tabs underlined">
            <div role="tablist" :aria-label="t('selection.sections')">
              <button
                role="tab"
                type="button"
                :aria-selected="page === PAGE_INFO"
                @click="onChangePage(PAGE_INFO)"
              >
                {{ t('teams.tabs.teamInfo') }}
              </button>
              <button
                role="tab"
                type="button"
                :aria-selected="page === PAGE_GAMES"
                @click="onChangePage(PAGE_GAMES)"
              >
                {{ t('teams.tabs.games') }}
              </button>
              <button
                role="tab"
                type="button"
                :aria-selected="page === PAGE_PLAYER_STATS"
                @click="onChangePage(PAGE_PLAYER_STATS)"
              >
                {{ t('teams.playerStats') }}
              </button>
              <button
                role="tab"
                type="button"
                :aria-selected="page === PAGE_ROSTER"
                @click="onChangePage(PAGE_ROSTER)"
              >
                {{ t('teams.roster') }}
              </button>
            </div>
          </nav>

          <PageInfo v-if="page === PAGE_INFO" :data="teamInfo.organizationInfo" />
          <PageGames v-if="page === PAGE_GAMES" :data="games" :game-resolver="externalGameLink" />
          <Statistics
            v-if="page === PAGE_PLAYER_STATS"
            :field-players="playerStatsByTeam.players"
            :goalies="playerStatsByTeam.goalies"
            :championship-id="activeChampionshipId"
            :is-loading="isStatsLoading"
            :external-player-resolver="externalPlayerLink"
          />
          <PageRoster
            v-if="page === PAGE_ROSTER"
            :data="roster"
            :championship-id="activeChampionshipId"
            :external-player-resolver="externalPlayerLink"
          />
        </DataProvider>
      </ErrorProvider>
    </I18NProvider>
  </div>
</template>

<style src="@mjsz-vbr-elements/shared/css/core.css" />

<style src="@mjsz-vbr-elements/shared/css/components/responsive-table.css" />

<style src="@mjsz-vbr-elements/shared/css/components/table.css" />

<style src="@mjsz-vbr-elements/shared/css/components/tabs.css" />

<style src="@mjsz-vbr-elements/shared/css/components/floating-content.css" />

<style src="@mjsz-vbr-elements/shared/css/components/avatar.css" />

<style src="@mjsz-vbr-elements/shared/css/components/error-notice.css" />

<style src="@mjsz-vbr-elements/shared/css/components/typography.css" />

<style src="@mjsz-vbr-elements/shared/css/components/badge.css" />

<style src="@mjsz-vbr-elements/shared/css/components/hero.css" />
