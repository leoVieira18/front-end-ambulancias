<template>
    <div class="notificacao-container">
        <div class="titulo-externo">
            <h3>Solicitação Vaga Zero</h3>
        </div>
        <div class="box-branco sombra borda">
            <DadosGerais v-if="etapa == 1" />
            <DadosClinicos v-if="etapa == 2" />
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import DadosGerais from './DadosGerais.vue'
import DadosClinicos from './DadosClinicos.vue'

import { useBaseStore } from '@/stores/base'
import { useNotificacaoStore } from '@/stores/notificacao'
import { useRouter } from 'vue-router'

const router = useRouter()

const baseStore = useBaseStore()
const store = useNotificacaoStore()

const etapa = computed(() => store.etapa)

</script>

<style>
.titulo-externo {
    display: inline-block;
    text-align: center;
    white-space: nowrap;
    vertical-align: middle;
    color: #004980;
    background-color: #01bef0;
    border: 1px solid transparent;
    padding: .375rem .75rem;
    font-size: 1rem;
    line-height: 1.5;
    border-radius: .25rem;
    margin-bottom: 30px;
}

.borda {
    border-style: solid;
    border-width: 3px;
    border-color: #004980;
    border-radius: 30px;
}

.notificacao-container {
    width: 99%;
    max-width: 800px;
    margin: 0 auto;
}

.notificacao-container h4 {
    color: #004a88;
    font-size: 18px;
    margin-bottom: 6px;
}

.box-item a {
    color: white;
    ;
}

.box-sistemas {
    align-items: center;
    justify-content: center;
    width: 100%;
    display: flex;
    flex-direction: column;
}

.box-sistemas-container {
    max-width: 864px;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 70px;
}

.icone {
    width: 80px;
    height: 80px;
}

.box-item {
    width: 100%;
    height: 90px;
    background: #004980;
    color: white;
    margin-right: 2px;
    margin-left: 2px;
    margin-top: 4px;
    cursor: pointer;
    padding: 5px;
    justify-content: center;
    align-items: center;
    text-align: center;
    border-radius: 1rem;
    gap: 4px;
    display: flex;
    flex-direction: column;
    -webkit-box-shadow: 15px 15px 15px 0px rgba(0, 0, 0, 0.2);
    -moz-box-shadow: 15px 15px 15px 0px rgba(0, 0, 0, 0.2);
    box-shadow: 15px 15px 15px 0px rgba(0, 0, 0, 0.2);
}

.box-item:hover {
    opacity: 0.8;
}

.box-item h4 {
    font-size: 22px;
    font-weight: bold;
    letter-spacing: 0.4px;
}

@media (max-width: 1380px) {
    .titulo-interno-principal {
        display: none;
    }
}

@media (min-width: 660px) {
    .box-item {
        width: 190px;
        height: 130px;
        padding: 5px 25px;
    }
}

@media (min-width: 700px) {
    .titulo-interno-principal {
        font-size: 50px;
    }
}
</style>