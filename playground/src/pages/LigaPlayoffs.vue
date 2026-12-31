<script setup>
import { store } from '../store.js';
// import '../../../packages/shared/assets/css/playoffs.scss';
</script>

<template>
  <div class="p-5">
    <mjsz-vbr-playoffs :locale="store.locale" championship-name="Andersen Liga" championship-id="4029" external-game-resolver="/GameCenter?gameid={gameId}" />
  </div>
</template>
