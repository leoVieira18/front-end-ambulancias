<template>
    <div>
        <div class="row align-items-end">
            <div class="col-sm-4 mb-3">
                <label class="form-label">CPF do Paciente</label>
                <input class="form-control" v-maska data-maska="###########" v-model="store.cpf">
            </div>
            <div class="col mb-3">
                <button class="btn btn-primary" @click="store.consultarCadweb()">Pesquisar</button>
            </div>
        </div>

        <hr v-if="store.resgistrosAnteriores">

        <div v-if="store.resgistrosAnteriores" class="alert alert-warning mb-3" role="alert">
            Já existe registro(s) para esse paciente:
        </div>

        <div class="table-responsive" v-if="store.resgistrosAnteriores">
            <table class="table table-bordered table-hover">
                <thead class="thead-listagem">
                    <tr>
                        <th scope="col">Data do Registro</th>
                        <th scope="col">Unidade de Saúde</th>
                        <th scope="col">Membros Afetados</th>
                        <th scope="col">Nível de Amputação</th>
                    </tr>
                </thead>

                <tbody class="tbody-listagem">
                    <tr v-for="(item, index) in store.resgistrosAnteriores" :key="index">
                        <td>
                            {{ item.data_registro.substr(0, 10).split('-').reverse().join('/') }}
                        </td>
                        <td>
                            {{ item.unidade_nome }}
                        </td>
                        <td>
                            {{ item.membros_afetados_valor }}
                        </td>
                        <td>
                            <span v-if="item.membros_afetados_id == 1">{{ item.nivel_amputacao_msd_valor }}</span>
                            <span v-if="item.membros_afetados_id == 2">{{ item.nivel_amputacao_mse_valor }}</span>
                            <span v-if="item.membros_afetados_id == 3">{{ item.nivel_amputacao_mid_valor }}</span>
                            <span v-if="item.membros_afetados_id == 4">{{ item.nivel_amputacao_mie_valor }}</span>
                            <span v-if="item.membros_afetados_id == 5">
                                MSD: {{ item.nivel_amputacao_msd_valor ? item.nivel_amputacao_msd_valor : '-- ' }},
                                MSE: {{ item.nivel_amputacao_mse_valor ? item.nivel_amputacao_mse_valor : '-- ' }},
                                MID: {{ item.nivel_amputacao_mid_valor ? item.nivel_amputacao_mid_valor : '-- ' }},
                                MIE: {{ item.nivel_amputacao_mie_valor ? item.nivel_amputacao_mie_valor : '-- ' }},
                            </span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Nome do Paciente</label>
                <input class="form-control text-uppercase" :value="store.dadosCadsus?.dados.nomeCompleto" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data de Nascimento</label>
                <input class="form-control" :value="store.dadosCadsus?.dados.dataNascimento.split('-').reverse().join('/')"
                    disabled>
            </div>
        </div>
        <div class="row">
            <div class="col-sm-2 mb-3">
                <label class="form-label">Idade</label>
                <input class="form-control text-uppercase" :value="store.dadosCadsus?.dados.idade" disabled>
            </div>
            <div class="col-sm-2 mb-3">
                <label class="form-label">Sexo</label>
                <input class="form-control" :value="store.dadosCadsus?.dados.sexo" disabled>
            </div>
            <div class="col-sm-4 mb-3" v-if="store.dadosCadsus && store.dadosCadsus?.dados.sexo == 'F'">
                <label class="form-label">Gestante?</label>
                <select class="form-select" :class="v.gestante.$error ? 'is-invalid' : ''"
                    v-model="store.paciente.gestante_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.gestante" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Raça / Cor</label>
                <select class="form-select" :class="v.raca_cor.$error ? 'is-invalid' : ''"
                    v-model="store.paciente.raca_cor">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.racaCor" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">CNS</label>
                <input class="form-control" :value="store.paciente.numero_cartao_sus" disabled>
            </div>
        </div>
        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Escolaridade</label>
                <select class="form-select" :class="v.escolaridade.$error ? 'is-invalid' : ''"
                    v-model="store.paciente.escolaridade">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.escolaridade" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Nome da mãe</label>
                <input class="form-control" :value="store.paciente.nome_mae" disabled>
            </div>
        </div>

        <hr>

        <div class="clearfix">
            <button class="btn btn-secondary float-start" @click="anterior()">
                <i class="bi bi-chevron-left"></i>
                Anterior
            </button>
            <button class="btn btn-primary float-end" @click="prosseguir()" :disabled="!store.dadosCadsus">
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
import { useNotificacaoStore } from '@/stores/notificacao'
const baseStore = useBaseStore()
const store = useNotificacaoStore()

const paciente = computed(() => store.paciente)
const selects = computed(() => baseStore.selects)

const isFemale = computed(() => {
    if (paciente.value.sexo == 'F') return true
    else return false
})

const rules = {
    gestante: { requiredIf: requiredIf(isFemale) },
    raca_cor: { required },
    escolaridade: { required },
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

<style>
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