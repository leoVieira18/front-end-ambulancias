<template>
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
    :showEmRegulacao="false"
    @toggleEmRegulacao="toggleFilterStatus(8)"
    @toggleCancelados="toggleFilterStatus(0)"
    @toggleFinalizados="toggleFilterFinalizados"
    @toggleAndamento="toggleAndamento"
    @update:searchQuery="searchQuery = $event"
  />

  <table class="table table-acompanhar">
    <thead>
      <tr>
        <th scope="col" class="text-center">Ordem</th>
        <th style="width: 25%" scope="col" class="text-center">
          Nome paciente
        </th>
        <th scope="col" class="text-center">Prioridade</th>
        <th scope="col" class="text-center">Dados Clínicos</th>
        <th style="width: 5%" scope="col" class="text-center">Data/hora</th>
        <th style="width: 15%" scope="col" class="text-center">
          Unidade solicitante
        </th>
        <th style="width: 15%" scope="col" class="text-center">
          Unidade de destino
        </th>
        <th scope="col" class="text-center">Status</th>
        <th scope="col" class="text-center">
          Chat
          <span class="infoTtChat" v-if="totalMensagensNaoLidas > 0">
            {{ totalMensagensNaoLidas }}
          </span>
        </th>
        <th scope="col" class="text-center">Hora de Liberação</th>
        <th scope="col" class="text-center">Hora Prevista Chegar</th>
        <th scope="col" class="text-center">Tempo decorrido</th>
        <th scope="col" class="text-center">Hora Chegada Solicitante</th>
        <th style="width: 16%" scope="col" class="text-center">Informações</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="(item, index) in filteredDados"
        :key="index"
        :class="getStatusClass(item.statusSolicitacao)"
      >
        <td class="text-center">
          {{ index + 1 }}
        </td>
        <td class="text-center">
          {{ item.paciente?.nome }}
        </td>
        <td v-if="item.classificacaoRisco == 'EMERGENCIA'" class="text-center">
          <span class="emergencia"></span>
        </td>
        <td v-else class="text-center"><span class="urgencia"></span></td>
        <td
          v-if="[1, 2, 7].includes(Number(item.statusSolicitacao))"
          class="text-center"
        >
          <img
            class="iconeLiberar"
            @click="openMyModal(item.id, 1)"
            src="/img/SistemaAmbulancias-Icones_icone01.svg"
            alt=""
          />
        </td>
        <td v-else class="text-center">
          <img
            class="iconeLiberar"
            @click="openMyModal(item.id, 1)"
            src="/img/icone_ambulancia_cinza.svg"
            alt=""
          />
        </td>

        <td class="text-center">
          {{ formattedDate(item.dhSolicitacao) }}
        </td>
        <td class="text-center">{{ item.unidade_solicitante?.NOME_FANTA }}</td>
        <td v-if="item.regulacao" class="text-center">
          {{ item.regulacao.unidade_executante?.NOME_FANTA }}
        </td>
        <td v-else class="text-center"></td>
        <td class="text-center">
          {{ getStatusLabel(item.statusSolicitacao, "acompanhar") }}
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
        <td v-if="item.regulacao?.disparo" class="text-center">
          {{ item.regulacao.disparo.tempos_disparo?.[0]?.dataHora?.split(" ")[1] }}
        </td>
        <td v-else class="text-center">-</td>
        <td v-if="item.regulacao?.disparo" class="text-center">
          <span v-if="item.statusSolicitacao > 2">{{
            getFormattedTime(item)
          }}</span>
        </td>
        <td v-else class="text-center">-</td>
        <td v-if="item.regulacao?.disparo" class="text-center">
          {{ elapsedTime[index] }}
        </td>
        <td v-else class="text-center">-</td>
        <td
          v-if="
            item.regulacao?.disparo &&
            item.regulacao.disparo.tempos_disparo?.length > 1 &&
            item.regulacao.disparo.tempos_disparo[0].statusSolicitacao == '3'
          "
          class="text-center"
        >
          {{ item.regulacao.disparo.tempos_disparo[1].dataHora?.split(" ")[1] }}
        </td>
        <td v-else class="text-center">-</td>
        <td class="text-center">
          <img
            class="iconeLiberar"
            @click="openMyModal(item.id, 1)"
            src="/img/icone_dados_clinicos_user.svg"
            alt="Dados Clínicos"
          />
          <img
            class="iconeLiberar"
            @click="openMyModal(item.id, 3)"
            src="/img/icone_timeline.svg"
            alt="Timeline"
          />
          <img
            v-if="item.regulacao?.disparo"
            class="iconeLiberar"
            @click="openMyModal(item.id, 2)"
            src="/img/icone_ambulancia_vermelha.svg"
            alt="Dados Ambulância"
          />
          <img
            v-else
            class="iconeInativo"
            src="/img/icone_ambulancia_cinza.svg"
            alt="Dados Ambulância"
          />
          <template v-if="item.statusSolicitacao === 7 || item.statusSolicitacao === 0">
            <img
              class="iconeLiberar"
              style="cursor: default"
              src="/img/icone_cancelar_vermelho.svg"
              alt="Cancelar Solicitação"
            />
          </template>
          <template v-else>
            <img
              class="iconeLiberar"
              @click="openModalCancelarTb(item)"
              src="/img/icone_cancelar_vermelho.svg"
              alt="Cancelar Solicitação"
            />
          </template>
        </td>
      </tr>
    </tbody>
  </table>

  <vue-modality
    class="info"
    ref="myRef"
    title=""
    centered
    width="55%"
    hide-cancel
    ok-title="Fechar"
    @ok="myRef.hide()"
  >
    <ModalDadosClinicos :item="itemSelecionado" />
  </vue-modality>

  <ModalCancelarSolicitacao
    ref="cancelarSol"
    endpoint="solicitacao/setCancelar"
    @cancelled="baseStore.getListaAcompanhar()"
  />

  <ModalChat ref="modalChat" :markAsRead="true" />
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from "vue";
import { useBaseStore } from "@/stores/base";
import { useChatStore } from "@/stores/chat";
import FilterButtons from "@/components/shared/FilterButtons.vue";
import ModalDadosClinicos from "@/components/shared/ModalDadosClinicos.vue";
import ModalCancelarSolicitacao from "@/components/shared/ModalCancelarSolicitacao.vue";
import ModalChat from "@/components/shared/ModalChat.vue";
import { useFilters } from "@/utils/userFilter";
import {
  formattedDate,
  getFormattedTime,
  getStatusLabel,
  getStatusClass,
  calculateElapsedTime,
} from "@/utils/formatters";

const baseStore = useBaseStore();
const chatStore = useChatStore();
const dados = computed(() => baseStore.listaAcompanhar);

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
} = useFilters(dados, {
  page: "acompanhar",
  statusAccessor: (item) => item?.statusSolicitacao ?? item?.status_sol?.cod,
});

defineEmits(["mudaAba"]);

const modalChat = ref(null);
const itemSelecionado = ref(null);
const cancelarSol = ref(null);
const myRef = ref(null);
const elapsedTime = ref([]);

const updateElapsedTimes = () => {
  const currentTime = new Date();
  if (dados.value?.content) {
    elapsedTime.value = dados.value.content.map((item) => {
      const dataHora = item?.regulacao?.disparo?.tempos_disparo?.[0]?.dataHora;
      return dataHora ? calculateElapsedTime(dataHora, currentTime) : "-";
    });
  }
};

const intervalId = setInterval(updateElapsedTimes, 1000);

const getTotalNaoLidas = (idSolicitacao) =>
  chatStore.getTotalNaoLidasPorSolicitacao(idSolicitacao, baseStore.usuario?.cnes);

const getTotalMensagens = (idSolicitacao) =>
  chatStore.getTotalMensagensPorSolicitacao(idSolicitacao);

const totalMensagensNaoLidas = computed(() =>
  chatStore.getTotalNaoLidasLista(filteredDados.value, baseStore.usuario?.cnes)
);

onMounted(() => {
  baseStore.getListaAcompanhar();
  chatStore.getTotalNaoLida();
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

const openModalChat = (itemOrId) => {
  modalChat.value?.open(itemOrId);
};

const openModalCancelarTb = (itemOrId) => {
  cancelarSol.value?.open(itemOrId);
};

const openMyModal = (id, iconNumber) => {
  if (dados.value?.content?.length > 0) {
    const item = dados.value.content.find((i) => i.id === id);
    if (item) {
      itemSelecionado.value = { ...item, iconeSelect: iconNumber };
      myRef.value.open();
    }
  }
};
</script>

<style>
.trCancelado {
  --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
  --bs-table-bg: #99ff99 !important;
}

.trLiberar,
.trAguardando,
.trAguardandoLiberacao {
  --bs-table-bg: #a9d3ff !important;
}

.trEmRegula {
  --bs-table-bg: #fdfd9f !important;
}

.trNormal {
  --bs-table-bg: #f2f1f3 !important;
}

.info .vue-modality-dialog {
  height: 95vh;
}

.table-acompanhar {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-acompanhar th,
td {
  padding: 0.75rem;
  vertical-align: middle;
  border-top: 0 !important;
  border-collapse: separate;
  border-spacing: 4px;
  background-color: #aeaeae;
  cursor: pointer;
}

.bg-transparent {
  background-color: transparent !important;
}

.table-acompanhar thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  cursor: default;
}

.table-acompanhar tbody td {
  border: 0 !important;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}

.emergencia {
  height: 25px;
  width: 25px;
  background-color: #dc1e15 !important;
  border-radius: 50%;
  display: inline-block;
  vertical-align: center;
}

.urgencia {
  height: 25px;
  width: 25px;
  background-color: #e4d32b;
  border-radius: 50%;
  display: inline-block;
}

.iconeLiberar,
.iconeInativo {
  height: 40px;
}

span.infoTtChat {
  background-color: red;
  padding: 5px;
  border-radius: 10px;
}

span.infoTtChatTotal {
  background-color: rgb(187, 187, 187);
  padding: 5px;
  border-radius: 10px;
}
</style>
