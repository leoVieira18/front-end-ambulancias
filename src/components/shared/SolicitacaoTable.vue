<template>
  <div :class="{ 'table-responsive': true, 'table-hover': true }">
    <table class="table table-vaga-zero">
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
          <th scope="col" class="text-center">Regular</th>
          <th scope="col" class="text-center">Status</th>
          <th scope="col" class="text-center">
            Chat
            <span class="infoTtChat" v-if="chatStore.msgList.length > 0">
              {{ chatStore.msgList.length }}
            </span>
          </th>
          <th scope="col" class="text-center">HEC</th>
          <th scope="col" class="text-center">Tempo decorrido</th>
          <th style="width: 14%" scope="col" class="text-center">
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
              v-if="
                chatStore.msgList.filter(
                  (message) =>
                    message.idSolicitacao == item.id &&
                    message.lida == 0 &&
                    message.cnes != baseStore.usuario.cnes
                ).length > 0
              "
              class="infoTtChat"
              style="margin: -10px; position: absolute; color: white"
            >{{
              chatStore.msgList.filter((message) => message.idSolicitacao == item.id)
                .length
            }}</span>
            <span
              v-else
              class="infoTtChatTotal"
              style="margin: -10px; position: absolute; color: white"
            >{{
              chatStore.msgList.filter((message) => message.idSolicitacao == item.id)
                .length
            }}</span>
          </td>
          <td class="text-center">
            <span v-if="item.status_sol.cod > 2">{{
              getFormattedTime(item)
            }}</span>
            <span v-else>-</span>
          </td>
          <td v-if="item.status_sol.cod == 7" class="text-center">
            {{
              calculateElapsedTime(
                item.dhSolicitacao,
                item.regulacao?.disparo?.tempos_disparo?.[4]?.dataHora
              )
            }}
          </td>
          <td v-else class="text-center">
            {{ elapsedTime[index] }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              @click="$emit('openMyModal', item.id, '1')"
              src="/img/icone_dados_clinicos_user.svg"
              alt=""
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
              alt=""
            />
            <img
              v-else
              class="iconeInativo"
              src="/img/icone_ambulancia_cinza.svg"
              alt=""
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
import { onMounted, onBeforeUnmount, ref } from "vue";
import { useChatStore } from "@/stores/chat";
import { useRegulacaoStore } from "@/stores/regulacao";
import { useBaseStore } from "@/stores/base";
import modalRegular from "../modals/modalRegular.vue";
import {
  formattedDate,
  getFormattedTime,
  getStatusClass,
  calculateElapsedTime,
} from "@/utils/formatters";

const regular = ref();
const chatStore = useChatStore();
const regulacaoStore = useRegulacaoStore();
const baseStore = useBaseStore();

const elapsedTime = ref([]);
const itemSelecionado = ref([]);
const props = defineProps({
  listSolicitacao: {
    type: Array,
    required: true,
    default: () => [],
  },
});

defineEmits(["openModalChat", "openMyModal", "openModalCancelarTb"]);

const updateElapsedTimes = () => {
  const currentTime = new Date();
  elapsedTime.value = props.listSolicitacao.map((item) =>
    calculateElapsedTime(item.dhSolicitacao, currentTime)
  );
};

const intervalId = setInterval(updateElapsedTimes, 1000);

onMounted(() => {
  chatStore.getTotalNaoLida();
  updateElapsedTimes();
});

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

const openModalRegular = async (id) => {
  const retBloquear = await regulacaoStore.bloquearSolicitacao(id);
  if (!retBloquear) return;

  if (props.listSolicitacao) {
    itemSelecionado.value = null;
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

.table-vaga-zero {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-vaga-zero th,
td {
  padding: 0.75rem;
  vertical-align: middle;
  border-top: 0 !important;
  border-collapse: separate;
  border-spacing: 4px;
}

.bg-transparent {
  background-color: transparent !important;
}

.table-vaga-zero thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
}

.table-vaga-zero tbody td {
  border: 0 !important;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}

.iconeLiberar {
  height: 40px;
  cursor: pointer;
}

.iconeInativo {
  height: 40px;
  cursor: default;
  filter: grayscale(100%);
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
