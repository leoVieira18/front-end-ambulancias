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
                        <span v-if="!props.item.regulacao?.unidade_executante.NOME_FANTA">Sem unidade selecionada</span>
                        <span v-else>{{
                            props.item.regulacao?.unidade_executante.NOME_FANTA
                            }}</span>
                    </span>
                    <button v-if="props.item.regulacao?.unidade_executante.NOME_FANTA" style="margin: 0 0 0 20px"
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
                    props.item.regulacao?.unidade_executante.NOME_FANTA &&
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
                (props.item.regulacao?.unidade_executante.NOME_FANTA &&
                    temDestinoFinal) ||
                (props.item.regulacao && props.item.regulacao.regulacao_final)
            ">
                <div>
                    <span><strong>Unidade de Destino Final: </strong></span>
                    <span v-if="props.item.regulacao?.regulacao_final">{{
                        props.item.regulacao?.regulacao_final.unidade.NOME_FANTA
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
            regulacao:
                props.item.regulacao &&
                props.item.regulacao.unidade_executante &&
                props.item.regulacao.statusRegulacao != 8,
        }" ref="alterarUnidadeExec" title="Dados Unidade Executante" centered width="60%" height="60%" hide-footer>
            <div class="modal-regular-container">
                <div class="row">
                    <div class="col-2">
                        <strong>Unidade Executante: </strong>
                    </div>
                    <div class="col">
                        <vue3-basic-autocomplete input-class="form-control" v-model="unidadeSelecionada"
                            placeholder="A definir" :options="selects.UnidadesExecutantes" trackby="NOME_FANTA"
                            none-find="sem resultados" :minlength="3" clear-btn list-max-height="190" />
                    </div>
                </div>

                <div class="row mt-4 mb-4">
                    <div class="col">
                        <strong>AP: </strong>{{ unidadeSelecionada?.DIST_SANIT }}
                    </div>
                    <div class="col">
                        <strong>CNES: </strong> {{ unidadeSelecionada?.COD_UB }}
                    </div>
                    <div class="col">
                        <strong>Telefone: </strong> {{ unidadeSelecionada?.TELEFONE }}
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
                    >
                    <Marker 
                        v-if="props.item.regulacao?.unidade_executante" 
                        :key="props.item.regulacao.unidade_executante.COD_UB" 
                        :options="{ position: 
                            { 
                                lat: parseFloat(props.item.regulacao.unidade_executante.LAT), 
                                lng: parseFloat(props.item.regulacao.unidade_executante.LNG )
                                }, title:props.item.regulacao.unidade_executante.NOME_FANTA }" 
                    />
                        <!-- Marcador no centro do mapa -->
                        <!-- <Marker :options="markerOptions" /> -->
                    </GoogleMap>


                    </div>
                </div>
                <div>
                    <label class="mb-3" for="justDefRegulador"><strong> Justificativa Regulador: </strong></label>
                    <textarea class="form-control mb-3" v-model="justDefRegulador" rows="4"
                        :disabled="!unidadeSelecionada.NOME_FANTA"></textarea>
                </div>

                <template v-if="
                    props.item.regulacao &&
                    props.item.regulacao.unidade_executante &&
                    props.item.regulacao.statusRegulacao != 8
                ">
                    <div class="row" style="margin-top: 20px">
                        <div class="col-4">
                            <strong>Motivo da Recusa / Alteração: </strong>
                        </div>
                        <div class="col-4">
                            <select v-model="idMotivo" class="form-select" :disabled="!unidadeSelecionada.NOME_FANTA">
                                <option value="0" selected>Selecione</option>
                                <option v-for="item in selects.OpcaoRecusa" :key="item.id" :value="item.id">
                                    {{ item.descricao }}
                                </option>
                            </select>
                        </div>
                    </div>
                    <div style="margin-top: 20px">
                        <strong>Outros Motivos:</strong>
                        <textarea class="form-control" rows="5" v-model="outrosMotivosRecusa"
                            :disabled="idMotivo != 3"></textarea>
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
import { onMounted, computed, ref, watch, nextTick,defineExpose } from "vue";
import { useBaseStore } from "@/stores/base";
import Titulo from "@/components/layout/Titulo.vue";
import axios from "@/axios/axios-api";
import { useRegulacaoStore } from "@/stores/regulacao";
// import vTooltip from 'v-tooltip';
// import popover from "../../../assets/css/js/popover";
// import { start } from "@popperjs/core";
import { GoogleMap, Marker} from 'vue3-google-map'
const props = defineProps({
    "item":{
        type: Object,
        required: true,
        default: () => ({})
    }
});

// Acessa a variável de ambiente no Vite
const apiKey = import.meta.env.VITE_GMAPS_API_KEY

// Coordenadas (Exemplo: Rio de Janeiro)


// // Configuração do marcador
// const markerOptions = ref({
//   position: center.value,
//   title: 'Localização Atual'
// })
const mapRef = ref(null)
const latLngSol = ref()
// 3. O Vue vai "vigiar" até a biblioteca avisar que o mapa está 'ready' (pronto)
watch(() => mapRef.value?.ready, (isReady) => {
  if (isReady) {
   // Coordenadas (Exemplo: Rio de Janeiro)
// const center = ref({ lat: -22.9068, lng: -43.1729 })
    latLngSol.value = {
   
    lat: parseFloat(props.item.unidade_solicitante?.LAT), 
    lng: parseFloat(props.item.unidade_solicitante?.LNG) 
     
}

    const trafficLayer = new window.google.maps.TrafficLayer();
    
    trafficLayer.setMap(mapRef.value.map);

    new window.google.maps.Marker({
      position: { lat: parseFloat(props.item.unidade_solicitante.LAT), lng: parseFloat(props.item.unidade_solicitante.LNG) },
      map: mapRef.value.map,
      title: props.item.unidade_solicitante?.NOME_FANTA
    });

    const directionsService = new window.google.maps.DirectionsService();
    const directionsRenderer = new window.google.maps.DirectionsRenderer();
    
    directionsRenderer.setMap(mapRef.value.map);

    const request = {
      origin: latLngSol.value,
      destination:  {lat: parseFloat(props.item.regulacao.unidade_executante.LAT), 
                                lng: parseFloat(props.item.regulacao.unidade_executante.LNG )
                                },
      travelMode: window.google.maps.TravelMode.DRIVING // Pode ser WALKING, BICYCLING ou TRANSIT
    };


    directionsService.route(request, (result, status) => {
      if (status === window.google.maps.DirectionsStatus.OK) {
        // Se deu tudo certo, o Google devolve a linha azul e nós desenhamos
        directionsRenderer.setDirections(result);
        
        // BÔNUS: Você pode pegar o tempo e a distância da rota aqui:
        const distancia = result.routes[0].legs[0].distance.text;
        const tempo = result.routes[0].legs[0].duration.text;
        console.log(`Distância: ${distancia} | Tempo estimado: ${tempo}`);
      } else {
        console.error('Falha ao calcular a rota:', status);
      }
    });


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
const justDefRegulador = ref(null);
const justDefReguladorFinal = ref(null);
const alterarUnidadeExec = ref(null);
const alterarUnidadeExecFinal = ref(null);
const idMotivo = ref(null);
const outrosMotivosRecusa = ref(null);
const tipoAmbulanciaSelecionada = ref();
const tipoUrgenciaSelecionada = ref();
const tipoUrgenciaFinalSelecionada = ref(
    props.item.regulacao?.regulacao_final?.tipoUrgenciaFinal || 0
);

const selects = computed(() => baseStore.selects);
// const store = computed(() => regulacaoStore.regulacao);

const temDestinoFinal = ref(false);
const emit = defineEmits(["close", "unidadeExecFinal"]);

// configurações do mapa
// const zoom = ref(15);
const unidadeSolicitante = ref(); // Rio de Janeiro como padrão
// const map = ref(null);
const ready = ref(false);
const unidadeSolicitanteNome = ref();

// const ORS_API_KEY = "5b3ce3597851110001cf6248706b33ef07bc47fcb126c5cd2742b6d0";
   

// const rotaCalculada = ref([]); // Onde guardaremos os pontos da rua
// const dadosResumo = ref(null); // Para km e tempo

// const traçarRotaORS = async () => {
//     if (!unidadeSelecionada.value?.LAT) return;

//     const sol = [parseFloat(props.item.unidade_solicitante.LNG), parseFloat(props.item.unidade_solicitante.LAT)];
//     const dest = [parseFloat(unidadeSelecionada.value.LNG), parseFloat(unidadeSelecionada.value.LAT)];

//     try {
//         const response = await fetch(`https://api.openrouteservice.org/v2/directions/driving-car?api_key=${ORS_API_KEY}&start=${sol[0]},${sol[1]}&end=${dest[0]},${dest[1]}`);
//         const data = await response.json();

//         if (data.features && data.features.length > 0) {
//             const feature = data.features[0];
//             // Inverte para [Lat, Lng] para o Leaflet
//             rotaCalculada.value = feature.geometry.coordinates.map(c => [c[1], c[0]]);

//             // Guarda km e min
//             dadosResumo.value = {
//                 distancia: (feature.properties.summary.distance / 1000).toFixed(1),
//                 tempo: Math.round(feature.properties.summary.duration / 60)
//             };

//             // Ajusta o zoom do mapa para focar na rota
//             if (map.value?.leafletObject) {
//                 const bounds = L.latLngBounds(rotaCalculada.value);
//                 map.value.leafletObject.fitBounds(bounds, { padding: [50, 50] });
//             }
//         }
//     } catch (err) {
//         console.error("Erro na busca da rota:", err);
//     }
// };


// const ajustarZoom = () => {
//     if (!map.value || !unidadeSelecionada.value) return;

//     const latLngs = [
//         [parseFloat(props.item.unidade_solicitante.LAT), parseFloat(props.item.unidade_solicitante.LNG)],
//         [parseFloat(unidadeSelecionada.value.LAT), parseFloat(unidadeSelecionada.value.LNG)]
//     ];
//     // Aplica o ajuste com um pouco de padding (margem) para os pins não colarem na borda
//     map.value.leafletObject.fitBounds(latLngs, { padding: [5, 5] });
// };


onMounted(async () => {



    tipoUrgenciaSelecionada.value = props.item.tipo_urgencia?.id;
    tipoAmbulanciaSelecionada.value = props.item.tipo_ambulancia;
    unidadeSolicitante.value = [props.item.unidade_solicitante?.LAT, props.item.unidade_solicitante?.LNG];
    unidadeSolicitanteNome.value = props.item.unidade_solicitante?.NOME_FANTA;
    
    await Promise.all([
        baseStore.getOpcao("OpcaoRecusa"),
        regulacaoStore.getQtdRegulacaoUnidExec(props.item.tipo_urgencia?.id),
        baseStore.getOpcao("UnidadesExecutantes"),
        regulacaoStore.getHistoricoAlteracao(props.item.id),


    ]);
    setTimeout(() => {
        ready.value = true;

    }, 500);
    watch(unidadeSelecionada, (newVal) => {
        // if (newVal && typeof newVal === 'object' && (newVal.LAT || newVal.lat)) {
        //     nextTick(() => ajustarZoom()).then(() => {
        //         traçarRotaORS();
        //     });

        // } else {
        //     // Se a seleção foi limpa, volta o foco para a unidade solicitante
        //     zoom.value = 15;
        //     // O center já está vinculado ao unidadeSolicitante no seu template
        // }
    });
    // popover();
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

const unidadeSelecionada = ref(
    props.item.regulacao?.unidade_executante || null
);

const unidadeSelecionadaFinal = ref(
    props.item.regulacao?.regulacao_final?.unidade || null
);

const openModal = () => {
    tipoAmbulancia.value.open();
};

const openModalCancelar = () => {
    cancelarSol.value.open();
};

const openModalAterarExec = () => {
    unidadeSelecionada.value = "";
    justDefRegulador.value = "";
    console.log(unidadeSelecionada.value);
    alterarUnidadeExec.value.open();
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
        cnesExecutanteFinal: unidadeSelecionadaFinal.value.COD_UB,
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
    baseStore.loading = true;
    baseStore.error = null;

    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    if (unidadeSelecionada.value) {
        const dados = {
            idSolicitacao: props.item.id,
            cnesExecutante: unidadeSelecionada.value.COD_UB,
            justificativa: justDefRegulador.value,
            idMotivo: idMotivo.value,
            outrosMotivos: outrosMotivosRecusa.value,
        };

        try {
            const resp = await axios.post(
                "regulacao/setUnidadeExecutante",
                dados,
                config
            );

            baseStore.loading = false;
            if (resp.data.success && unidadeSelecionada.value.COD_UB) {
                props.item.regulacao = resp.data.content;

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
    } else {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }

    if (props.item.regulacao && props.item.regulacao) {
        props.item.regulacao.unidade_executante = {
            NOME_FANTA: unidadeSelecionada.value.NOME_FANTA,
        };
    }
};

const closeModalDestinoFinal = () => {
    emit("unidadeExecFinal");
    alterarUnidadeExecFinal.value.hide();
};

const tipoAmbulanciaFiltrado = computed(() => {
    let lista = selects.value.TipoAmbulancia;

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
    return selects.value.TipoUrgencia.filter((item) => {
        if (item.descricao === "Pediátrica") {
            return props.item.paciente?.idade <= item.idadeMin;
        } else {
            return props.item.paciente?.idade >= item.idadeMin;
        }
    }).sort((a, b) => a.descricao.localeCompare(b.descricao));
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