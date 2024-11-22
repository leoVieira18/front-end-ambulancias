<template>
    <div class="w-100">
        <div class="box-sistemas">
            <div class="box-sistemas-container">
                <div v-for="(item, index) in items" :key="index" class="box-item">
                    <RouterLink :to="item.link">
                        <img class="icone" :src="item.icone" alt="">
                        <h5>{{ item.title }}</h5>
                    </RouterLink>
                    <!-- <a :href="item.link">
                    </a> -->
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useBaseStore } from '@/stores/base'
import { useNotificacaoStore } from '@/stores/notificacao'
import { useRouter } from 'vue-router'

const router = useRouter()

// const baseStore = useBaseStore()
const store = useNotificacaoStore()

const etapa = computed(() => store.etapa)

const items = [
    { title: 'SOLICITAR AMBULÂNCIA', link: '/solicitarVagaZero', icone: 'img/SistemaAmbulancias-Icones_SolicitarAmbulancia.svg' },
    { title: 'REGULAR SOLICITAÇÃO', link: '/regular', icone: 'img/SistemaAmbulancias-Icones_RegularSolicitacao.svg' },
    { title: 'AUTORIZAR LIBERAÇÃO', link: '/autorizar', icone: 'img/SistemaAmbulancias-Icones_AutorizarLiberacao.svg' },
    { title: 'ACOMPANHAR REMOÇÕES', link: '/acompanhar/acompanharRemocoes', icone: 'img/SistemaAmbulancias-Icones_AcompanharRemocoes.svg' },
    { title: 'ACOMPANHAR SOLICITAÇÃO', link: '/acompanhar/acompanharSolicitacao', icone: 'img/SistemaAmbulancias-Icones_AcompanharSolicitacoes.svg' },
    { title: 'HISTÓRICO GERAL', link: '#', icone: 'img/SistemaAmbulancias-Icones_HistoricoGeral.svg' },
    { title: 'CADASTRAR AMBULÂNCIA', link: '/cadastro', icone: 'img/SistemaAmbulancias-Icones_CadastrarAmbulancia.svg' },
    { title: 'CADASTRAR MOTORISTA', link: '/cadastro/motorista', icone: 'img/SistemaAmbulancias-Icones_CadastrarMotorista.svg' },
    { title: 'CADASTRAR EQUIPE', link: '/cadastro/equipe', icone: 'img/SistemaAmbulancias-Icones_CadastrarEquipe.svg' },
]

onMounted(async () => {
    // if (baseStore.usuario.pamp == 1) router.push('/listagem');

    // baseStore.getSelect('etiologia')
    // baseStore.getSelect('gestante')
    // baseStore.getSelect('racaCor')
    // baseStore.getSelect('escolaridade')
    // baseStore.getSelect('zona')
    // baseStore.getSelect('membrosAfetados')
    // baseStore.getSelect('nivelAmputacaoMsd')
    // baseStore.getSelect('nivelAmputacaoMse')
    // baseStore.getSelect('nivelAmputacaoMid')
    // baseStore.getSelect('nivelAmputacaoMie')

    // baseStore.listaUnidades()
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
    margin-top: 80px;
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