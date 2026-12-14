<template>
    <vue-modality ref="regular" class="regular" title="" centered width="80%" hide-footer @hide="delBloqueio()">
       



        <div>
            <Titulo nome="Liberação ambulância da central para a solicitante" />
        </div>



        <div class="modal-regular-container">
            <div class="row">
                <div class="col-sm-12 text-center mb-3">
                    <h5>
                        <strong>Unidade Solicitante: </strong>{{ props.item.unidade_solicitante.NOME_FANTA }}
                    </h5>
                </div>
            </div>
            <div class="box-sol text-center">
                <div class="row mb-4">
                    <div class="col">
                        <strong>Data Solicitação: </strong>{{ formattedDate(props.item.dhSolicitacao) }}
                    </div>

                    <div class="col">
                        <span><strong>Telefone de Contato da Unidade: </strong>{{
                            formattedTel(props.item.unidade_solicitante.TELEFONE) }}</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col">
                        <span><strong>Profissional Solicitante: </strong>{{ props.item.nomeProfissional }}</span>
                    </div>

                    <div class="col">
                        <span><strong>Telefone de Contato: </strong>{{ props.item.telefoneProfissional }}</span>
                    </div>
                </div>
            </div>
            <div>
                <Titulo nome="Informações do Paciente" />
            </div>
            <div class="row">
                <div class="col-sm-12 text-center mb-3">
                    <h5 style="color: #004a80">
                        <strong>Dados do Paciente
                            <img v-if="props.item.paciente.idade < 12" src="/img/Icone-PacienteInfantil.svg"
                                style="height: 40px;margin: 0 0 10px 0;" />
                        </strong>
                    </h5>
                </div>
            </div>
            <div class="box-dadosSol">
                <div class="row mb-3">
                    <div class="col-6">
                        <span><strong>Nome do Paciente: </strong>{{ props.item.paciente?.nome }}</span>
                    </div>
                    <div v-if="!props.item.paciente?.iddMeses" class="col-2">
                        <span><strong>Idade: </strong>{{ props.item.paciente?.idade }} anos</span>
                    </div>
                    <div v-else class="col-2">
                        <span><strong>Idade: </strong>{{ props.item.paciente?.iddMeses }} meses</span>
                    </div>
                    <div class="col-2">
                        <span><strong>CPF: </strong></span>
                        <span v-if="props.item.paciente?.cpfPaciente">{{
                            props.item.paciente?.cpfPaciente
                            }}</span>
                        <span v-else>Não Informado</span>
                    </div>
                    <div class="col-2">
                        <span><strong>Sexo: </strong></span>
                        <span v-if="props.item.paciente?.sexo == '1'">Masculino</span>
                        <span v-else-if="props.item.paciente?.sexo == '2'">Feminino</span>
                        <span v-else>Outros</span>
                    </div>
                </div>
                <div class="row mb-3">
                    <div v-if="props.item.paciente?.justificativa" class="col-6">
                        <span><strong>Justificativa da ausência do CPF: </strong></span>
                        <span> {{ props.item.paciente?.justificativa }}</span>
                    </div>
                </div>
                <div class="row mb-3">
                    <div v-if="props.item.tipoAmbulancia == 'CEGONHA'" class="col-6">
                        <span><strong>Unidade de Referencia Cegonha Carioca: </strong></span>
                        <span>H da mulher mariska ribeiro</span>
                        <span> {{ props.item.unidadeCegonhaCarioca }}</span>
                    </div>

                    <div v-if="props.item.paciente?.justificativa" class="col-6">
                        <span><strong>Idade Gestacional: </strong></span>
                        <span> Entre 20 e 35 semanas </span>
                        <span> {{ props.item.idOpcaoIdadeGestacional }}</span>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-12 text-center mb-3">
                    <h5 style="color: #004a80">
                        <strong>Dados Clínicos</strong>
                    </h5>
                </div>
            </div>
            <div>
                <table class="table table-bordered text-center">
                    <thead>
                        <tr class="table-secondary">
                            <th>PA</th>
                            <th>FC</th>
                            <th>FR</th>
                            <th>TEMP</th>
                            <th>GLASGOW</th>
                            <th>PESO</th>
                            <th>VENTILAÇÃO</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{{ props.item.pa }} mmHg</td>
                            <td>{{ props.item.fc }} bpm</td>
                            <td>{{ props.item.fr }} irpm</td>
                            <td>{{ props.item.temp }} ºC</td>
                            <td>{{ props.item.glasgowValor }}</td>
                            <td>{{ props.item.peso }} kg</td>
                            <td>{{ props.item.ventilacao }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div>
                <strong>Classificação de Risco:</strong>  {{
                    props.item.classificacaoRisco
                }}
            </div>
            <div><strong>CID Diagnóstico:</strong> {{ props.item.cid10 }}</div>
            <div>
                <strong> Teste de antígeno para COVID: </strong>
                <span v-if="props.item.testeAntigeno == 1">Sem Informação</span>
                <span v-else-if="props.item.testeAntigeno == 2">Positivo</span>
                <span v-else>Negativo</span>
            </div>
            <div class="row mt-4">
                <div class="col-sm-12 text-start">
                    <h5 style="color: #004a80">
                        <strong>Histórico</strong>
                    </h5>
                </div>
            </div>
            <hr />
            <span class="quebra-linha">
                {{ props.item.historico }}
            </span>
            <div class="row mt-4">
                <div class="col-sm-12 text-start">
                    <h5 style="color: #004a80">
                        <strong>Hipótese Diagnóstica</strong>
                    </h5>
                </div>
            </div>
            <hr />
            <span class="quebra-linha">
                {{ props.item.hipoteseDiagnostica }}
            </span>
            <div class="row mt-4">
                <div class="col-sm-12 text-start">
                    <h5 style="color: #004a80">
                        <strong>Observações</strong>
                    </h5>
                </div>
            </div>
            <hr />
            <template v-if="props.item.observacao">
                <span class="quebra-linha">
                    {{ props.item.observacao }}
                </span>
            </template>
            <template v-else> SEM OBSERVAÇÕES </template>
            <div class="mt-5">
                <Titulo nome="Informações do Destino/Executante" />
            </div>
            <div class="row mt-4">
                <div class="col-sm-12 text-center">
                    <h5 style="color: #004a80">
                        <strong>Histórico de Alteração da Unidade de Destino</strong>
                    </h5>
                </div>
            </div>
            <hr />
            <table class="table table-bordered text-center">
                <thead>
                    <tr class="table-secondary">
                        <th>Unidade de Destino Anterior</th>
                        <th>Médico Regulador</th>
                        <th>Data da Alteração</th>
                        <th>Definição do Regulador</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(item) in regulacaoStore.historicoRecusa" :key="item.id">
                        <td>{{ item.unidadeAlterada }}</td>
                        <td>{{ item.medicoRegulador }}</td>
                        <td>{{ formattedDate(item.dhAlteracao) }}</td>
                        <td v-if="item.definicaoRegulador">
                            <button type="button" class="btn btn-lg" v-tooltip="item.definicaoRegulador">
                                <span>
                                    <small>
                                        {{ item.definicaoRegulador.substring(0, 11) }}...
                                    </small>
                                </span>
                            </button>
                            <!-- <button v-if="item.definicaoRegulador" type="button" class="btn btn-lg" data-bs-toggle="popover"
              data-bs-trigger="focus" data-bs-html="true" :data-bs-content="item.definicaoRegulador">
              <span><small>
                  {{ item.definicaoRegulador.substring(0, 11) }}...
                </small>
              </span>
            </button> -->
                        </td>
                        <td v-else>-</td>
                    </tr>
                </tbody>
            </table>

            <div class="row">
                <div class="col">
                    <strong>Unidade de Destino: </strong>
                    <span>
                        <span v-if="!props.item.regulacao?.unidade_executante?.NOME_FANTA">Sem unidade selecionada</span>
                        <span v-else>{{
                            props.item.regulacao?.unidade_executante?.NOME_FANTA
                            }}</span>
                    </span>
                    <button v-if="props.item.regulacao?.unidade_executante?.NOME_FANTA" style="margin: 0 0 0 20px"
                        class="btn btn-primary" @click="openModalAterarExec()">
                        Alterar
                    </button>
                    <button v-else style="margin: 0 0 0 20px" class="btn btn-primary" @click="openModalAterarExec">
                        Selecionar
                    </button>
                </div>
            </div>

            <div class="alert alert-warning mt-4">
                <div class="text-center mb-2">
                    <span v-if="props.item.regulacao?.definicaoRegulador"><strong> Definição da Regulação
                        </strong></span>
                    <span v-else><strong> Não há definição da regulação </strong></span>
                </div>

                <div v-if="props.item.regulacao?.definicaoRegulador">
                    <div class="mb-2">
                        <span>
                            <strong>{{ props.item.regulacao.medicoRegulador }} -
                                {{ formattedDate(props.item.regulacao.dhDefinicao) }}</strong>
                        </span>
                    </div>
                    <div>
                        {{ props.item.regulacao.definicaoRegulador }}
                    </div>
                </div>
            </div>

            <div class="d-grid gap-2 d-md-flex mb-3">
                <div class="col-md-3">
                    <span><strong>Tipo de Ambulância: </strong>
                        {{ props.item.tipo_ambulancia.tipo }}
                    </span>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-primary me-md-1" @click="openModal">
                        Alterar
                    </button>
                </div>
            </div>

            <div class="d-grid gap-2 d-md-flex mb-4">
                <div class="col-md-3">
                    <span><strong>Tipo de Urgência:</strong></span>
                </div>
                <div class="col-md-4">
                    <select class="form-select" v-model="tipoUrgenciaSelecionada" @change="changeTipoUrgencia">
                        <option value="0" disabled>Selecione</option>
                        <option v-for="item in tipoUrgenciaFiltrado" :key="item.id" :value="item.id">
                            {{ item.descricao }}
                        </option>
                    </select>
                </div>
            </div>

            <table class="table table-bordered text-center mb-4">
                <thead>
                    <tr class="table-secondary">
                        <th colspan="3">Clínica</th>
                        <th colspan="3">Regulações</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td colspan="3">
                            <span><strong>Unidades</strong></span>
                        </td>
                        <td colspan="1">
                            <span><strong>Hoje</strong></span>
                        </td>
                        <td colspan="1">
                            <span><strong>Há até 2h</strong></span>
                        </td>
                        <td colspan="1">
                            <span><strong>Há até 30m</strong></span>
                        </td>
                    </tr>
                    <tr v-for="(item, index) in regulacaoStore.QtdRegulacaoUnidExec" :key="index">
                        <td colspan="3">{{ item.unidade }}</td>
                        <td colspan="1">{{ item.hoje }}</td>
                        <td colspan="1">{{ item.twoHours }}</td>
                        <td colspan="1">{{ item.thirtyMinutes }}</td>
                    </tr>
                </tbody>
            </table>

            <div class="col-md-12">
                <div v-if="
                    props.item.regulacao?.unidade_executante?.NOME_FANTA &&
                    !props.item.regulacao.regulacao_final &&
                    props.item.statusSolicitacao >= 1
                " class="d-grid gap-2 d-md-flex justify-content-md-end">
                    <button class="btn btn-primary me-md-1" @click="temDestinoFinal = !temDestinoFinal">
                        Adicionar Destino Final
                    </button>
                </div>
                <hr />
            </div>

            <template v-if="
                (props.item.regulacao?.unidade_executante?.NOME_FANTA &&
                    temDestinoFinal) ||
                (props.item.regulacao && props.item.regulacao.regulacao_final)
            ">
                <div>
                    <span><strong>Unidade de Destino Final: </strong></span>
                    <span v-if="props.item.regulacao?.regulacao_final">{{
                        props.item.regulacao?.regulacao_final?.unidade?.NOME_FANTA
                        }}</span>
                    <span v-else>Não há destino final cadastrado</span>
                    <button class="btn btn-primary mb-3" style="margin-left: 16px !important"
                        @click="openModalAterarExecFinal">
                        Alterar
                    </button>
                    <div class="mb-2">
                        <small style="color: red"><strong>(Somente preencher se houver segunda
                                unidade.)</strong></small>
                    </div>
                    <div class="alert alert-warning mt-4">
                        <div class="text-center mb-2">
                            <span v-if="props.item.regulacao?.regulacao_final"><strong> Definição da Regulação
                                </strong></span>
                            <span v-else><strong> Não há definição da regulação </strong></span>
                        </div>

                        <div v-if="props.item.regulacao?.regulacao_final">
                            <div class="mb-2">
                                <span>
                                    <strong>{{ props.item.regulacao.regulacao_final.profissional }} -
                                        {{ formattedDate(props.item.regulacao.regulacao_final.timestamp) }}</strong>
                                </span>
                            </div>
                            <div>
                                {{ props.item.regulacao.regulacao_final.definicaoReguladorFinal }}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-2">
                        <span><strong>Definição da Regulação pelo médico regulador:</strong></span>
                    </div>

                    <div class="col-md-10 mb-3">
                        <textarea class="form-control" rows="4" v-model="justDefReguladorFinal"></textarea>
                    </div>
                </div>
                <div class="row mb-5">
                    <div class="col-md-2">
                        <span><strong>Tipo de Urgência: (Destino Final)</strong>{{ }}</span>
                    </div>

                    <div class="col-md-4">
                        <select class="form-select" v-model="tipoUrgenciaFinalSelecionada">
                            <option value="0" selected disabled>Selecione</option>
                            <option v-for="item in selects.TipoUrgencia" :key="item.id" :value="item.id">
                                {{ item.descricao }}
                            </option>
                        </select>
                    </div>
                    <div class="col-md-6">
                        <div class="d-grid gap-2 d-md-flex justify-content-md-end">
                            <button class="btn btn-primary me-md-1" @click="salvaDefinicaoReguladorFinal">
                                Salvar
                            </button>
                        </div>
                    </div>
                </div>
            </template>
        </div>

        <div class="row">
            <div class="col-4">
                <button class="btn btn-warning" @click="setEmRegulacao" style="color: #fff !important">
                    Em Regulação
                </button>
            </div>
            <div class="col-8 d-grid gap-2 d-md-flex justify-content-md-end">
                <button v-if="props.item.status_sol.cod != 0 && props.item.status_sol.cod != 7"
                    class="btn btn-danger me-md-1" @click="openModalCancelar">
                    Cancelar Solicitação
                </button>
                <button class="btn btn-primary" @click="autorizarLiberacao" :disabled="!props.item.regulacao?.unidade_executante && !unidadeSelecionada
                    ">
                    Autorizar Liberação
                </button>
            </div>
        </div>

        <vue-modality class="tpAmb" ref="tipoAmbulancia" title="Novo tipo de Ambulância" centered width="48%"
            ok-title="Salvar" hide-cancel @ok="changeAmbulanceType">
            <div class="text-center">
                <div v-for="option in tipoAmbulanciaFiltrado" :key="option.id" class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="tpAmbulaNew" :value="option"
                        v-model="tipoAmbulanciaSelecionada" />
                    <label class="form-check-label">{{ option.tipo }}</label>
                </div>
            </div>
        </vue-modality>

        <vue-modality class="cancelarSolicitacao" ref="cancelarSol" title="Cancelar Solicitação" hide-cancel centered
            width="38%" ok-title="Confirmar" @ok="setCancelar">
            <div class="mb-2">
                <span>Motivo</span>
            </div>
            <div class="text-center">
                <textarea name="motivo" class="form-control" v-model="motivoCancelamento" rows="5"></textarea>
            </div>
        </vue-modality>

        <vue-modality class="alterarUnidadeExecutanteFinal" :class="{
            regulacao:
                props.item.regulacao &&
                props.item.regulacao.statusRegulacao > 1 &&
                props.item.regulacao.statusRegulacao != 8,
        }" ref="alterarUnidadeExecFinal" title="Dados Unidade Executante" centered width="40%" hide-cancel ok-title="Salvar"
            @ok="closeModalDestinoFinal" @unidadeExecFinal="unidadeSelecionadaFinal">
            <div class="row">
                <div class="col-2">
                    <strong>Unidade Executante: </strong>
                </div>
                <div class="col">
                    <vue3-basic-autocomplete input-class="form-control" v-model="unidadeSelecionadaFinal"
                        placeholder="A definir" :options="selects.UnidadesExecutantes" trackby="NOME_FANTA"
                        none-find="sem resultados" :minlength="3" clear-btn list-max-height="190" />
                </div>
            </div>
            <div class="row mt-4 mb-4">
                <div class="col">
                    <strong>AP: </strong>{{ unidadeSelecionadaFinal?.DIST_SANIT }}
                </div>
                <div class="col">
                    <strong>CNES: </strong> {{ unidadeSelecionadaFinal?.COD_UB }}
                </div>
                <div class="col">
                    <strong>Telefone: </strong> {{ unidadeSelecionadaFinal?.TELEFONE }}
                </div>
            </div>

        </vue-modality>

        <vue-modality class="alterarUnidadeExecutante" :class="{
            regulacao: exibeMotivoRecusa,
        }" ref="alterarUnidadeExec" title="Dados Unidade Executante" centered width="60%" height="60%" hide-footer>
            <div class="modal-regular-container">
                <div class="row">
                    <div class="col-2">
                        <strong>Unidade Executante: <span class="text-danger">*</span></strong>
                    </div>
                    <div class="col">
                        <vue3-basic-autocomplete :input-class="erroUnidadeSelecionada ? 'form-control is-invalid' : 'form-control'"
                        v-model="unidadeSelecionada"
                            placeholder="A definir"
                            :options="selects.UnidadesExecutantes"
                            trackby="NOME_FANTA"
                            none-find="sem resultados"
                            :minlength="3"
                            clear-btn
                            list-max-height="190"
                             />
                        <div v-if="erroUnidadeSelecionada" class="invalid-feedback d-block">
                            Selecione uma unidade executante.
                        </div>
                    </div>
                </div>

                <div class="row mt-4 mb-4">
                    <div class="col">
                        <strong>AP: </strong>{{unidadeSelecionada?.DIST_SANIT}}
                    </div>
                    <div class="col">
                        <strong>CNES: </strong> {{ 
                          unidadeSelecionada?.COD_UB 
                             }}
                    </div>
                    <div class="col">
                        <strong>Telefone: </strong> {{ 
                          unidadeSelecionada?.TELEFONE 
                             }}
                    </div>
                </div>
                <div v-if="distanciaRota || tempoEstimadoRota" class="row mb-3">
                    <div class="col">
                        <div class="alert alert-info py-2 px-3 mb-0 d-flex flex-wrap gap-4 align-items-center">
                            <span><strong>Distância: </strong>{{ distanciaRota }}</span>
                            <span><strong>Tempo estimado: </strong>{{ tempoEstimadoRota }}</span>
                        </div>
                    </div>
                </div>
                <div class="row mb-3">
                    <div v-if="ready" style="height: 300px; width: 100%; position: relative;">

                    <GoogleMap
                       ref="mapRef"
                        v-if="apiKey"
                        :api-key="apiKey"
                        style="width: 100%; height: 100%"
                        :center="latLngSol"
                        :zoom="13"
                    />

                    </div>
                </div>
                <div>
                    <label class="mb-3" for="justDefRegulador">
                        <strong>Justificativa Regulador: <span v-if="unidadeSelecionada?.NOME_FANTA" class="text-danger">*</span></strong>
                    </label>
                    <textarea id="justDefRegulador" class="form-control"
                        :class="{ 'is-invalid': erroJustDefRegulador, 'mb-3': !erroJustDefRegulador }"
                        v-model="justDefRegulador" rows="4"
                        :disabled="!unidadeSelecionada?.NOME_FANTA"
                        :required="Boolean(unidadeSelecionada?.NOME_FANTA)"></textarea>
                    <div v-if="erroJustDefRegulador" class="invalid-feedback d-block mb-3">
                        Informe a justificativa do regulador.
                    </div>
                </div>

                <template v-if="exibeMotivoRecusa">
                    <div class="row" style="margin-top: 20px">
                        <div class="col-4">
                            <strong>Motivo da Recusa / Alteração: <span class="text-danger">*</span></strong>
                        </div>
                        <div class="col-4">
                            <select v-model="idMotivo" class="form-select"
                                :class="{ 'is-invalid': erroIdMotivo }"
                                :disabled="!unidadeSelecionada?.NOME_FANTA"
                                required>
                                <option :value="0">Selecione</option>
                                <option v-for="item in selects.OpcaoRecusa" :key="item.id" :value="item.id">
                                    {{ item.descricao }}
                                </option>
                            </select>
                            <div v-if="erroIdMotivo" class="invalid-feedback d-block">
                                Selecione o motivo da recusa/alteração.
                            </div>
                        </div>
                    </div>
                    <div style="margin-top: 20px">
                        <strong>Outros Motivos: <span v-if="exigeOutrosMotivos" class="text-danger">*</span></strong>
                        <textarea class="form-control" :class="{ 'is-invalid': erroOutrosMotivos }"
                            rows="5" v-model="outrosMotivosRecusa"
                            :disabled="!exigeOutrosMotivos"
                            :required="exigeOutrosMotivos"></textarea>
                        <div v-if="erroOutrosMotivos" class="invalid-feedback d-block">
                            Informe os outros motivos da recusa/alteração.
                        </div>
                    </div>
                </template>
            </div>

            <div class="row" style="height: 25px !important">
                <div class="col text-end">
                    <button class="btn btn-primary float-end" @click="changeUnidadeExecutante">
                        Salvar
                    </button>
                </div>
            </div>
        </vue-modality>
    </vue-modality>
</template>

<script setup>


// import { LMap, LTileLayer, LMarker, LPolyline, LPopup } from "@vue-leaflet/vue-leaflet";
// import L from 'leaflet';
// import 'leaflet-routing-machine';
import { onMounted, computed, ref, watch, nextTick } from "vue";
import { useBaseStore } from "@/stores/base";
import Titulo from "@/components/layout/Titulo.vue";
import axios from "@/axios/axios-api";
import { useRegulacaoStore } from "@/stores/regulacao";
// import vTooltip from 'v-tooltip';
// import popover from "../../../assets/css/js/popover";
// import { start } from "@popperjs/core";
import { GoogleMap } from 'vue3-google-map'
const props = defineProps({
    "item":{
        type: Object,
        required: true,
        default: () => ({})
    }
});

// Acessa a variável de ambiente no Vite
const apiKey = import.meta.env.VITE_GMAPS_API_KEY

const mapRef = ref(null)
const latLngSol = ref({
    lat: parseFloat(props.item.unidade_solicitante?.LAT) || -22.9068,
    lng: parseFloat(props.item.unidade_solicitante?.LNG) || -43.1729,
})

const unidadeSelecionada = ref(null);
const distanciaRota = ref(null);
const tempoEstimadoRota = ref(null);

// Instâncias nativas do Google Maps fora de ref() para evitar Proxy do Vue 3
let markerSolicitante = null;
let markerUnidadeExecutante = null;
let directionsService = null;
let directionsRenderer = null;
let trafficLayer = null;
let rotaRequestId = 0;

const limparDestinoMapa = () => {
    if (markerUnidadeExecutante) {
        markerUnidadeExecutante.setMap(null);
        markerUnidadeExecutante = null;
    }
    if (directionsRenderer) {
        directionsRenderer.setMap(null);
    }
    distanciaRota.value = null;
    tempoEstimadoRota.value = null;
};

const atualizarRotaEMarcador = (u) => {
    if (!mapRef.value?.map || !window.google?.maps) return;

    limparDestinoMapa();

    if (!u || typeof u !== 'object' || !u.LAT || !u.LNG) {
        return;
    }

    const lat = parseFloat(u.LAT);
    const lng = parseFloat(u.LNG);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
        return;
    }

    if (!directionsService) {
        directionsService = new window.google.maps.DirectionsService();
    }
    if (!directionsRenderer) {
        directionsRenderer = new window.google.maps.DirectionsRenderer({
            suppressMarkers: true
        });
    }

    const destino = { lat, lng };
    directionsRenderer.setMap(mapRef.value.map);

    markerUnidadeExecutante = new window.google.maps.Marker({
        position: destino,
        map: mapRef.value.map,
        title: u.NOME_FANTA
    });

    const requestId = ++rotaRequestId;
    const request = {
        origin: latLngSol.value,
        destination: destino,
        travelMode: window.google.maps.TravelMode.DRIVING,
        drivingOptions: {
            departureTime: new Date(),
        },
    };

    directionsService.route(request, (result, status) => {
        if (requestId !== rotaRequestId) return;

        if (status === window.google.maps.DirectionsStatus.OK) {
            directionsRenderer.setDirections(result);
            const leg = result.routes[0]?.legs[0];
            distanciaRota.value = leg?.distance?.text || null;
            tempoEstimadoRota.value = leg?.duration_in_traffic?.text || leg?.duration?.text || null;
        } else {
            distanciaRota.value = null;
            tempoEstimadoRota.value = null;
            console.error('Falha ao calcular a rota:', status);
        }
    });
};

const resolverUnidadeExecutante = (item) => {
    const exec = item?.regulacao?.unidade_executante;
    const cnesExec = exec?.COD_UB || item?.regulacao?.cnesExecutante;
    const lista = Array.isArray(selects.value.UnidadesExecutantes)
        ? selects.value.UnidadesExecutantes
        : [];

    if (lista.length > 0) {
        if (cnesExec) {
            const encontradaPorCnes = lista.find(
                (u) => String(u.COD_UB) === String(cnesExec)
            );
            if (encontradaPorCnes) {
                return { ...(exec || {}), ...encontradaPorCnes };
            }
        }
        if (exec?.NOME_FANTA) {
            const encontradaPorNome = lista.find(
                (u) => u.NOME_FANTA === exec.NOME_FANTA
            );
            if (encontradaPorNome) {
                return { ...exec, ...encontradaPorNome };
            }
        }
    }

    if (exec && (exec.NOME_FANTA || exec.COD_UB)) {
        return { ...exec };
    }

    return null;
};

const atualizarSolicitanteNoMapa = () => {
    const lat = parseFloat(props.item?.unidade_solicitante?.LAT);
    const lng = parseFloat(props.item?.unidade_solicitante?.LNG);
    if (!Number.isNaN(lat) && !Number.isNaN(lng)) {
        latLngSol.value = { lat, lng };
    }

    if (mapRef.value?.ready && mapRef.value?.map && window.google?.maps) {
        if (markerSolicitante) {
            markerSolicitante.setPosition(latLngSol.value);
            markerSolicitante.setTitle(props.item?.unidade_solicitante?.NOME_FANTA || "");
        } else {
            markerSolicitante = new window.google.maps.Marker({
                position: latLngSol.value,
                map: mapRef.value.map,
                title: props.item?.unidade_solicitante?.NOME_FANTA || ""
            });
        }
        mapRef.value.map.setCenter(latLngSol.value);
    }
};

watch(() => unidadeSelecionada.value, (u) => {
    atualizarRotaEMarcador(u);
});


watch(() => mapRef.value?.ready, (isReady) => {
  if (!isReady) {
    limparDestinoMapa();
    if (markerSolicitante) {
        markerSolicitante.setMap(null);
        markerSolicitante = null;
    }
    if (trafficLayer) {
        trafficLayer.setMap(null);
        trafficLayer = null;
    }
    directionsService = null;
    directionsRenderer = null;
    return;
  }

  atualizarSolicitanteNoMapa();

  trafficLayer = new window.google.maps.TrafficLayer();
  trafficLayer.setMap(mapRef.value.map);

  directionsService = new window.google.maps.DirectionsService();
  directionsRenderer = new window.google.maps.DirectionsRenderer({ suppressMarkers: true });

  const unidadeInicial = unidadeSelecionada.value || resolverUnidadeExecutante(props.item);
  if (unidadeInicial) {
    unidadeSelecionada.value = unidadeInicial;
    atualizarRotaEMarcador(unidadeInicial);
  }
})


///////////////////////////////////////////////////////////////////////

const regulacaoStore = useRegulacaoStore();
const baseStore = useBaseStore();

const delBloqueio = () => {
  regulacaoStore.getLista("Lista");
  regulacaoStore.desbloquearSolicitacao(props.item.id);
};



// const closeModalRegular = () => {
//   regular.value.hide();
// };
const open = () => {
    regular.value.open();
};
const hide = () => {
    regular.value.hide();
};

defineExpose({
    open,
    hide
});
const regular = ref(null);
const motivoCancelamento = ref(null);
const tipoAmbulancia = ref(null);
const cancelarSol = ref(null);
const justDefRegulador = ref("");
const justDefReguladorFinal = ref(null);
const alterarUnidadeExec = ref(null);
const alterarUnidadeExecFinal = ref(null);
const idMotivo = ref(0);
const outrosMotivosRecusa = ref("");
const tentouSalvarUnidadeExec = ref(false);

const exibeMotivoRecusa = computed(() =>
    Boolean(
        props.item.regulacao &&
        props.item.regulacao.unidade_executante &&
        props.item.regulacao.statusRegulacao != 8
    )
);

const exigeOutrosMotivos = computed(
    () =>
        exibeMotivoRecusa.value &&
        Boolean(unidadeSelecionada.value?.NOME_FANTA) &&
        Number(idMotivo.value) === 3
);

const erroUnidadeSelecionada = computed(
    () => tentouSalvarUnidadeExec.value && !unidadeSelecionada.value?.COD_UB
);

const erroJustDefRegulador = computed(
    () =>
        tentouSalvarUnidadeExec.value &&
        Boolean(unidadeSelecionada.value?.NOME_FANTA) &&
        !String(justDefRegulador.value || "").trim()
);

const erroIdMotivo = computed(
    () =>
        tentouSalvarUnidadeExec.value &&
        exibeMotivoRecusa.value &&
        Boolean(unidadeSelecionada.value?.NOME_FANTA) &&
        (!idMotivo.value || Number(idMotivo.value) === 0)
);

const erroOutrosMotivos = computed(
    () =>
        tentouSalvarUnidadeExec.value &&
        exigeOutrosMotivos.value &&
        !String(outrosMotivosRecusa.value || "").trim()
);

watch(idMotivo, (novoValor) => {
    if (Number(novoValor) !== 3) {
        outrosMotivosRecusa.value = "";
    }
});
const tipoAmbulanciaSelecionada = ref();
const tipoUrgenciaSelecionada = ref();
const tipoUrgenciaFinalSelecionada = ref(
    props.item.regulacao?.regulacao_final?.tipoUrgenciaFinal || 0
);
const unidadeSelecionadaFinal = ref(
    props.item.regulacao?.regulacao_final?.unidade || null
);

const selects = computed(() => baseStore.selects);


const temDestinoFinal = ref(false);
const emit = defineEmits(["close", "unidadeExecFinal"]);


const unidadeSolicitante = ref(); // Rio de Janeiro como padrão

const ready = ref(false);
const unidadeSolicitanteNome = ref();




const sincronizarDadosItem = async (item) => {
    if (!item || !item.id) {
        unidadeSelecionada.value = null;
        return;
    }

    unidadeSelecionada.value = resolverUnidadeExecutante(item);
    unidadeSelecionadaFinal.value = item.regulacao?.regulacao_final?.unidade || null;
    tipoUrgenciaSelecionada.value = item.tipo_urgencia?.id;
    tipoUrgenciaFinalSelecionada.value =
        item.regulacao?.regulacao_final?.tipoUrgenciaFinal || 0;
    tipoAmbulanciaSelecionada.value = item.tipo_ambulancia;
    unidadeSolicitante.value = [
        item.unidade_solicitante?.LAT,
        item.unidade_solicitante?.LNG,
    ];
    unidadeSolicitanteNome.value = item.unidade_solicitante?.NOME_FANTA;
    atualizarSolicitanteNoMapa();

    const requisicoes = [
        regulacaoStore.getQtdRegulacaoUnidExec(item.tipo_urgencia?.id),
        regulacaoStore.getHistoricoAlteracao(item.id),
    ];

    if (!Array.isArray(selects.value.OpcaoRecusa) || selects.value.OpcaoRecusa.length === 0) {
        requisicoes.push(baseStore.getOpcao("OpcaoRecusa"));
    }
    if (!Array.isArray(selects.value.UnidadesExecutantes) || selects.value.UnidadesExecutantes.length === 0) {
        requisicoes.push(baseStore.getOpcao("UnidadesExecutantes"));
    }

    await Promise.all(requisicoes);

    const unidadeResolvida = resolverUnidadeExecutante(item);
    if (unidadeResolvida) {
        unidadeSelecionada.value = unidadeResolvida;
    }
};

watch(
    () => props.item,
    (novoItem) => {
        sincronizarDadosItem(novoItem);
    },
    { immediate: true }
);

watch(
    () => selects.value.UnidadesExecutantes,
    () => {
        if (props.item?.id && props.item?.regulacao?.unidade_executante) {
            const unidadeResolvida = resolverUnidadeExecutante(props.item);
            if (unidadeResolvida) {
                unidadeSelecionada.value = unidadeResolvida;
            }
        }
    }
);

onMounted(() => {
    setTimeout(() => {
        ready.value = true;
    }, 500);
});

const formattedTel = (num) => {
    if (num.length === 9) {
        return num.slice(0, 5) + "-" + num.slice(5);
    } else if (num.length === 8) {
        return num.slice(0, 4) + "-" + num.slice(4);
    }
    return num;
};

const formattedDate = (dateString) => {
    if (!dateString) return " - ";
    const date = new Date(dateString.replace(/-/g, "/"));
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};



const openModal = () => {
    tipoAmbulancia.value.open();
};

const openModalCancelar = () => {
    cancelarSol.value.open();
};

const openModalAterarExec = () => {
    tentouSalvarUnidadeExec.value = false;
    unidadeSelecionada.value = resolverUnidadeExecutante(props.item);
    atualizarSolicitanteNoMapa();
    alterarUnidadeExec.value.open();
    nextTick(() => {
        if (mapRef.value?.ready) {
            atualizarSolicitanteNoMapa();
            atualizarRotaEMarcador(unidadeSelecionada.value);
        }
    });
};
const openModalAterarExecFinal = () => {
    alterarUnidadeExecFinal.value.open();
};

const salvaDefinicaoReguladorFinal = async () => {
    let config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    let dados = {
        definicaoReguladorFinal: justDefReguladorFinal.value,
        cnesExecutanteFinal: unidadeSelecionadaFinal.value?.COD_UB,
        idSolicitacao: props.item.id,
        tipoUrgenciaFinal: tipoUrgenciaFinalSelecionada.value,
    };

    try {
        let resp = await axios.post("regulacao/setRegulacaoFinal", dados, config);
        props.item.regulacao = resp.data.content.regulacao;
        justDefReguladorFinal.value = "";

        if (resp.data.success) {
            emit("close");
            regulacaoStore.getLista("Lista");
            baseStore.error = {
                status: true,
                msg: `Solicitação registrada com sucesso!`,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }
};
const changeAmbulanceType = async () => {
    baseStore.loading = true;
    baseStore.error = null;

    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    const dados = {
        idSolicitacao: props.item.id,
        tipoAmbulancia: tipoAmbulanciaSelecionada.value.id,
    };

    try {
        const resp = await axios.post("regulacao/setTipoAmbulancia", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
            baseStore.error = {
                status: true,
                msg: `Tipo de Ambulância alterado com sucesso!`,
            };
            props.item.tipo_ambulancia = {
                id: tipoAmbulanciaSelecionada.value.id,
                tipo: tipoAmbulanciaSelecionada.value.tipo,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }
    tipoAmbulancia.value.hide();
};

//REVER NESCESSIDADE
// const clearUnidadeSelecionada = () => {
//     if (!unidadeSelecionada.value) unidadeSelecionada.value = "";
//     idMotivo.value = "";
//     outrosMotivosRecusa.value = "";
// };

// popover só funciona quando fecha a modal principal
const changeUnidadeExecutante = async () => {
    tentouSalvarUnidadeExec.value = true;

    if (
        erroUnidadeSelecionada.value ||
        erroJustDefRegulador.value ||
        erroIdMotivo.value ||
        erroOutrosMotivos.value
    ) {
        return;
    }

    baseStore.loading = true;
    baseStore.error = null;

    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    const dados = {
        idSolicitacao: props.item.id,
        cnesExecutante: unidadeSelecionada.value.COD_UB,
        justificativa: justDefRegulador.value.trim(),
        idMotivo: exibeMotivoRecusa.value ? idMotivo.value : null,
        outrosMotivos: exigeOutrosMotivos.value ? outrosMotivosRecusa.value.trim() : null,
    };

    try {
        const resp = await axios.post(
            "regulacao/setUnidadeExecutante",
            dados,
            config
        );

        baseStore.loading = false;
        if (resp.data.success && unidadeSelecionada.value?.COD_UB) {
            props.item.regulacao = resp.data.content;
            if (props.item.regulacao) {
                props.item.regulacao.unidade_executante = {
                    ...props.item.regulacao.unidade_executante,
                    ...unidadeSelecionada.value,
                };
            }

            tentouSalvarUnidadeExec.value = false;
            justDefRegulador.value = "";
            idMotivo.value = 0;
            outrosMotivosRecusa.value = "";

            baseStore.error = {
                status: true,
                msg: `Unidade selecionada com sucesso!`,
            };
            regulacaoStore.getHistoricoAlteracao(props.item.id);
            alterarUnidadeExec.value.hide();
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }
};

const closeModalDestinoFinal = () => {
    emit("unidadeExecFinal");
    alterarUnidadeExecFinal.value.hide();
};

const tipoAmbulanciaFiltrado = computed(() => {
    let lista = Array.isArray(selects.value.TipoAmbulancia)
        ? selects.value.TipoAmbulancia
        : [];

    if (props.item.paciente?.sexo == "1") {
        if (props.item.paciente?.idade >= 15) {
            lista = lista.slice(0, 2);
        } else if (props.item.paciente?.idade < 15) {
            lista = lista.slice(0, 3);
        }
    } else if (props.item.paciente?.sexo == "2") {
        if (props.item.paciente?.idade >= 15) {
            lista = lista.filter((item, index) => [0, 1, 3].includes(index));
        } else if (
            props.item.paciente?.idade < 15 &&
            props.item.paciente?.idade >= 12
        ) {
            lista = lista.filter((item, index) => [0, 1, 2, 3].includes(index));
        } else if (props.item.paciente?.idade < 12) {
            lista = lista.filter((item, index) => [0, 1, 2].includes(index));
        }
    }

    return lista;
});

const tipoUrgenciaFiltrado = computed(() => {
    const lista = Array.isArray(selects.value.TipoUrgencia)
        ? selects.value.TipoUrgencia
        : [];
    const idade = Number(props.item.paciente?.idade ?? 0);
    const sexo = props.item.paciente?.sexo;

    return lista
        .filter((item) => {
            const matchSexo =
                item.sexo == null ||
                String(item.sexo) === "3" ||
                !sexo ||
                String(item.sexo) === String(sexo);
            const idadeMin = item.idadeMin != null ? Number(item.idadeMin) : 0;
            const idadeMax = item.idadeMax != null ? Number(item.idadeMax) : Infinity;

            return matchSexo && idade >= idadeMin && idade <= idadeMax;
        })
        .sort((a, b) => a.descricao.localeCompare(b.descricao));
});

const changeTipoUrgencia = async (payload) => {
    baseStore.loading = true;
    baseStore.error = null;

    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    const dados = {
        idSolicitacao: props.item.id,
        tipoUrgencia: tipoUrgenciaSelecionada.value,
    };

    try {
        const resp = await axios.post("regulacao/setTipoUrgencia", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
            baseStore.error = {
                status: true,
                msg: `Tipo de Urgência alterado com sucesso!`,
            };
            props.item.tipo_urgencia = {
                id: tipoUrgenciaSelecionada.value.id,
            };
            regulacaoStore.getQtdRegulacaoUnidExec(tipoUrgenciaSelecionada.value);
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }
};

const autorizarLiberacao = async (payload) => {
    baseStore.loading = true;
    baseStore.error = null;
    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };
    const dados = {
        idSolicitacao: props.item.id,
    };
    try {
        const resp = await axios.post("regulacao/setRegulacao", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
            emit("close");
            baseStore.error = {
                status: true,
                msg: `Solicitação registrada com sucesso!`,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }
};

const setEmRegulacao = async () => {
    baseStore.loading = true;
    baseStore.error = null;
    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };
    const dados = {
        idSolicitacao: props.item.id,
    };
    try {
        const resp = await axios.post("regulacao/setEmRegulacao", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
            emit("close");
            baseStore.error = {
                status: true,
                msg: `Status alterado com sucesso!`,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a regulação (${e.message})`,
        };
    }
};

const setCancelar = async () => {
    baseStore.loading = true;
    baseStore.error = null;
    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };
    const dados = {
        idSolicitacao: props.item.id,
        justificativa: motivoCancelamento.value,
    };
    try {
        const resp = await axios.post("solicitacao/setCancelar", dados, config);
        baseStore.loading = false;
        regulacaoStore.desbloquearSolicitacao(props.item.id);
        if (resp.data.success) {
            emit("close");
            baseStore.error = {
                status: true,
                msg: `Solicitação cancelada com sucesso!`,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar o cancelamento (${e.message})`,
        };
    }
};
</script>

<style>
.tpAmb .vue-modality-dialog {
    max-height: 20vh;
}

.cancelarSolicitacao .vue-modality-dialog {
    max-height: 35vh;
}

.alterarUnidadeExecutante .vue-modality-dialog {
    /* max-height: 80vh; */
    /* max-height: 45vh; */
}

.alterarUnidadeExecFinal .vue-modality-dialog {
    /* max-height: 38vh; */
}

/* .alterarUnidadeExecutante.regulacao .vue-modality-dialog {
    max-height: 65vh;
} */

.alterarUnidadeExecutante.regular .vue-modality-dialog {
    height: 41vh;
    overflow: hidden !important;
}

.alterarUnidadeExecutante .vm-body {
    overflow: hidden;
    padding: 20px;
    display: flex;
    flex-direction: column;
    max-height: 100%;
}

.alterarUnidadeExecutante.regular .modal-regular-container {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    margin-bottom: 20px;
}

.box-sol {
    max-width: 89%;
    margin: auto;
    /* border: 0.05rem solid #004980; */
    padding: 10px;
}

.table-dados-clinicos td {
    background-color: #d9d9d9;
    padding: auto;
    cursor: default !important;
}

.bg-transparent {
    background-color: transparent !important;
}

.label {
    color: #000;
    font-weight: 600;
    width: 170px;
}

.label-clinico {
    color: #000;
    font-weight: 600;
}

.quebra-linha {
    white-space: pre-line;
}

.popover {
    --bs-popover-zindex: 10000;
}

.leaflet-pane {
    z-index: 1 !important;
}

.leaflet-top,
.leaflet-bottom {
    z-index: 1 !important;
}
</style>