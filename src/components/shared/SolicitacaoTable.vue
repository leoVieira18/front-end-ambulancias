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
          <th scope="col" class="text-center">Chat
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
            v-if="
              item.status_sol.cod == 1 ||
              item.status_sol.cod == 2 ||
              item.status_sol.cod == 7 ||
              item.status_sol.cod == 8
            "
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
            <span v-if="chatStore.msgList.filter(message => message.idSolicitacao == item.id && message.lida == 0 && message.cnes != baseStore.usuario.cnes).length > 0" 
            class="infoTtChat" 
            style="margin:-10px; position: absolute;color: white">{{
              chatStore.msgList.filter(message => message.idSolicitacao == item.id).length
              }}</span>
              <span v-else
            class="infoTtChatTotal" 
            style="margin:-10px; position: absolute;color: white">{{
              chatStore.msgList.filter(message => message.idSolicitacao == item.id).length
              }}</span>
             
          </td>
          <td class="text-center">
            <span v-if="item.status_sol.cod > 2">{{
              getFormattedTime(item)
            }} </span>
            <span v-else>-</span>
          </td>
          <!-- <td v-if="item.status_sol.cod == 0" class="text-center">
            {{
              calculateFinalElapsedTime(
                item.dhSolicitacao,
                item.dadosCancelamento.timestamp
              )
            }}
          </td> -->
          <td v-if="item.status_sol.cod == 7" class="text-center">
            {{
              calculateFinalElapsedTime(
                item.dhSolicitacao,
                item.regulacao.disparo.tempos_disparo[4].dataHora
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
            <!-- Icone retirado, habilitar somente quando implementar o gps -->
            <!-- <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone09.svg"
              alt=""
            /> -->
            <img
              v-if="![0,7,9].includes(item.status_sol.cod)"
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
  <modalRegular ref="regular" :item="itemSelecionado" @close="closeModalRegular"  /> 
</template>
<script setup>



import {defineProps, onMounted, ref} from 'vue';
import { useChatStore } from "@/stores/chat";
import { useRegulacaoStore } from "@/stores/regulacao";
import { useBaseStore } from "@/stores/base";
import moment from "moment";
import modalRegular from '../modals/modalRegular.vue';

const regular = ref();
const chatStore = useChatStore();
const regulacaoStore = useRegulacaoStore();
const baseStore = useBaseStore();

const chatContainer = ref(null);
const elapsedTime = ref([]);
const itemSelecionado = ref([]);
    const props = defineProps({
        listSolicitacao: {
            type: Array,
            required: true,
            default: () => []
        }
    });

onMounted(() => {
    chatStore.setChatContainer(chatContainer);
    chatStore.getTotalNaoLida();
    console.log("Lista de solicitações:", props.listSolicitacao);
});



const openModalRegular = async (id) => {
  let retBloquear = await regulacaoStore.bloquearSolicitacao(id);

  if (!retBloquear) return;

  if (props.listSolicitacao) {
    itemSelecionado.value = null;
    const item = props.listSolicitacao.find((item) => item.id === id);
    if (item) {
      itemSelecionado.value = item;

      regular.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados or dados.Lista is undefined");
  }
};


const delBloqueio = () => {
  regulacaoStore.getLista("Lista");
  regulacaoStore.desbloquearSolicitacao(itemSelecionado.value.id);
};

const closeModalRegular = () => {
  regular.value.hide();
};


const calculateFinalElapsedTime = (dhSolicitacao, cancelTime) => {
  const startTime = new Date(dhSolicitacao);
  const endTime = new Date(cancelTime);

  const diffInSeconds = Math.floor((endTime - startTime) / 1000);
  const hoursDiff = Math.floor(diffInSeconds / 3600);
  const minutesDiff = Math.floor((diffInSeconds % 3600) / 60);
  const secondsDiff = diffInSeconds % 60;

  return `${pad(hoursDiff)}:${pad(minutesDiff)}:${pad(secondsDiff)}`;
};


const pad = (num) => {
  return num < 10 ? `0${num}` : num;
};

const intervalId = setInterval(() => {
  updateElapsedTimes();
}, 1000);

// onBeforeUnmount(() => {
//   clearInterval(intervalId);
// });

const updateElapsedTimes = () => {
  const currentTime = new Date();
  moment.locale("pt-br");
  elapsedTime.value = 
  props.listSolicitacao.map((item) => {
    if (item.dhSolicitacao) {
      const targetTime = new Date(item.dhSolicitacao);

      const diffInSeconds = Math.floor((currentTime - targetTime) / 1000);
      const hoursDiff = Math.floor(diffInSeconds / 3600);
      const minutesDiff = Math.floor((diffInSeconds % 3600) / 60);
      const secondsDiff = diffInSeconds % 60;

      return `${pad(hoursDiff)}:${pad(minutesDiff)}:${pad(secondsDiff)}`;
    } else {
      return "-";
    }
  });
};


defineEmits([ 
    'openModalChat',
    'openMyModal', 
    'openModalCancelarTb'
]);



const getStatusClass = (statusCode) => {
  const statusStr = String(statusCode);
  return {
    trCancelado: statusStr === "0",
    trAguardando: statusStr === "1",
    trNormal: ["2", "3", "4", "5", "6"].includes(statusStr),
    trFinalizado: ["7", "9", "10"].includes(statusStr),
    trEmRegula: statusStr === "8",
  };
};

const formattedDate = (dateString) => {
  const date = new Date(dateString.replace(/-/g, "/"));
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};
const getFormattedTime = (item) => {
  if (item.status_sol.cod > 2 && item.status_sol.cod != 8) {
    const tempoEstimado = item?.regulacao?.disparo?.tempoEstimado ?? 0;
    return moment(item.dhSolicitacao)
      .add(tempoEstimado, "minute")
      .format("HH:mm");
  } else {
    return "-";
  }
};


// FUNÇÃO CHAT


</script>
<style>
.trCancelado {
  --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
  --bs-table-bg: #99ff99 !important;
}

.trLiberar {
  --bs-table-bg: #a9d3ff !important;
}

.trEmRegula {
  --bs-table-bg: #fdfd9f !important;
}

.trAguardando {
  --bs-table-bg: #a9d3ff !important;
}

.trAguardandoLiberacao {
  --bs-table-bg: #a9d3ff !important;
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

.trCancelado {
  --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
  --bs-table-bg: #99ff99 !important;
}

.trLiberar {
  --bs-table-bg: #a9d3ff !important;
}

.trEmRegula {
  --bs-table-bg: #fdfd9f !important;
}

.trAguardando {
  --bs-table-bg: #a9d3ff !important;
}

.trAguardandoLiberacao {
  --bs-table-bg: #a9d3ff !important;
}

.trNormal {
  --bs-table-bg: #f2f1f3 !important;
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
  /* background-color: #aeaeae; */
  /* cursor: pointer; */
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
  /* cursor: default; */
}

.unidade {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
}

.table-vaga-zero tbody td {
  border: 0 !important;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}

.cancelarSolicitacao .vue-modality-dialog {
  max-height: 35vh;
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

.chat-container {
  max-height: 400px;
  overflow-y: auto;
  padding: 0;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f5f5f5;
}

.chat-message {
  max-width: 70%;
  margin: 10px 5px;
  padding: 10px;
  border-radius: 10px;
  word-wrap: break-word;
  position: relative;
}

.message-left {
  background-color: #e0e0e0;
  text-align: left;
  border-bottom-left-radius: 0;
  margin-right: auto;
}

.message-right {
  background-color: #d1f7c4;
  text-align: right;
  border-bottom-right-radius: 0;
  margin-left: auto;
}

.timestamp {
  font-size: 0.8em;
  color: #888;
  position: absolute;
  bottom: 5px;
  right: 10px;
  padding: 0;
}

.no-messages {
  text-align: center;
  color: gray;
  padding: 20px;
  font-style: italic;
}
span.infoTtChat{
    background-color: red;
    padding: 5px 5px 5px 5px;
    border-radius: 10px;
    /* margin: 5px 0 5px 0; */
}
span.infoTtChatTotal{
    background-color: rgb(187, 187, 187);
    padding: 5px 5px 5px 5px;
    border-radius: 10px;
    /* margin: 5px 0 5px 0; */
}
</style>