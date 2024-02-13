<template>
    <div>
        <div class="row">
            <div class="col-sm-4 mb-3">
                <label class="form-label">Número da Notificação</label>
                <input class="form-control" :class="v.numero_notificacao.$error ? 'is-invalid' : ''" v-maska
                    data-maska="#########################" v-model="store.dadosEdicao.numero_notificacao" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Tipo de Notificação</label>
                <select class="form-select" :class="v.tipo_notificacao.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.tipo_notificacao">
                    <option value="" disabled>Selecione</option>
                    <option value="0">Não Trauma</option>
                    <option value="1">Trauma</option>
                </select>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Etiologia</label>
                <select class="form-select" :class="v.etiologia_id.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.etiologia_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.etiologia" :key="index" :value="item.id">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data do Procedimento</label>
                <input type="date" class="form-control" :class="v.data_procedimento.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.data_procedimento">
            </div>
        </div>

        <div class="row" v-if="store.dadosEdicao.etiologia_id == 9">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Especifique a etiologia</label>
                <input class="form-control text-uppercase" :class="v.etiologia_outros.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.etiologia_outros">
            </div>
        </div>


        <hr>

        <div class="row">
            <div class="col-sm-2 mb-3">
                <label class="form-label">UF</label>
                <input type="text" class="form-control" :value="store.dadosEdicao.uf" disabled>
            </div>

            <div class="col-sm-6 mb-3">
                <label class="form-label">Município</label>
                <input type="text" class="form-control" :value="store.dadosEdicao.municipio" disabled>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Código IBGE</label>
                <input class="form-control text-uppercase" v-model="store.dadosEdicao.codigo_ibge" disabled>
            </div>
        </div>

        <div class="row align-items-end">
            <div class="col-sm-5 mb-3">
                <label class="form-label">Unidade de Saúde</label>

                <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="unidadeSelecionada"
                    :options="listaUnidades" trackby="NOME_FANTA" none-find="sem resultados"
                    :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'" :minlength="3"
                    clear-btn list-max-height="190" />
                <input v-else type="text" class="form-control"
                    :value="listaUnidades.filter(i => i.COD_UB == store.dadosEdicao.unidade_cnes)[0]['NOME_FANTA']"
                    disabled>

            </div>

            <div class="col-sm-3 mb-3">
                <label class="form-label">CNES</label>

                <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="cnesSelecionado" :options="listaUnidades"
                    trackby="COD_UB" none-find="sem resultados"
                    :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'" :minlength="2"
                    clear-btn list-max-height="190" />
                <input v-else type="text" class="form-control" :value="store.dadosEdicao.unidade_cnes" disabled>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Data do início dos sintomas / data do acidente</label>
                <input type="date" class="form-control" :class="v.data_ocorrencia.$error ? 'is-invalid' : ''"
                    v-model="store.dadosEdicao.data_ocorrencia">
            </div>
        </div>

        <hr>

        <div class="clearfix">
            <button class="btn btn-primary float-end" @click="prosseguir()">
                Prosseguir
                <i class="bi bi-chevron-right"></i>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { vMaska } from "maska"
import { useBaseStore } from '@/stores/base'
import { useEdicaoStore } from '@/stores/edicao'
import { useVuelidate } from '@vuelidate/core'
import { required, minLength, requiredIf } from '@vuelidate/validators'

const baseStore = useBaseStore()
const store = useEdicaoStore()

const dadosEdicao = computed(() => store.dadosEdicao)
const data_ocorrencia = computed(() => store.dadosEdicao.data_ocorrencia)
const selects = computed(() => baseStore.selects)
const listaUnidades = computed(() => baseStore.listaUnidades)

onMounted(() => {
    if (store.dadosEdicao.unidade_cnes) {
        cnesSelecionado.value = listaUnidades.value.filter(i => i.COD_UB == store.dadosEdicao.unidade_cnes)[0]
    }
})


const unidadeSelecionada = ref('')
const cnesSelecionado = ref('')
watch(unidadeSelecionada, (v) => {
    if (v && typeof (v) == 'object') {
        cnesSelecionado.value = v
        store.dadosEdicao.unidade_cnes = v.COD_UB
    }
    else {
        cnesSelecionado.value = ''
        store.dadosEdicao.unidade_cnes = ''
    }
})

watch(cnesSelecionado, (v) => {
    if (v && typeof (v) == 'object') {
        unidadeSelecionada.value = v
        store.dadosEdicao.unidade_cnes = v.COD_UB
    }
    else {
        unidadeSelecionada.value = ''
        store.dadosEdicao.unidade_cnes = ''
    }
})



const etiologia_id = computed(() => store.dadosEdicao.etiologia_id)
watch(etiologia_id, (v) => {
    store.dadosEdicao.etiologia_outros = ''
})

const isOutros = computed(() => {
    if (etiologia_id.value == 9) return true
    else false
})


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

const validaDataOcorrencia = () => {
    if (!data_ocorrencia.value) return true
    else {
        if (limiteData(data_ocorrencia.value)) return true
        else return false
    }
}


const rules = {
    numero_notificacao: { required },
    tipo_notificacao: { required },
    etiologia_id: { required },
    etiologia_outros: { requiredIf: requiredIf(isOutros) },
    data_procedimento: { required, minLength: minLength(10, limiteData) },
    data_ocorrencia: { validaDataOcorrencia },
    unidade_cnes: { required }
}

const v = useVuelidate(rules, dadosEdicao)

const prosseguir = () => {
    v.value.$touch()
    if (v.value.$invalid) console.log('inválido');
    else store.etapa = 2
}
</script>

<style></style>