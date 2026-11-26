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
    @toggleEmRegulacao="toggleFilterStatus(8)"
    @toggleCancelados="toggleFilterStatus(0)"
    @toggleFinalizados="toggleFilterFinalizados"
    @toggleAndamento="toggleAndamento"
    @update:searchQuery="searchQuery = $event"
  />

  <solicitacaoTable
    :listSolicitacao="filteredDados"
    @openModalChat="openModalChat"
    @openMyModal="openMyModal"
    @openModalCancelarTb="openModalCancelarTb"
  />

  <vue-modality
    ref="myRef"
    class="dadosClinicos"
    centered
    width="890px"
    title=""
    hide-cancel
    ok-title="Fechar"
    @ok="myRef.hide()"
  >
    <ModalDadosClinicos :item="itemSelecionado" />
  </vue-modality>

  <ModalCancelarSolicitacao
    ref="cancelarSol"
    endpoint="solicitacao/setCancelar"
    @cancelled="regulacaoStore.getLista('Lista')"
  />

  <ModalChat ref="modalChat" :markAsRead="true" />
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import { useRegulacaoStore } from "@/stores/regulacao";
import { useChatStore } from "@/stores/chat";
import FilterButtons from "@/components/shared/FilterButtons.vue";
import solicitacaoTable from "@/components/shared/SolicitacaoTable.vue";
import ModalDadosClinicos from "@/components/shared/ModalDadosClinicos.vue";
import ModalCancelarSolicitacao from "@/components/shared/ModalCancelarSolicitacao.vue";
import ModalChat from "@/components/shared/ModalChat.vue";
import { useFilters } from "@/utils/userFilter";

const regulacaoStore = useRegulacaoStore();
const chatStore = useChatStore();

const myRef = ref(null);
const modalChat = ref(null);
const cancelarSol = ref(null);
const itemSelecionado = ref(null);

defineEmits(["mudaAba"]);

const dados = computed(() => regulacaoStore.selects);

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
} = useFilters(dados, { page: "regular" });

const openModalCancelarTb = (itemOrId) => {
  cancelarSol.value?.open(itemOrId);
};

const openModalChat = (itemOrId) => {
  modalChat.value?.open(itemOrId);
};

const openMyModal = (id, iconNumber) => {
  if (dados.value?.Lista) {
    const item = dados.value.Lista.find((i) => i.id === id);
    if (item) {
      itemSelecionado.value = { ...item, iconeSelect: iconNumber };
      myRef.value.open();
    }
  }
};

onMounted(() => {
  regulacaoStore.getLista("Lista");
  chatStore.getTotalNaoLida();
});
</script>

<style></style>
