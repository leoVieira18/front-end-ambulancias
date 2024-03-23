<template>
    <div class="conteudo-maior">
        <ul class="abas">
            <li :class="aba == 1 ? 'liativa' : ''" @click="mudaAba(1)">
                <i class="fa fa-hospital-o mr-2"></i>
                <span class="texto-mobile">Lista de Motoristas</span>
            </li>
            <li :class="aba == 2 ? 'liativa' : ''" @click="mudaAba(2)">
                <i class="fa fa-cog mr-2"></i>
                <span class="texto-mobile"> Cadastrar Profissionais </span>
            </li>
        </ul>

        <ListarMotorista v-if="aba == 1" @mudaAba="mudaAba" />
        <CadastroMotorista v-if="aba == 2" @mudaAba="mudaAba" />

    </div>
</template>

<script setup>
import { ref } from "vue";
import ListarMotorista from "./ListarMotorista.vue";
import CadastroMotorista from "./CadastroMotorista.vue";

const aba = ref(1);

const mudaAba = (novaAba) => {
    aba.value = novaAba;
};
</script>

<style></style>