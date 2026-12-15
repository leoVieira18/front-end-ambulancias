<template>
  <div class="my-3">
    <FilterButtons
      :emRegulacaoActive="emRegulacaoActive"
      :canceladoActive="canceladoActive"
      :finalizadoActive="finalizadoActive"
      :andamentoActive="andamentoActive"
      :countEmRegulacao="countEmRegulacao"
      :countCancelados="countCancelados"
      :countFinalizados="countFinalizados"
      :countAndamento="countAndamento"
      :searchQuery="searchQuery"
      @toggleEmRegulacao="toggleFilterStatus(8)"
      @toggleCancelados="toggleFilterStatus(0)"
      @toggleFinalizados="toggleFilterFinalizados"
      @toggleAndamento="toggleAndamento"
      @update:searchQuery="searchQuery = $event"
    />

    <div class="sms-table-card table-responsive p-0">
    <table class="table table-autorizar">
      <thead>
        <tr>
          <th scope="col" class="text-center col-compact">Data/hora</th>
          <th style="width: 18%" scope="col" class="text-center">
            Nome paciente
          </th>
          <th scope="col" class="text-center col-compact">Tipo de ambulância</th>
          <th scope="col" class="text-center col-compact">Tipo de urgência</th>
          <th style="width: 13%" scope="col" class="text-center">
            Unidade solicitante
          </th>
          <th style="width: 13%" scope="col" class="text-center">
            Unidade de destino
          </th>
          <th scope="col" class="text-center col-compact">Liberar</th>
          <th scope="col" class="text-center">Status</th>
          <th scope="col" class="text-center col-compact">
            Chat
            <span class="infoTtChat" v-if="totalMensagensNaoLidas > 0">
              {{ totalMensagensNaoLidas }}
            </span>
          </th>
          <th scope="col" class="text-center col-hora-prevista">
            Hora Prevista Chegar
          </th>
          <th scope="col" class="text-center col-compact">Tempo decorrido</th>
          <th scope="col" class="text-center col-acoes">
            Informações
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(item, index) in filteredDados"
          :key="index"
          :class="getStatusClass(item.status_sol.cod, 'autorizar')"
        >
          <td class="text-center">{{ formattedDate(item.dhSolicitacao) }}</td>
          <td class="text-center">{{ item.paciente?.nome }}</td>
          <td class="text-center">
            {{ item.tipo_ambulancia?.tipo }}
          </td>
          <td class="text-center">
            {{ item.tipo_urgencia?.descricao }}
          </td>
          <td class="text-center">
            {{ item.unidade_solicitante?.NOME_FANTA }}
          </td>
          <td class="text-center">
            <template v-if="item.regulacao?.unidade_executante?.NOME_FANTA">
              {{ item.regulacao.unidade_executante.NOME_FANTA }}
            </template>
          </td>
          <td v-if="item.status_sol.cod >= 2 && item.status_sol.cod <= 7" class="text-center">
            <img
              class="iconeLiberar"
              @click="openModalDisparar(item.id)"
              src="/img/SistemaAmbulancias-Icones_icone01.svg"
              alt=""
            />
          </td>
          <td v-else class="text-center">
            <img class="iconeInativo" src="/img/icone_ambulancia_cinza.svg" alt="" />
          </td>
          <td class="text-center">
            {{ getStatusLabel(item.status_sol.cod) }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              @click="openModalChat(item.id)"
              src="/img/SistemaAmbulancias-Icones_icone04.svg"
            />
            <span
              v-if="getTotalNaoLidas(item.id) > 0"
              class="infoTtChat"
              style="margin: -10px; position: absolute; color: white"
            >{{ getTotalNaoLidas(item.id) }}</span>
            <span
              v-else
              class="infoTtChatTotal"
              style="margin: -10px; position: absolute; color: white"
            >{{ getTotalMensagens(item.id) }}</span>
          </td>
          <td class="text-center col-hora-prevista">
            <span v-if="item.status_sol.cod > 2">{{ getFormattedTime(item) }}</span>
            <span v-else>-</span>
          </td>
          <td class="text-center col-compact">
            {{ getElapsedTimeSolicitacao(item, currentTime) }}
          </td>
          <td class="text-center col-acoes">
            <div class="acoes-icons">
              <img
                class="iconeLiberar"
                @click="openModalActions(item.id, '1')"
                src="/img/icone_dados_clinicos_user.svg"
                alt="Dados Clínicos"
              />
              <img
                class="iconeLiberar"
                @click="openModalActions(item.id, '3')"
                src="/img/icone_timeline.svg"
                alt="Timeline"
              />
              <img
                v-if="item.regulacao?.disparo"
                class="iconeLiberar"
                @click="openModalActions(item.id, '2')"
                src="/img/icone_ambulancia_vermelha.svg"
                alt="Dados da Ambulância"
              />
              <img v-else class="iconeInativo" src="/img/icone_ambulancia_cinza.svg" alt="Dados da Ambulância" />
              <img class="iconeLiberar" src="/img/SistemaAmbulancias-Icones_icone09.svg" alt="Localização" />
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
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    </div>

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
      <ModalDadosClinicos :item="itemSelecionado" />
    </vue-modality>

    <ModalCancelarSolicitacao
      ref="cancelarSol"
      endpoint="solicitacao/setCancelar"
      @cancelled="disparoStore.getLista('Lista')"
    />

    <vue-modality
      class="disparar"
      ref="disparar"
      title="LIBERAÇÃO AMBULANCIA DA CENTRAL PARA A SOLICITANTE"
      centered
      width="55%"
      hide-footer
      @hide="refresh()"
    >
      <Disparar
        :item="dados.Lista.find((item) => item.id === itemSelecionadoId)"
        @close="closeModalDisparar"
      />
    </vue-modality>

    <ModalChat ref="modalChat" :markAsRead="true" />
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from "vue";
import Disparar from "./modais/Disparar.vue";
import ModalDadosClinicos from "@/components/shared/ModalDadosClinicos.vue";
import ModalCancelarSolicitacao from "@/components/shared/ModalCancelarSolicitacao.vue";
import ModalChat from "@/components/shared/ModalChat.vue";
import FilterButtons from "@/components/shared/FilterButtons.vue";
import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "@/stores/base";
import { useChatStore } from "@/stores/chat";
import { useFilters } from "@/utils/userFilter";
import {
  formattedDate,
  getFormattedTime,
  getStatusLabel,
  getStatusClass,
  getElapsedTimeSolicitacao,
} from "@/utils/formatters";

const disparoStore = useDisparoStore();
const baseStore = useBaseStore();
const chatStore = useChatStore();

defineEmits(["mudaAba"]);

const itemSelecionadoId = ref(null);
const itemSelecionado = ref(null);
const disparar = ref(null);
const modalDadosClinicos = ref(null);
const cancelarSol = ref(null);
const modalChat = ref(null);
const currentTime = ref(new Date());

const dados = computed(() => disparoStore.selects);

const {
  emRegulacaoActive,
  canceladoActive,
  finalizadoActive,
  andamentoActive,
  searchQuery,
  countCancelados,
  countEmRegulacao,
  countFinalizados,
  countAndamento,
  filteredDados,
  toggleFilterFinalizados,
  toggleFilterStatus,
  toggleAndamento,
} = useFilters(dados);

const openModalActions = (id, iconNumber) => {
  if (dados.value?.Lista) {
    const item = dados.value.Lista.find((i) => i.id === id);
    if (item) {
      itemSelecionado.value = { ...item, iconeSelect: iconNumber };
      modalDadosClinicos.value.open();
    }
  }
};

const openModalChat = (itemOrId) => {
  modalChat.value?.open(itemOrId);
};

const openModalCancelarTb = (itemOrId) => {
  cancelarSol.value?.open(itemOrId);
};

const refresh = () => {
  disparoStore.getLista("Lista");
  disparoStore.equipe = [];
};

const closeModalDisparar = () => {
  disparar.value.hide();
};

const intervalId = setInterval(() => {
  currentTime.value = new Date();
}, 1000);

const getTotalNaoLidas = (idSolicitacao) =>
  chatStore.getTotalNaoLidasPorSolicitacao(idSolicitacao, baseStore.usuario?.cnes);

const getTotalMensagens = (idSolicitacao) =>
  chatStore.getTotalMensagensPorSolicitacao(idSolicitacao);

const totalMensagensNaoLidas = computed(() =>
  chatStore.getTotalNaoLidasLista(filteredDados.value, baseStore.usuario?.cnes)
);

onMounted(() => {
  disparoStore.getLista("Lista");
  chatStore.getTotalNaoLida();
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

const openModalDisparar = (id) => {
  itemSelecionadoId.value = id;
  disparar.value.open();
};
</script>

<style>
.dadosClinicos .vue-modality-dialog {
  max-height: 85vh;
}

.bg-transparent {
  background-color: transparent !important;
}
</style>
