<template>
    <div>
        <div>
            <Titulo v-if="item.iconeSelect == 1" nome="Dados da Solicitação" />
            <Titulo v-if="item.iconeSelect == 2" nome="Dados da Ambulância" />
            <Titulo v-if="item.iconeSelect == 3" nome="Timeline" />

        </div>

        <template v-if="item.iconeSelect == 3">



        </template>
    </div>
</template>

<script setup>
import { ref } from "vue";

import Titulo from '../../layout/Titulo.vue';

// const iconeSelect = ref("1")

const props = defineProps(["item"]);

const getDetailsByOpcaoCargo = (props, idOpcaoCargo) => {
    return props.regulacao.disparo.equipe.profissional.filter(item => item.idOpcaoCargo === idOpcaoCargo)
        .map(item => ({ nome: item.nome, telefone: item.telefone }));
};

</script>

<style>
.table-dados-clinicos td {
    background-color: #d9d9d9;
    padding: auto;
    cursor: default !important;
}

.bg-transparent {
    background-color: transparent !important;
}

.label {
    color: #000;
    font-weight: 600;
    width: 170px;
}

.label-clinico {
    color: #000;
    font-weight: 600;
}

.linha-azul-1 {
    position: absolute;
    top: 128px;
    left: 53px;
    width: 38px;
    height: 20px;
    background-color: #004980;
}

.linha-azul-2 {
    position: absolute;
    top: 200px;
    left: 58px;
    width: 35px;
    height: 20px;
    background-color: #004980;
}
</style>