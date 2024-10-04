<template>
  <div class="row my-4 p-2">
    <div class="col-md-10">
      <!-- <button
        class="btn btn-outline-secondary"
        :class="{ active: emRegulacaoActive }"
        style="margin-right: 5px"
        @click="toggleFilterStatus(8)"
      >
        Em Regulação ({{ countEmRegulacao }})
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{ active: canceladoActive }"
        style="margin-right: 5px"
        @click="toggleFilterStatus(0)"
      >
        Cancelados ({{ countCancelados }} )
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{ active: finalizadoActive }"
        style="margin-right: 5px"
        @click="toggleFilterFinalizados"
      >
        Finalizados ({{ countFinalizados }})
      </button> -->
    </div>

    <div class="col-md-2">
      <div class="input-group mb-3">
        <input
          type="text"
          class="form-control"
          placeholder="Filtro"
          aria-label="Recipient's username"
          aria-describedby="basic-addon2"
        />
        <span class="input-group-text" id="basic-addon2"
          ><i class="bi bi-search"></i
        ></span>
      </div>
    </div>

    <table class="table table-autorizar">
      <thead>
        <tr>
          <th style="width: 5%" scope="col" class="text-center">Data/hora</th>
          <th style="width: 25%" scope="col" class="text-center">
            Nome paciente
          </th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th scope="col" class="text-center">Tipo de urgência</th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade solicitante
          </th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade de destino
          </th>
          <th scope="col" class="text-center">Liberar</th>
          <th scope="col" class="text-center">Status</th>
          <th scope="col" class="text-center">Chat</th>
          <th scope="col" class="text-center">Hora Prevista Chegar</th>
          <th scope="col" class="text-center">Tempo decorrido</th>
          <th style="width: 14%" scope="col" class="text-center">
            Informações
          </th>
        </tr>
      </thead>

      <tbody>
        <tr :class="getStatusClass(status_sol)">
          <th class="text-center" colspan="12">Nenhum paciente agendado</th>
        </tr>
        <!-- <tr
          v-for="(item, index) in filteredDados"
          :key="index"
          :class="getStatusClass(item.status_sol.cod)"
        >
          <td class="text-center">{{ formattedDate(item.dhSolicitacao) }}</td>
          <td class="text-center">{{ item.paciente.nome }}</td>
          <td class="text-center">
            {{ item.tipo_ambulancia.tipo }}
          </td>
          <td class="text-center">
            {{ item.tipo_urgencia.descricao }}
          </td>
          <td class="text-center">
            {{ item.unidade_solicitante.NOME_FANTA }}
          </td>
          <td class="text-center">
            <template
              v-if="
                item.regulacao != null &&
                item.regulacao.unidade_executante &&
                item.regulacao.unidade_executante.NOME_FANTA
              "
            >
              {{ item.regulacao.unidade_executante.NOME_FANTA }}
            </template>
          </td>
          <td
            v-if="item.status_sol.cod >= 2 && item.status_sol.cod <= 7"
            class="text-center"
          >
            <img
              class="iconeLiberar"
              @click="openModalDisparar(item.id)"
              src="/img/SistemaAmbulancias-Icones_icone01.svg"
              alt=""
            />
          </td>
          <td v-else class="text-center">
            <img
              class="iconeLiberar"
              src="/img/icone_ambulancia_cinza.svg"
              alt=""
            />
          </td>
          <td class="text-center">
            {{ getStatusLabel(item.status_sol.cod) }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone04.svg"
            />
          </td>
          <td class="text-center">
            <span v-if="item.status_sol.cod > 2">{{
              getFormattedTime(item)
            }}</span>
            <span v-else>-</span>
          </td>
          <td class="text-center">
            {{ elapsedTime[index] }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              @click="openModalActions(item.id, '1')"
              src="/img/icone_dados_clinicos_user.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              @click="openModalActions(item.id, '3')"
              src="/img/icone_timeline.svg"
              alt="timeline"
            />
            <img
              v-if="item.regulacao?.disparo"
              class="iconeLiberar"
              @click="openModalActions(item.id, '2')"
              src="/img/icone_ambulancia_vermelha.svg"
              alt=""
            />
            <img
              v-else
              class="iconeInativo"
              src="/img/icone_ambulancia_cinza.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone09.svg"
              alt=""
            />
            <img
              v-if="item.status_sol.cod != 0 && item.status_sol.cod != 7"
              class="iconeLiberar"
              @click="openModalCancelarTb(item)"
              src="/img/icone_cancelar_vermelho.svg"
              alt="Cancelar Solicitação"
            />
            <img
              v-else
              class="iconeInativo"
              src="/img/icone_cancelar_vermelho.svg"
              alt="Cancelar Solicitação"
            />
          </td>
        </tr> -->
      </tbody>
    </table>

    <vue-modality
      class="dadosClinicos"
      ref="modalDadosClinicos"
      centered
      width="890px"
      title=""
      hide-cancel
      ok-title="Fechar"
      @ok="modalDadosClinicos.hide()"
    >
      <DadosClinicos :item="itemSelecionado" />
    </vue-modality>

    <vue-modality
      class="cancelarSolicitacao"
      ref="cancelarSol"
      title="Cancelar Solicitação"
      hide-cancel
      centered
      width="38%"
      ok-title="Confirmar"
      @ok="setCancelarTb()"
    >
      <div class="mb-2">
        <span>Motivo</span>
      </div>
      <div class="text-center">
        <textarea
          name="motivo"
          ref="motivoTextarea"
          class="form-control text-uppercase"
          v-model="motivoCancelamento"
          rows="5"
        ></textarea>
      </div>
    </vue-modality>

    <vue-modality
      class="disparar"
      ref="disparar"
      title="LIBERAÇÃO AMBULANCIA DA CENTRAL PARA A SOLICITANTE"
      centered
      width="55%"
      hide-footer
      @hide="refresh()"
    >
      <!-- <Disparar
        :item="dados.Lista.find((item) => item.id === itemSelecionadoId)"
        @close="closeModalDisparar"
      /> -->
    </vue-modality>
  </div>
</template>



<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from "vue";
import axios from "@/axios/axios-api";
// import Disparar from "./modais/Disparar.vue";
import DadosClinicos from "../regularSolicitacao/modais/DadosClinicos.vue";
// import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "@/stores/base";
import moment from "moment";

const status_sol = ref(1);

const getStatusClass = (statusCode) => {
  const statusStr = String(statusCode);
  return {
    trCancelado: statusStr === "0",
    trAguardandoLiberacao: statusStr === "2",
    trNormal: ["1", "3", "4", "5", "6"].includes(statusStr),
    trFinalizado: ["7", "9", "10"].includes(statusStr),
    trEmRegula: statusStr === "8",
  };
};

const getStatusLabel = (cod) => {
  switch (cod) {
    case 0:
      return "Cancelado";
    case 1:
      return "Aguardando regulação";
    case 2:
      return "Aguardando disparo de ambulância";
    case 3:
      return "A caminho da solicitante";
    case 4:
      return "Parada na solicitante";
    case 5:
      return "A caminho da executante";
    case 6:
      return "Parada na executante";
    case 7:
      return "Finalizado";
    case 8:
      return "Em regulação";
    case 9:
      return "Ambulância própria";
    default:
      return "Unknown";
  }
};
</script>

<style lang="scss" scoped>
</style>