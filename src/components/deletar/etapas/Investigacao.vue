<template>
    <div>
        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Data da Investigação</label>
                <div class="input-group">
                    <input type="date" class="form-control" :class="v.data_investigacao.$error ? 'is-invalid' : ''"
                        v-model="store.investigacao.data_investigacao">

                    <button class="btn btn-secondary input-group-text" @click="setHoje('data_investigacao')">Hoje</button>
                </div>
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Membros afetados</label>
                <select class="form-select" :class="v.membros_afetados_id.$error ? 'is-invalid' : ''"
                    v-model="store.investigacao.membros_afetados_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.membrosAfetados" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
        </div>

        <div class="row" v-if="membrosafetados">
            <div class="col-sm-6 mb-3" v-if="membrosafetados == 1 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MSD</label>
                <select class="form-select" v-model="store.investigacao.nivel_amputacao_msd_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMsd" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>

            <div class="col-sm-6 mb-3" v-if="membrosafetados == 2 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MSE</label>
                <select class="form-select" v-model="store.investigacao.nivel_amputacao_mse_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMse" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>

            <div class="col-sm-6 mb-3" v-if="membrosafetados == 3 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MID</label>
                <select class="form-select" v-model="store.investigacao.nivel_amputacao_mid_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.nivelAmputacaoMid" :value="item.id" :key="index">{{ item.valor
                    }}
                    </option>
                </select>
            </div>

            <div class="col-sm-6 mb-3" v-if="membrosafetados == 4 || membrosafetados == 5">
                <label class="form-label">Nível de amputação do MIE</label>
                <select class="form-select" v-model="store.investigacao.nivel_amputacao_mie_id">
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
                    v-model="store.investigacao.lesao_relacionada_trabalho">
                    <option value="" disabled>Selecione</option>
                    <option :value="0">Ignorado</option>
                    <option :value="1">Sim</option>
                    <option :value="2">Não</option>
                </select>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Evolução do caso</label>
                <select class="form-select" :class="v.evolucao_caso.$error ? 'is-invalid' : ''"
                    v-model="store.investigacao.evolucao_caso">
                    <option value="" disabled>Selecione</option>
                    <option :value="0">Ignorado</option>
                    <option :value="1">Alta</option>
                    <option :value="2">Óbito</option>
                </select>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-6 mb-3" v-if="store.investigacao.evolucao_caso == 2">
                <label class="form-label">Data do óbito</label>
                <div class="input-group">
                    <input type="date" class="form-control" :class="v.data_obito.$error ? 'is-invalid' : ''"
                        v-model="store.investigacao.data_obito">
                    <button class="btn btn-secondary input-group-text" @click="setHoje('data_obito')">Hoje</button>
                </div>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Data do encerramento</label>
                <div class="input-group">
                    <input type="date" class="form-control" :class="v.data_encerramento.$error ? 'is-invalid' : ''"
                        v-model="store.investigacao.data_encerramento">
                    <button class="btn btn-secondary input-group-text" @click="setHoje('data_encerramento')">Hoje</button>
                </div>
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
import { useNotificacaoStore } from '@/stores/notificacao'
import { useVuelidate } from '@vuelidate/core'
import { required, requiredIf, minLength } from '@vuelidate/validators'

const baseStore = useBaseStore()
const store = useNotificacaoStore()

const investigacao = computed(() => store.investigacao)
const selects = computed(() => baseStore.selects)

const evolucao = computed(() => store.investigacao.evolucao_caso)
watch(evolucao, (v) => {
    store.investigacao.data_obito = ''
})

const membrosafetados = computed(() => store.investigacao.membros_afetados_id)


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

const setHoje = (payload) => {
    store.investigacao[payload] = new Date().toISOString().split("T")[0]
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
    else {
        let dados = {
            dados_gerais: {
                ...store.dados_gerais,
            },
            paciente: {
                ...store.paciente
            },
            investigacao: {
                ...store.investigacao
            }
        }

        // dados.paciente.telefone.numero = dados.paciente.telefone.numero.replace(/[^\d]+/g, "")

        if (dados.dados_gerais.data_ocorrencia == '') delete dados.dados_gerais.data_ocorrencia
        if (dados.investigacao.data_obito == '') delete dados.investigacao.data_obito

        if (dados.investigacao.nivel_amputacao_msd_id == '') delete dados.investigacao.nivel_amputacao_msd_id
        if (dados.investigacao.nivel_amputacao_mse_id == '') delete dados.investigacao.nivel_amputacao_mse_id
        if (dados.investigacao.nivel_amputacao_mid_id == '') delete dados.investigacao.nivel_amputacao_mid_id
        if (dados.investigacao.nivel_amputacao_mie_id == '') delete dados.investigacao.nivel_amputacao_mie_id

        store.salvar(dados)
    }
}
</script>

<style></style>