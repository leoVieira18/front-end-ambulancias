<template>
  <div class="conteudo-maior-extra">
    <ul class="abas">
      <li :class="aba == 1 ? 'liativa' : ''" @click="aba = 1">
        <i class="fa fa-hospital-o mr-2"></i>
        <span class="texto-mobile">VAGA ZERO</span>
      </li>
      <li :class="aba == 2 ? 'liativa' : ''" @click="aba = 2">
        <i class="fa fa-cog mr-2"></i>
        <span class="texto-mobile"> AGENDAMENTO </span>
      </li>
      <li :class="aba == 3 ? 'liativa' : ''" @click="aba = 3">
        <i class="fa fa-cog mr-2"></i>
        <span class="texto-mobile"> HOJE </span>
      </li>
    </ul>
    <VagaZero v-if="aba == 1" @mudaAba="mudaAba" />
    <Agendamento v-if="aba == 2" @mudaAba="mudaAba" />
    <Hoje v-if="aba == 3" @mudaAba="mudaAba" />
  </div>
</template>

<script setup>
import { ref } from "vue";

import Agendamento from "./Agendamento.vue";
import VagaZero from "./VagaZero.vue";
import Hoje from "./Hoje.vue";

const aba = ref(1);

const mudaAba = (v) => {
  console.log("ok");
  data.aba = v;
};
</script>

<style></style>