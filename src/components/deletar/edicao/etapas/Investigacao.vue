<template>
    <div>
        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Data da Investigação</label>
                <input type="date" class="form-control" :class="v.data_investigacao.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.investigacao.data_investigacao">
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Membros afetados</label>
                <select class="form-select" :class="v.membros_afetados_id.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.investigacao.membros_afetados_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.membrosAfetados" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
        </div>

        <div class="row" v-if="membrosafetados">
            <div class="col-sm-6 mb-3" v-if="membrosafetados == 1 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MSD</label>
                <select class="form-select" v-model="store.dadosEdicao.investigacao.nivel_amputacao_msd_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMsd" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>

            <div class="col-sm-6 mb-3" v-if="membrosafetados == 2 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MSE</label>
                <select class="form-select" v-model="store.dadosEdicao.investigacao.nivel_amputacao_mse_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMse" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>

            <div class="col-sm-6 mb-3" v-if="membrosafetados == 3 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MID</label>
                <select class="form-select" v-model="store.dadosEdicao.investigacao.nivel_amputacao_mid_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMid" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>

            <div class="col-sm-6 mb-3" v-if="membrosafetados == 4 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MIE</label>
                <select class="form-select" v-model="store.dadosEdicao.investigacao.nivel_amputacao_mie_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMie" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Lesão relacionada ao trabalho</label>
                <select class="form-select" :class="v.lesao_relacionada_trabalho.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.investigacao.lesao_relacionada_trabalho">
                    <option value="" disabled>Selecione</option>
                    <option :value="0">Ignorado</option>
                    <option :value="1">Sim</option>
                    <option :value="2">Não</option>
                </select>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Evolução do caso</label>
                <select class="form-select" :class="v.evolucao_caso.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.investigacao.evolucao_caso">
                    <option value="" disabled>Selecione</option>
                    <option :value="0">Ignorado</option>
                    <option :value="1">Alta</option>
                    <option :value="2">Óbito</option>
                </select>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-6 mb-3" v-if="store.dadosEdicao.investigacao.evolucao_caso == 2">
                <label class="form-label">Data do óbito</label>

                <input type="date" class="form-control" :class="v.data_obito.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.investigacao.data_obito">
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Data do encerramento</label>
                <input type="date" class="form-control" :class="v.data_encerramento.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.investigacao.data_encerramento">

            </div>
        </div>

        <hr>

        <div class="clearfix">
            <button class="btn btn-secondary float-start" @click="anterior()">
                <i class="bi bi-chevron-left"></i>
                Anterior
            </button>
            <button class="btn btn-success float-end" @click="finalizar()">
                Finalizar
                <i class="bi bi-check2"></i>
            </button>
        </div>


    </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useBaseStore } from '@/stores/base'
import { useEdicaoStore } from '@/stores/edicao'
import { useVuelidate } from '@vuelidate/core'
import { required, requiredIf, minLength } from '@vuelidate/validators'

const baseStore = useBaseStore()
const store = useEdicaoStore()

const investigacao = computed(() => store.dadosEdicao.investigacao)
const selects = computed(() => baseStore.selects)

const evolucao = computed(() => store.dadosEdicao.investigacao.evolucao_caso)
watch(evolucao, (v) => {
    store.dadosEdicao.investigacao.data_obito = ''
})

const membrosafetados = computed(() => store.dadosEdicao.investigacao.membros_afetados_id)


const limiteData = (value) => {
    if (value.length < 10) return false
    let d = value.split('-')
    let data = new Date(
        parseInt(d[0]),
        parseInt(d[1]) - 1,
        parseInt(d[2])
    )

    if (data.getTime() > new Date().getTime()) return false
    if (data.getTime() < 946778400000) return false

    return true
}

const isObito = computed(() => {
    if (evolucao.value == 2) return true
    else false
})


const rules = {
    data_investigacao: { required, minLength: minLength(10), limiteData },
    membros_afetados_id: { required },
    lesao_relacionada_trabalho: { required },
    evolucao_caso: { required },
    data_obito: { requiredIf: requiredIf(isObito) },
    data_encerramento: { required, minLength: minLength(10), limiteData },
}

const v = useVuelidate(rules, investigacao)


const anterior = () => {
    store.etapa = 3
}

const finalizar = () => {
    v.value.$touch()
    if (v.value.$invalid) console.log('inválido');
    else store.salvaEdicao()
}
</script>

<style></style>