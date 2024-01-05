<template>
    <div>
        <div class="row">
            <div class="col-sm-3 mb-3">
                <label class="form-label">Nacionalidade</label>
                <input class="form-control" v-model="store.paciente.endereco.pais" disabled />
            </div>

            <div class="col-sm-2 mb-3">
                <label class="form-label">UF</label>
                <select class="form-select" v-model="store.paciente.endereco.uf">
                    <option value="" disabled>Selecione</option>
                    <option :value="item" v-for="(item, index) in listaEstados" :key="index">{{ item }}
                    </option>
                </select>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Município</label>
                <vue3-basic-autocomplete v-model="municipio" :options="listaMunicipios" trackby="Nome"
                    input-class="form-control" :minlength="0" clear-btn />
            </div>

            <div class="col-sm-3 mb-3">
                <label class="form-label">Código IBGE</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.codigo_ibge" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-3 mb-3">
                <label class="form-label">CEP</label>
                <input class="form-control text-uppercase" v-maska data-maska="#####-###"
                    v-model="store.paciente.endereco.cep">
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Distrito</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.distrito">
            </div>

            <div class="col-sm-5 mb-3">
                <label class="form-label">Bairro</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.bairro">
            </div>

        </div>

        <div class="row">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Logradouro</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.logradouro">
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Número</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.numero" maxlength="10">
            </div>
        </div>

        <div class="row">
            <div class="col-sm-5 mb-3">
                <label class="form-label">Complemento</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.complemento" maxlength="26">
            </div>
            <div class="col-sm-7 mb-3">
                <label class="form-label">Ponto de Referência</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.ponto_referencia"
                    maxlength="46">
            </div>
        </div>

        <div class="row">
            <div class="col-sm-5 mb-3">
                <label class="form-label">Telefone</label>
                <input class="form-control" v-maska data-maska="['(##) ####-####', '(##) #####-####']"
                    v-model="store.paciente.telefone.numero" placeholder="(DDD) + Telefone ">
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-3 mb-3">
                <label class="form-label">Geo Campo 1</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.geo_campo_um" maxlength="15">
            </div>
            <div class="col-sm-3 mb-3">
                <label class="form-label">Geo Campo 2</label>
                <input class="form-control text-uppercase" v-model="store.paciente.endereco.geo_campo_dois" maxlength="15">
            </div>

            <div class="col-sm-6 mb-3">
                <label class="form-label">Zona</label>
                <select class="form-select" v-model="store.paciente.endereco.zona">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.zona" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
        </div>

        <hr>

        <div class="clearfix">
            <button class="btn btn-secondary float-start" @click="anterior()">
                <i class="bi bi-chevron-left"></i>
                Anterior
            </button>
            <button class="btn btn-primary float-end" @click="prosseguir()">
                Prosseguir
                <i class="bi bi-chevron-right"></i>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { vMaska } from "maska"
import estados from '@/components/shared/estados.json'
import municipios from '@/components/shared/municipios.json'
import { useBaseStore } from '@/stores/base'
import { useNotificacaoStore } from '@/stores/notificacao'
import DadosGerais from './DadosGerais.vue';
import DadosClinicos from './DadosClinicos.vue';

const baseStore = useBaseStore()
const store = useNotificacaoStore()

const listaEstados = computed(() => estados.estados.map(i => i.sigla))
const listaMunicipios = computed(() => municipios.data.filter(i => i.Uf == store.paciente.endereco.uf))

const selects = computed(() => baseStore.selects)

const uf = computed(() => store.paciente.endereco.uf)
const municipio = ref(null)

onMounted(() => {
    municipio.value = listaMunicipios.value.filter(i => i.Nome == store.paciente.endereco.municipio)[0]
})

watch(uf, (v) => {
    municipio.value = null
    store.paciente.endereco.municipio = ''
    store.paciente.endereco.codigo_ibge = ''
})

watch(municipio, (v) => {
    if (v && typeof (v) == 'object') {
        store.paciente.endereco.municipio = v.Nome
        store.paciente.endereco.codigo_ibge = v.Codigo
    }
    else {
        store.paciente.endereco.municipio = ''
        store.paciente.endereco.codigo_ibge = ''
    }
})

const anterior = () => {
    store.etapa = 2
}
const prosseguir = () => {
    store.etapa = 4
}

</script>

<style></style>