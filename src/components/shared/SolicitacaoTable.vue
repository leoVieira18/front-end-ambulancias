<template>
  <div class="sms-table-card table-responsive">
    <table class="table table-vaga-zero">
      <thead>
        <tr>
          <th scope="col" class="text-center col-compact">Data/hora</th>
          <th style="width: 19%" scope="col" class="text-center">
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
          <th scope="col" class="text-center col-compact">Regular</th>
          <th scope="col" class="text-center">Status</th>
          <th scope="col" class="text-center col-compact">
            Chat
            <span class="infoTtChat" v-if="totalMensagensNaoLidas > 0">
              {{ totalMensagensNaoLidas }}
            </span>
          </th>
          <th scope="col" class="text-center col-hora-prevista">HEC</th>
          <th scope="col" class="text-center col-compact">Tempo decorrido</th>
          <th scope="col" class="text-center col-acoes-4">
            Informações
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-if="props.listSolicitacao.length > 0"
          v-for="(item, index) in props.listSolicitacao"
          :key="index"
          :class="getStatusClass(item.status_sol.cod)"
        >
          <td class="text-center">{{ formattedDate(item.dhSolicitacao) }}</td>
          <td class="text-center">{{ item.paciente?.nome }}</td>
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
            v-if="[1, 2, 7, 8].includes(Number(item.status_sol.cod))"
            class="text-center"
          >
            <img
              class="iconeLiberar"
              @click="openModalRegular(item.id)"
              src="/img/SistemaAmbulancias-Icones_icone01.svg"
              alt=""
            />
          </td>
          <td v-else class="text-center">
            <img
              class="iconeLiberar"
              @click="openModalRegular(item.id)"
              src="/img/icone_ambulancia_cinza.svg"
              alt=""
            />
          </td>
          <td class="text-center">
            {{ item.status_sol.descricao }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              @click="$emit('openModalChat', item.id)"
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
            <span v-if="item.status_sol.cod > 2">{{
              getFormattedTime(item)
            }}</span>
            <span v-else>-</span>
          </td>
          <td class="text-center col-compact">
            {{ getElapsedTimeSolicitacao(item, currentTime) }}
          </td>
          <td class="text-center col-acoes-4">
            <div class="acoes-icons">
              <img
                class="iconeLiberar"
                @click="$emit('openMyModal', item.id, '1')"
                src="/img/icone_dados_clinicos_user.svg"
                alt="Dados Clínicos"
              />
              <img
                class="iconeLiberar"
                @click="$emit('openMyModal', item.id, '3')"
                src="/img/icone_timeline.svg"
                alt="Timeline"
              />
              <img
                v-if="item.regulacao?.disparo"
                class="iconeLiberar"
                @click="$emit('openMyModal', item.id, '2')"
                src="/img/icone_ambulancia_vermelha.svg"
                alt="Dados da Ambulância"
              />
              <img
                v-else
                class="iconeInativo"
                src="/img/icone_ambulancia_cinza.svg"
                alt="Dados da Ambulância"
              />
              <img
                v-if="![0, 7, 9].includes(Number(item.status_sol.cod))"
                class="iconeLiberar"
                @click="$emit('openModalCancelarTb', item.id)"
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
        <tr v-else>
          <td colspan="13" class="text-center">Nenhuma solicitação encontrada.</td>
        </tr>
      </tbody>
    </table>
  </div>
  <modalRegular ref="regular" :item="itemSelecionado" @close="closeModalRegular" />
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from "vue";
import { useChatStore } from "@/stores/chat";
import { useRegulacaoStore } from "@/stores/regulacao";
import { useBaseStore } from "@/stores/base";
import modalRegular from "../modals/modalRegular.vue";
import {
  formattedDate,
  getFormattedTime,
  getStatusClass,
  getElapsedTimeSolicitacao,
} from "@/utils/formatters";

const regular = ref();
const chatStore = useChatStore();
const regulacaoStore = useRegulacaoStore();
const baseStore = useBaseStore();

const currentTime = ref(new Date());
const itemSelecionado = ref({});
const props = defineProps({
  listSolicitacao: {
    type: Array,
    required: true,
    default: () => [],
  },
});

const getTotalNaoLidas = (idSolicitacao) =>
  chatStore.getTotalNaoLidasPorSolicitacao(idSolicitacao, baseStore.usuario?.cnes);

const getTotalMensagens = (idSolicitacao) =>
  chatStore.getTotalMensagensPorSolicitacao(idSolicitacao);

const totalMensagensNaoLidas = computed(() =>
  chatStore.getTotalNaoLidasLista(props.listSolicitacao, baseStore.usuario?.cnes)
);

defineEmits(["openModalChat", "openMyModal", "openModalCancelarTb"]);

const intervalId = setInterval(() => {
  currentTime.value = new Date();
}, 1000);

onMounted(() => {
  chatStore.getTotalNaoLida();
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

const openModalRegular = async (id) => {
  const retBloquear = await regulacaoStore.bloquearSolicitacao(id);
  if (!retBloquear) return;

  if (props.listSolicitacao) {
    const item = props.listSolicitacao.find((i) => i.id === id);
    if (item) {
      itemSelecionado.value = item;
      regular.value.open();
    }
  }
};

const closeModalRegular = () => {
  regular.value.hide();
};
</script>

<style>
.regular .vue-modality-dialog {
  height: 85vh;
  overflow: hidden !important;
}

.regular .vm-body {
  display: flex;
  flex-direction: column;
  max-height: 100%;
}

.regular .modal-regular-container {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  margin-bottom: 20px;
}

.dadosClinicos .vue-modality-dialog {
  max-height: 85vh;
}

.repetido {
  color: red;
}

.bg-transparent {
  background-color: transparent !important;
}
</style>
