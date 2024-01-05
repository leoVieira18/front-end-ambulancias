<template>
    <div>
        <div class="row">
            <div class="col-sm-4 mb-3">
                <label class="form-label">Número da Notificação</label>
                <input class="form-control" :value="props.item.numero_notificacao" disabled>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Tipo de Notificação</label>
                <select class="form-select" v-model="props.item.tipo_notificacao" disabled>
                    <option value="" disabled>Selecione</option>
                    <option value="0">Não Trauma</option>
                    <option value="1">Trauma</option>
                </select>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-8 mb-3">
                <label class="form-label">Etiologia</label>
                <select class="form-select" v-model="props.item.etiologia_id" disabled>
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.etiologia" :key="index" :value="item.id">{{ item.valor }}
                    </option>
                </select>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Etiologia Outros</label>
                <input class="form-control" :value="props.item.etiologia_outros" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data Ocorrência</label>
                <input class="form-control"
                    :value="props.item.data_ocorrencia ? props.item.data_ocorrencia.substr(0, 10).split('-').reverse().join('/') : ''"
                    disabled>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Data do Procedimento</label>
                <input class="form-control"
                    :value="props.item.data_procedimento ? props.item.data_procedimento.substr(0, 10).split('-').reverse().join('/') : ''"
                    disabled>
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-4 mb-3">
                <label class="form-label">CPF do Paciente</label>
                <input class="form-control" :value="props.item.paciente.sms_paciente.cpf" disabled>
            </div>
            <div class="col-sm-8 mb-3">
                <label class="form-label">Nome do Paciente</label>
                <input class="form-control" :value="props.item.paciente.sms_paciente.nome" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">CNS</label>
                <input class="form-control" :value="props.item.paciente.sms_paciente.cns" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data de Nascimento</label>
                <input class="form-control" :value="props.item.paciente.sms_paciente.dt_nasc.split('-').reverse().join('/')"
                    disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Telefone</label>
                <input class="form-control"
                    :value="props.item.paciente.telefone.length > 0 ? props.item.paciente.telefone[0].numero : ''" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Escolaridade</label>
                <select class="form-select" v-model="props.item.paciente.escolaridade_id" disabled>
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.escolaridade" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-8 mb-3">
                <label class="form-label">Nome da mãe</label>
                <input class="form-control" :value="props.item.paciente.sms_paciente.nome_mae" disabled>
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-4 mb-3">
                <label class="form-label">País</label>
                <input class="form-control" :value="props.item.paciente.endereco.pais" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Município</label>
                <input class="form-control" :value="props.item.paciente.endereco.municipio" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">CEP</label>
                <input class="form-control" :value="props.item.paciente.endereco.cep" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Distrito</label>
                <input class="form-control" :value="props.item.paciente.endereco.distrito" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Bairro</label>
                <input class="form-control" :value="props.item.paciente.endereco.bairro" disabled>
            </div>
            <div class="col-sm-8 mb-3">
                <label class="form-label">Logradouro</label>
                <input class="form-control" :value="props.item.paciente.endereco.logradouro" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Número</label>
                <input class="form-control" :value="props.item.paciente.endereco.numero" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Complemento</label>
                <input class="form-control" :value="props.item.paciente.endereco.complemento" disabled>
            </div>
            <div class="col-sm-8 mb-3">
                <label class="form-label">Ponto de Referência</label>
                <input class="form-control" :value="props.item.paciente.endereco.ponto_referencia" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Geo Campo 1</label>
                <input class="form-control" :value="props.item.paciente.endereco.geo_campo_um" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Geo Campo 2</label>
                <input class="form-control" :value="props.item.paciente.endereco.geo_campo_dois" disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Zona</label>
                <select class="form-select" v-model="props.item.paciente.endereco.zona" disabled>
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.zona" :value="item.id" :key="index">{{ item.valor }}
                    </option>
                </select>
            </div>
        </div>

        <hr>

        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Data da Investigação</label>
                <input class="form-control"
                    :value="props.item.investigacao.data_investigacao ? props.item.investigacao.data_investigacao.substr(0, 10).split('-').reverse().join('/') : ''"
                    disabled>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Membros Afetados</label>
                <input class="form-control" :value="props.item.investigacao.membros_afetados" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-6 mb-3">
                <label class="form-label">Nível MSD</label>
                <input class="form-control" :value="props.item.investigacao.nivel_amputacao_msd" disabled>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Nível MSE</label>
                <input class="form-control" :value="props.item.investigacao.nivel_amputacao_mse" disabled>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Nível MID</label>
                <input class="form-control" :value="props.item.investigacao.nivel_amputacao_mid" disabled>
            </div>
            <div class="col-sm-6 mb-3">
                <label class="form-label">Nível MIE</label>
                <input class="form-control" :value="props.item.investigacao.nivel_amputacao_mie" disabled>
            </div>
        </div>

        <div class="row">
            <div class="col-sm-4 mb-3">
                <label class="form-label">Lesão relacionada ao trabalho</label>
                <select class="form-select" v-model="props.item.investigacao.lesao_relacionada_trabalho" disabled>
                    <option value="" disabled>Selecione</option>
                    <option :value="0">Ignorado</option>
                    <option :value="1">Sim</option>
                    <option :value="2">Não</option>
                </select>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Evolução do caso</label>
                <select class="form-select" v-model="props.item.investigacao.evolucao_caso" disabled>
                    <option value="" disabled>Selecione</option>
                    <option :value="0">Ignorado</option>
                    <option :value="1">Alta</option>
                    <option :value="2">Óbito</option>
                </select>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Data de Óbito</label>
                <input class="form-control"
                    :value="props.item.investigacao.data_obito ? props.item.investigacao.data_obito.substr(0, 10).split('-').reverse().join('/') : ''"
                    disabled>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data de Encerramento</label>
                <input class="form-control"
                    :value="props.item.investigacao.data_encerramento ? props.item.investigacao.data_encerramento.substr(0, 10).split('-').reverse().join('/') : ''"
                    disabled>
            </div>
        </div>



    </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps(['item'])
import { useBaseStore } from '@/stores/base'
const baseStore = useBaseStore()

const selects = computed(() => baseStore.selects)
</script>

<style></style>