<template>
    <div class="box-branco listagem-container">
        <Titulo nome="Listagem de notificações" icone="bi-file-earmark-text" />

        <div class="row align-items-end">
            <div class="col-sm-3 col-lg-2 mb-3">
                <label class="form-label">Data Início</label>
                <input type="date" class="form-control" v-model="dataInicio">
            </div>
            <div class="col-sm-3 col-lg-2 mb-3">
                <label class="form-label">Data Fim</label>
                <input type="date" class="form-control" v-model="dataFim">
            </div>

            <div class="col mb-3">
                <button class="btn btn-primary" @click="pesquisar()">Pesquisar</button>
            </div>
        </div>

        <hr>

        <div v-if="listagem">
            <p>
                <strong>Resultados</strong>: {{ listagem.length }}
            </p>

            <p class="text-muted" v-if="listagem.length == 0">
                Não foram encontrados resultados para o intervalo pesquisado.
            </p>

            <Excel v-if="listagem.length > 0" class="btn btn-sm mb-3 btn-outline-success" name="exportacao.xls"
                :data="listagem" :fields="colunas">
                <i class="bi bi-file-earmark-excel-fill"></i> Exportar para
                excel
            </Excel>

            <div class="table-responsive" v-if="listagem.length > 0">
                <table class="table table-bordered table-hover">
                    <thead class="thead-listagem">
                        <tr>
                            <th scope="col"></th>
                            <th scope="col">Data Procedimento</th>
                            <th scope="col">Número Notificação</th>
                            <th scope="col">Tipo</th>
                            <th scope="col">Etiologia</th>
                            <th scope="col">Paciente</th>
                            <th scope="col">Nascimento</th>
                            <th scope="col">Membros Afetados</th>
                            <th scope="col">Evolução</th>
                            <th scope="col">Data Encerramento</th>
                            <th scope="col"></th>
                        </tr>
                    </thead>

                    <tbody class="tbody-listagem">
                        <tr v-for="(item, index) in listagem" :key="index">
                            <td>
                                <button class="btn btn-sm btn-primary" @click="verMais(item.id)">+</button>
                            </td>
                            <td>
                                {{ item.data_procedimento.substr(0, 10).split('-').reverse().join('/') }}
                            </td>
                            <td>
                                {{ item.numero_notificacao }}
                            </td>
                            <td>
                                <span v-if="item.tipo_notificacao == 0">Não Trauma</span>
                                <span v-else>Trauma</span>
                            </td>
                            <td>
                                {{ selects.etiologia.filter(i => i.id == item.etiologia_id)[0]['valor'] }}
                            </td>
                            <td>
                                {{ item.nome }}
                            </td>
                            <td>
                                {{ item.dt_nasc.split('-').reverse().join('/') }}
                            </td>
                            <td>
                                {{ item.membros_afetados }}
                            </td>
                            <td>
                                <span v-if="item.evolucao_caso == 0">Ignorado</span>
                                <span v-if="item.evolucao_caso == 1">Alta</span>
                                <span v-if="item.evolucao_caso == 2">Óbito</span>
                            </td>
                            <td>
                                {{ item.data_encerramento.substr(0, 10).split('-').reverse().join('/') }}
                            </td>
                            <td>
                                <button v-if="baseStore.usuario.pamp == 2" class="btn btn-sm btn-danger"
                                    @click="edicao(item.id)">Editar</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <vue-modality ref="modalVerMais" title="Ver mais" centered width="690px" hide-cancel ok-title="Fechar"
            @ok="modalVerMais.hide()">
            <VerMais v-if="itemSelecionado" :item="itemSelecionado" />
        </vue-modality>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import Titulo from '@/components/layout/Titulo.vue'
import VerMais from '@/components/listagem/VerMais.vue'
import Excel from '@/components/shared/Excel.vue'
import axios from '@/axios/axios-api'
import { useBaseStore } from '@/stores/base'

const baseStore = useBaseStore()

const dataInicio = ref('')
const dataFim = ref('')

const listagem = ref(null)
const itemSelecionado = ref(null)

const selects = computed(() => baseStore.selects)

const modalVerMais = ref(null)

onMounted(() => {
    dataInicio.value = new Date().toISOString().split('T')[0]
    dataFim.value = new Date().toISOString().split('T')[0]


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
})

const pesquisar = async () => {
    listagem.value = null
    baseStore.error = null
    baseStore.loading = true

    let config = {
        headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
    }

    try {
        const resp = await axios.get(`/lista/${dataInicio.value}/${dataFim.value}/${baseStore.usuario.cnes}`, config)
        baseStore.loading = false
        if (resp.data.success) listagem.value = resp.data.content
        else baseStore.error = { status: false, msg: resp.data.content }
    }
    catch (e) {
        baseStore.loading = false
        baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
    }
}

const colunas = {
    "Data Ocorrência": {
        field: "data_ocorrencia",
        callback: (value) => {
            if (value) return `${value.substr(0, 10).split('-').reverse().join('/')}`;
            return ''
        },
    },
    "Data Procedimento": {
        field: "data_procedimento",
        callback: (value) => {
            return `${value.substr(0, 10).split('-').reverse().join('/')}`;
        },
    },
    "Número Notificação": "numero_notificacao",
    "Tipo": {
        field: "tipo_notificacao",
        callback: (value) => {
            if (value == 0) return 'Não Trauma';
            return 'Trauma';
        },
    },
    "Etiologia": {
        field: "etiologia_id",
        callback: (value) => {
            let dado = selects.value.etiologia.filter(i => i.id == value)[0]['valor']
            return dado;
        },
    },
    'Etiologia Outros': "etiologia_outros",
    Paciente: "nome",
    "Data de Nascimento": {
        field: "dt_nasc",
        callback: (value) => {
            return `${value.split('-').reverse().join('/')}`;
        },
    },
    "Membros Afetados": "membros_afetados",
    "Nível MSD": "nivel_amputacao_msd",
    "Nível MSE": "nivel_amputacao_mse",
    "Nível MID": "nivel_amputacao_mid",
    "Nível MIE": "nivel_amputacao_mie",

    "Evolução do Caso": {
        field: "evolucao_caso",
        callback: (value) => {
            if (value == 0) return 'Ignorado'
            if (value == 1) return 'Alta'
            return 'Óbito'
        },
    },
    "Data Obito": {
        field: "data_obito",
        callback: (value) => {
            return `${value.substr(0, 10).split('-').reverse().join('/')}`;
        },
    },
    "Data Encerramento": {
        field: "data_encerramento",
        callback: (value) => {
            return `${value.substr(0, 10).split('-').reverse().join('/')}`;
        },
    }
}

const verMais = async (id) => {
    baseStore.error = null
    baseStore.loading = true;
    itemSelecionado.value = null

    let config = {
        headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
    }

    try {
        const resp = await axios.get(`/busca/${id}`, config)
        baseStore.loading = false;
        if (resp.data.success) {
            itemSelecionado.value = resp.data.content
            modalVerMais.value.open()
        }
        else baseStore.error = { status: false, msg: resp.data.content }
    }
    catch (e) {
        baseStore.loading = false;
        baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
    }
}

const edicao = (id) => {
    window.open(`/hospitalar/notificacaoAmputacao/#/edicao/${id}`, '_blank').focus();
}

</script>

<style>
.listagem-container {
    width: 99%;
    max-width: 1400px;
    margin: 0 auto;
}

.thead-listagem tr th {
    font-weight: bold;
    font-size: 12px;
    text-align: center;
    background-color: #efefef;
    vertical-align: middle;
}

.tbody-listagem tr td {
    font-size: 12px;
    text-align: center;
    vertical-align: middle;
}
</style>