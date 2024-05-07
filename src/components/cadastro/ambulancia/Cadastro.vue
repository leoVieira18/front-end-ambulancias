<template>
  <div
    :class="{
      'conteudo-maior-extra': aba == 1 || aba == 3,
      'conteudo-menor': aba == 2,
    }"
    class="conteudo-transition"
  >
    <ul class="abas">
      <li :class="aba == 1 ? 'liativa' : ''" @click="mudaAba(1)">
        <i class="fa fa-hospital-o mr-2"></i>
        <span class="texto-mobile">Lista de Ambulâncias</span>
      </li>
      <li :class="aba == 2 ? 'liativa' : ''" @click="mudaAba(2)">
        <i class="fa fa-cog mr-2"></i>
        <span class="texto-mobile"> Cadastrar Ambulância </span>
      </li>
      <li :class="aba == 3 ? 'liativa' : ''" @click="mudaAba(3)">
        <i class="fa fa-cog mr-2"></i>
        <span class="texto-mobile"> Atualização Diária de frota </span>
      </li>
    </ul>

    <ListarAmbulancia v-if="aba == 1" @mudaAba="mudaAba" />
    <CadastroAmbulancia
      v-if="aba == 2"
      @mudaAba="mudaAba"
      @emitAba="resetAba"
    />
    <AtualizacaoDiaria v-if="aba == 3" @mudaAba="mudaAba" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import ListarAmbulancia from "./ListarAmbulancia.vue";
import CadastroAmbulancia from "./CadastroAmbulancia.vue";
import AtualizacaoDiaria from "./AtualizacaoDiaria.vue";

const aba = ref(1);

const mudaAba = (novaAba) => {
  aba.value = novaAba;
};

const resetAba = () => {
  aba.value = 1;
};
</script>

<style>
.conteudo-transition {
  transition: all 0.7s ease;
}
</style>