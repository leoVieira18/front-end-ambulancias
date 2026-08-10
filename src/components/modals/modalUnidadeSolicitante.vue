<template>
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
                        <l-map ref="map" :zoom="zoom" :center="unidadeSolicitante" :use-global-leaflet="false">
                            <l-tile-layer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution='&copy; <a href="http://osm.org">OpenStreetMap</a> contributors'></l-tile-layer>
                            <l-marker :lat-lng="unidadeSolicitante">
                                <l-popup :options="{ autoClose: false, closeOnClick: false }">
                                    <span>{{ unidadeSolicitanteNome }}</span>
                                </l-popup>
                            </l-marker>
                            <l-marker v-if="unidadeSelecionada?.LAT && unidadeSelecionada?.LNG"
                                :lat-lng="[unidadeSelecionada.LAT, unidadeSelecionada.LNG]">
                                <l-popup :options="{ autoClose: false, closeOnClick: false }">
                                    <span>{{ unidadeSelecionada.NOME_FANTA }}</span>
                                </l-popup>
                            </l-marker>
                            <l-polyline v-if="rotaCalculada.length > 0" :lat-lngs="rotaCalculada" color="#004a80"
                                :weight="6" :opacity="0.8" />
                        </l-map>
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
</template>
<script setup>

import { onMounted, computed, ref, watch, nextTick,defineExpose } from "vue";
import { useBaseStore } from "@/stores/base";



</script>
