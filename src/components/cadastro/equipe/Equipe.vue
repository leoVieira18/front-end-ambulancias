<template>
  <div
    :class="{ 'conteudo-maior': aba == 1, 'conteudo-menor': aba == 2 }"
    class="conteudo-transition"
  >
    <ul class="abas">
      <li :class="aba == 1 ? 'liativa' : ''" @click="mudaAba(1)">
        <i class="fa fa-hospital-o mr-2"></i>
        <span class="texto-mobile">Lista de Profissionais</span>
      </li>
      <li :class="aba == 2 ? 'liativa' : ''" @click="mudaAba(2)">
        <i class="fa fa-cog mr-2"></i>
        <span class="texto-mobile"> Cadastrar Profissionais </span>
      </li>
    </ul>

    <ListarProfissional v-if="aba == 1" @mudaAba="mudaAba" />
    <CadastroProfissional
      v-if="aba == 2"
      @mudaAba="mudaAba"
      @emitAba="resetAba"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import ListarProfissional from "./ListarProfissional.vue";
import CadastroProfissional from "./CadastroProfissional.vue";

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