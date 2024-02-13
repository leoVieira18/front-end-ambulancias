<template>
    <div class="box-branco notificacao-container">
        <Titulo nome="Edição de Notificação" icone="bi-file-earmark-text" />

        <h4 v-if="etapa !== 5">Etapa {{ etapa }} - {{ nomeEtapa }}</h4>

        <div v-if="etapa !== 5" class="progress mb-4" role="progressbar" aria-valuenow="0" aria-valuemin="0"
            aria-valuemax="100">
            <div class="progress-bar" :style="`width: ${porcentagem}%`"></div>
        </div>


        <DadosGerais v-if="etapa == 1 && dadosEdicao" />
        <NotificacaoIndividual v-if="etapa == 2 && dadosEdicao" />
        <DadosResidencia v-if="etapa == 3 && dadosEdicao" />
        <Investigacao v-if="etapa == 4 && dadosEdicao" />

        <div v-if="etapa == 5">
            <div class="alert alert-success mb-4" role="alert">
                Notificação editada com sucesso!
            </div>

            <div class="clearfix">
                <button class="btn btn-primary float-end" @click="listagem()">
                    Listagem
                </button>
            </div>
        </div>

    </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'

import Titulo from '@/components/layout/Titulo.vue'
import DadosGerais from '@/components/edicao/etapas/DadosGerais.vue'
import NotificacaoIndividual from '@/components/edicao/etapas/NotificacaoIndividual.vue';
import DadosResidencia from '@/components/edicao/etapas/DadosResidencia.vue';
import Investigacao from '@/components/edicao/etapas/Investigacao.vue';

import { useBaseStore } from '@/stores/base'
import { useEdicaoStore } from '@/stores/edicao'

import { useRoute } from "vue-router";

const route = useRoute();

const baseStore = useBaseStore()
const store = useEdicaoStore()

const etapa = computed(() => store.etapa)
const dadosEdicao = computed(() => store.dadosEdicao)

onMounted(async () => {
    baseStore.getSelect('etiologia')
    baseStore.getSelect('gestante')
    baseStore.getSelect('racaCor')
    baseStore.getSelect('escolaridade')
    baseStore.getSelect('zona')
    baseStore.getSelect('membrosAfetados')
    baseStore.getSelect('nivelAmputacaoMsd')
    baseStore.getSelect('nivelAmputacaoMse')
    baseStore.getSelect('nivelAmputacaoMid')
    baseStore.getSelect('nivelAmputacaoMie')
    await baseStore.listaUnidades()
    store.buscarDados(route.params.id)
})


const nomeEtapa = computed(() => {
    if (etapa.value == 1) return 'Dados Gerais'
    if (etapa.value == 2) return 'Notificação Individual'
    if (etapa.value == 3) return 'Dados de Residência'
    if (etapa.value == 4) return 'Investigação'
    return ''
})

const porcentagem = computed(() => {
    if (etapa.value == 1) return '25'
    if (etapa.value == 2) return '50'
    if (etapa.value == 3) return '75'
    if (etapa.value == 4) return '100'
    return '0'
})

const listagem = () => {
    window.open("/hospitalar/notificacaoAmputacao/#/listagem/", "_self")
}

</script>

<style>
.notificacao-container {
    width: 99%;
    max-width: 800px;
    margin: 0 auto;
}

/* .notificacao-container h4 {
    color: #004a88;
    font-size: 18px;
    margin-bottom: 6px;
} */
</style>