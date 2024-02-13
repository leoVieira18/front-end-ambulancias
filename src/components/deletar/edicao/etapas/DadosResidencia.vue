<template>
    <div>
        <div class="row">
            <div class="col-sm-3 mb-3">
                <label class="form-label">Nacionalidade</label>
                <input class="form-control" v-model="store.dadosEdicao.paciente.endereco.pais" disabled />
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">UF</label>
                <input class="form-control" v-model="store.dadosEdicao.paciente.endereco.uf" disabled />
            </div>

            <div class="col-sm-5 mb-3">
                <label class="form-label">Município</label>
                <input class="form-control" v-model="store.dadosEdicao.paciente.endereco.municipio" disabled />
            </div>
        </div>

        <div class="row">
            <div class="col-sm-3 mb-3">
                <label class="form-label">CEP</label>
                <input class="form-control text-uppercase" v-maska data-maska="#####-###"
                    v-model="store.dadosEdicao.paciente.endereco.cep">
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Distrito</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.distrito">
            </div>

            <div class="col-sm-5 mb-3">
                <label class="form-label">Bairro</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.bairro">
            </div>

        </div>

        <div class="row">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Logradouro</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.logradouro">
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Número</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.numero"
                    maxlength="10">
            </div>
        </div>

        <div class="row">
            <div class="col-sm-5 mb-3">
                <label class="form-label">Complemento</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.complemento"
                    maxlength="26">
            </div>
            <div class="col-sm-7 mb-3">
                <label class="form-label">Ponto de Referência</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.ponto_referencia"
                    maxlength="46">
            </div>
        </div>

        <div class="row">
            <div class="col-sm-5 mb-3">
                <label class="form-label">Telefone</label>
                <input class="form-control" v-maska data-maska="['(##) ####-####', '(##) #####-####']"
                    v-model="store.dadosEdicao.paciente.telefone[0].numero" placeholder="(DDD) + Telefone ">
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-3 mb-3">
                <label class="form-label">Geo Campo 1</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.geo_campo_um"
                    maxlength="15">
            </div>
            <div class="col-sm-3 mb-3">
                <label class="form-label">Geo Campo 2</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.paciente.endereco.geo_campo_dois"
                    maxlength="15">
            </div>

            <div class="col-sm-6 mb-3">
                <label class="form-label">Zona</label>
                <select class="form-select" v-model="store.dadosEdicao.paciente.endereco.zona">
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
import { computed } from 'vue';
import { vMaska } from "maska"
import { useBaseStore } from '@/stores/base'
import { useEdicaoStore } from '@/stores/edicao'

const baseStore = useBaseStore()
const store = useEdicaoStore()

const selects = computed(() => baseStore.selects)

const anterior = () => {
    store.etapa = 2
}
const prosseguir = () => {
    store.etapa = 4
}

</script>

<style></style>