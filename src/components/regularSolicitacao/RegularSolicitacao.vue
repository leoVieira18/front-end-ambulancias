<template>
  <div class="conteudo-maior-extra">
    <ul class="abas">
      <li :class="aba == 1 ? 'liativa' : ''" @click="mudaAba(1)">
        <i class="fa fa-hospital-o mr-2"></i>
        <span class="texto-mobile">VAGA ZERO</span>
      </li>
    </ul>
    <VagaZero v-if="aba == 1" @mudaAba="mudaAba" />
  </div>
</template>

<script setup>
import { ref } from "vue";

import VagaZero from "./VagaZero.vue";

const aba = ref(1);

const mudaAba = (novaAba) => {
  aba.value = novaAba;
};
</script>

<style></style>