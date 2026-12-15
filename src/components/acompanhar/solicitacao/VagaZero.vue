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

  <div class="sms-table-card table-responsive">
  <table class="table table-acompanhar">
    <thead>
      <tr>
        <th scope="col" class="text-center col-compact">Ordem</th>
        <th style="width: 17%" scope="col" class="text-center">
          Nome paciente
        </th>
        <th scope="col" class="text-center col-compact">Prioridade</th>
        <th scope="col" class="text-center col-compact">Dados Clínicos</th>
        <th scope="col" class="text-center col-compact">Data/hora</th>
        <th style="width: 12%" scope="col" class="text-center">
          Unidade solicitante
        </th>
        <th style="width: 12%" scope="col" class="text-center">
          Unidade de destino
        </th>
        <th scope="col" class="text-center">Status</th>
        <th scope="col" class="text-center col-compact">
          Chat
          <span class="infoTtChat" v-if="totalMensagensNaoLidas > 0">
            {{ totalMensagensNaoLidas }}
          </span>
        </th>
        <th scope="col" class="text-center col-hora-prevista">Hora de Liberação</th>
        <th scope="col" class="text-center col-hora-prevista">Hora Prevista Chegar</th>
        <th scope="col" class="text-center col-compact">Tempo decorrido</th>
        <th scope="col" class="text-center col-hora-prevista">Hora Chegada Solicitante</th>
        <th scope="col" class="text-center col-acoes-4">Informações</th>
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
        <td v-if="item.regulacao?.disparo" class="text-center col-hora-prevista">
          {{ item.regulacao.disparo.tempos_disparo?.[0]?.dataHora?.split(" ")[1] }}
        </td>
        <td v-else class="text-center col-hora-prevista">-</td>
        <td v-if="item.regulacao?.disparo" class="text-center col-hora-prevista">
          <span v-if="item.statusSolicitacao > 2">{{
            getFormattedTime(item)
          }}</span>
        </td>
        <td v-else class="text-center col-hora-prevista">-</td>
        <td v-if="item.regulacao?.disparo" class="text-center col-compact">
          {{
            getElapsedTimeSolicitacao(
              item,
              currentTime,
              item.regulacao?.disparo?.tempos_disparo?.[0]?.dataHora ?? null
            )
          }}
        </td>
        <td v-else class="text-center col-compact">-</td>
        <td
          v-if="
            item.regulacao?.disparo &&
            item.regulacao.disparo.tempos_disparo?.length > 1 &&
            item.regulacao.disparo.tempos_disparo[0].statusSolicitacao == '3'
          "
          class="text-center col-hora-prevista"
        >
          {{ item.regulacao.disparo.tempos_disparo[1].dataHora?.split(" ")[1] }}
        </td>
        <td v-else class="text-center col-hora-prevista">-</td>
        <td class="text-center col-acoes-4">
          <div class="acoes-icons">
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
                class="iconeInativo"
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
          </div>
        </td>
      </tr>
    </tbody>
  </table>
  </div>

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
  getElapsedTimeSolicitacao,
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
const currentTime = ref(new Date());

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
.info .vue-modality-dialog {
  height: 95vh;
}

.bg-transparent {
  background-color: transparent !important;
}

.emergencia {
  height: 22px;
  width: 22px;
  background-color: #dc2626 !important;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.2);
}

.urgencia {
  height: 22px;
  width: 22px;
  background-color: #eab308;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 0 3px rgba(234, 179, 8, 0.22);
}
</style>
