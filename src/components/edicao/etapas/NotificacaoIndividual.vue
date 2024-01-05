<template>
    <div>
        <div class="row align-items-end">
            <div class="col-sm-4 mb-3">
                <label class="form-label">CPF do Paciente</label>
                <input class="form-control" v-maska data-maska="###########" :value="paciente.sms_paciente.cpf" disabled>
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Nome do Paciente</label>
                <input class="form-control text-uppercase" :value="paciente.sms_paciente.nome" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data de Nascimento</label>
                <input class="form-control" :value="paciente.sms_paciente.dt_nasc.split('-').reverse().join('/')" disabled>
            </div>
        </div>
        <div class="row">
            <div class="col-sm-4 mb-3">
                <label class="form-label">Gestante?</label>
                <select class="form-select" v-model="store.dadosEdicao.paciente.gestante_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.gestante" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Raça / Cor</label>
                <select class="form-select" :class="v.raca_cor_id.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.paciente.raca_cor_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.racaCor" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">CNS</label>
                <input class="form-control" :value="paciente.sms_paciente.cns" disabled>
            </div>
        </div>
        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Escolaridade</label>
                <select class="form-select" :class="v.escolaridade_id.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.paciente.escolaridade_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.escolaridade" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Nome da mãe</label>
                <input class="form-control" :value="paciente.sms_paciente.nome_mae" disabled>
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
import { computed } from 'vue'
import { vMaska } from "maska"
import { useVuelidate } from '@vuelidate/core'
import { required, requiredIf } from '@vuelidate/validators'

import { useBaseStore } from '@/stores/base'
import { useEdicaoStore } from '@/stores/edicao'
const baseStore = useBaseStore()
const store = useEdicaoStore()

const paciente = computed(() => store.dadosEdicao.paciente)
const selects = computed(() => baseStore.selects)

const rules = {
    raca_cor_id: { required },
    escolaridade_id: { required },
}

const v = useVuelidate(rules, paciente)

const anterior = () => {
    store.etapa = 1
}
const prosseguir = () => {
    v.value.$touch()
    if (v.value.$invalid) console.log('inválido');
    else store.etapa = 3
}
</script>

<style></style>