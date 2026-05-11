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
        <th scope="col" class="text-center">Chat</th>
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
          {{ item.paciente.nome }}
        </td>
        <td v-if="item.classificacaoRisco == 'EMERGENCIA'" class="text-center">
          <span class="emergencia"></span>
        </td>
        <td v-else class="text-center"><span class="urgencia"></span></td>
        <td
          v-if="
            item.statusSolicitacao == 1 ||
            item.statusSolicitacao == 2 ||
            item.statusSolicitacao == 7
          "
          class="text-center"
        >
          <img
            class="iconeLiberar"
            @click="openModalInfo(item.id)"
            src="/img/SistemaAmbulancias-Icones_icone01.svg"
            alt=""
          />
        </td>
        <td v-else class="text-center">
          <img
            class="iconeLiberar"
            @click="openModalInfo(item.id)"
            src="/img/icone_ambulancia_cinza.svg"
            alt=""
          />
        </td>

        <td class="text-center">
          {{ formattedDate(item.dhSolicitacao) }}
        </td>
        <td class="text-center">{{ item.unidade_solicitante.NOME_FANTA }}</td>
        <td v-if="item.regulacao" class="text-center">
          {{ item.regulacao.unidade_executante.NOME_FANTA }}
        </td>
        <td v-else class="text-center"></td>
        <td class="text-center">
          {{ getStatusLabel(item.statusSolicitacao) }}
        </td>
        <td class="text-center">
          <img
            class="iconeLiberar"
            @click="openModalChat(item.id)"
            src="/img/SistemaAmbulancias-Icones_icone04.svg"
          />
        </td>
        <td v-if="item.regulacao && item.regulacao.disparo" class="text-center">
          {{ item.regulacao.disparo.tempos_disparo[0].dataHora.split(" ")[1] }}
        </td>
        <td v-else class="text-center">-</td>
        <td v-if="item.regulacao && item.regulacao.disparo" class="text-center">
          <span v-if="item.statusSolicitacao > 2">{{
            getFormattedTime(item)
          }}</span>
        </td>
        <td v-else class="text-center">-</td>
        <td v-if="item.regulacao && item.regulacao.disparo" class="text-center">
          {{ elapsedTime[index] }}
        </td>
        <td v-else class="text-center">-</td>
        <td
          v-if="
            item.regulacao &&
            item.regulacao.disparo &&
            item.regulacao.disparo.tempos_disparo.length > 1 &&
            item.regulacao.disparo.tempos_disparo[0].statusSolicitacao == '3'
          "
          class="text-center"
        >
          {{ item.regulacao.disparo.tempos_disparo[1].dataHora.split(" ")[1] }}
        </td>
        <td v-else class="text-center">-</td>
        <td class="text-center">
          <img
            class="iconeLiberar"
            @click="openMyModal(item.id, 1)"
            src="/img/icone_dados_clinicos_user.svg"
            alt="Dadops Clínicos"
          />
          <img class="iconeLiberar" 
           @click="openMyModal(item.id, 3)"
           src="/img/icone_timeline.svg" 
           alt="Timeline" />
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
            <!-- FUTURAMENTE QUANDO TIVER GPS -->
          <!-- <img
            class="iconeLiberar"
            src="/img/SistemaAmbulancias-Icones_icone09.svg"
            alt="GPS"
          /> -->
          <template
            v-if="item.statusSolicitacao === 7 || item.statusSolicitacao === 0"
          >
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

  <ul>
    <li v-for="(item, index) in dados.content" :key="index">
      {{ item.statusSolicitacao.length }}
    </li>
  </ul>

  <vue-modality
    class="info"
    ref="myRef"
    title=""
    centered
    width="55%"
    hide-cancel
    ok-title="Fechar"
    @ok="closeModal"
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
    @ok="setCancelar"
  >
    <div class="mb-2">
      <span>Motivo</span>
    </div>
    <div class="text-center">
      <textarea
        name="motivo"
        class="form-control"
        v-model="motivoCancelamento"
        rows="5"
      ></textarea>
    </div>
  </vue-modality>

  <vue-modality ref="modalChat" title="Chat" width="700px" hide-footer>
    <div ref="chatContainer" class="chat-container">
      <div v-if="chatStore.messages.length > 0">
        <div
          v-for="message in chatStore.messages"
          :key="message.id"
          :class="{
            'message-right': isUserMessage(message),
            'message-left': !isUserMessage(message),
          }"
          class="chat-message"
        >
          <p class="unidade">{{ message.unidade }}</p>
          <p>
            <strong
              >{{ isUserMessage(message) ? "Você" : message.nomeProfissional }}:
            </strong>
            {{ message.texto }}
          </p>
          <span class="timestamp"
            >{{ formatToTimeChat(message.dhEnvio) }}
          </span>
        </div>
      </div>
      <div v-else class="no-messages">
        <p>Sem mensagens ainda.</p>
      </div>
    </div>

    <div class="input-group mt-3">
      <input
        type="text"
        class="form-control"
        placeholder="Digite uma mensagem..."
        v-model="newMessage"
        @keyup.enter="sendMessage"
      />
      <button class="btn btn-primary" @click="sendMessage">Enviar</button>
    </div>
  </vue-modality>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed, nextTick } from "vue";
import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "../../../stores/base";
import { useChatStore } from "@/stores/chat";
import axios from "@/axios/axios-api";
import DadosClinicos from "./modais/DadosClinicos.vue";
import moment from "moment";
import FilterButtons from "@/components/shared/FilterButtons.vue";
import { useFilters } from "@/utils/userFilter";

const disparoStore = useDisparoStore();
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
} = useFilters(dados,{ page: "acompanhar" });


const emits = defineEmits(["mudaAba"]);

const newMessage = ref(null);
const modalChat = ref(null);
const chatContainer = ref(null);
const filterStatus = ref(null);
const filterFinalizados = ref(false);
// const canceladoActive = ref(false);
// const finalizadoActive = ref(false);
const itemSelecionado = ref(null);
const info = ref(null);
const cancelarSol = ref(null);
const motivoCancelamento = ref(null);
const myRef = ref(null);

onMounted(() => {
  baseStore.getListaAcompanhar();

  chatStore.setChatContainer(chatContainer);
});

const currentUser = baseStore.usuario.cpfProfissional;

const isUserMessage = (message) => {
  return message.cpfProfissional === currentUser;
};

const sendMessage = async () => {
  if (newMessage.value.trim()) {
    const config = {
      headers: {
        Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
      },
    };

    const messageData = {
      texto: newMessage.value,
      idSolicitacao: itemSelecionado.value,
      nomeProfissional: "Você",
      cpfProfissional: baseStore.usuario.cpfProfissional,
      dhEnvio: new Date()
        .toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" })
        .replace("T", " "),
    };

    try {
      const resp = await axios.post("chat/enviar", messageData, config);

      if (resp.data.success) {
        newMessage.value = "";
      } else {
        baseStore.error = { status: false, msg: resp.data.content };
      }
    } catch (e) {
      baseStore.error = {
        status: false,
        msg: `Ocorreu um erro ao enviar a mensagem (${e.message})`,
      };
    } finally {
    }
  }
};

const getMessages = async () => {
  baseStore.loading = true;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
    params: {
      idSolicitacao: itemSelecionado.value,
    },
  };

  try {
    const resp = await axios.get("chat/getMensagens", config);
    chatStore.setMessages(resp.data);
  } catch (e) {
    console.error(`Error: ${e.message}`);
  } finally {
    baseStore.loading = false;
  }
};

function formatToTimeChat(dateTime) {
  if (!dateTime) return "";
  const [date, time] = dateTime.split(" ");
  return time.slice(0, 5);
}

const openModalChat = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  getMessages();
  modalChat.value.open();
};

// const countCancelados = computed(() => {
//   if (dados.value.content) {
//     return dados.value.content.filter((item) => item.statusSolicitacao === 0)
//       .length;
//   }
// });

// const countFinalizados = computed(() => {
//   if (dados.value.content) {
//     return dados.value.content.filter(
//       (item) => item.statusSolicitacao === 7 || item.statusSolicitacao === 9
//     ).length;
//   }
// });

const focusTextarea = () => {
  nextTick(() => {
    const textarea = document.querySelector(".cancelarSolicitacao textarea");
    if (textarea) {
      textarea.focus();
    }
  });
};

const elapsedTime = ref([]);

const updateElapsedTimes = () => {
  const currentTime = new Date();

  if (dados.value.content) {
    elapsedTime.value = dados.value.content.map((item) => {
      if (
        item.regulacao &&
        item.regulacao.disparo &&
        item.regulacao.disparo.tempos_disparo
      ) {
        const targetTime = new Date(
          item.regulacao.disparo.tempos_disparo[0].dataHora
        );

        const diffInSeconds = Math.floor((currentTime - targetTime) / 1000);
        const hoursDiff = Math.floor(diffInSeconds / 3600);
        const minutesDiff = Math.floor((diffInSeconds % 3600) / 60);
        const secondsDiff = diffInSeconds % 60;

        return `${pad(hoursDiff)}:${pad(minutesDiff)}:${pad(secondsDiff)}`;
      } else {
        return "-";
      }
    });
  }
};

const pad = (num) => {
  return num < 10 ? `0${num}` : num;
};

const intervalId = setInterval(() => {
  updateElapsedTimes();
}, 1000);

onBeforeUnmount(() => {
  clearInterval(intervalId);
});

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
const openMyModal = (id, iconNumber) => {
  console.log(dados.value.content);
  console.log(id);
  if (dados.value && dados.value.content.length > 0) {
    itemSelecionado.value = null;
    const item = dados.value.content.find(item => item.id === id);
    if (item) {
      itemSelecionado.value = { ...item, iconeSelect: iconNumber };

      myRef.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados or dados.Lista is undefined");
  }
};


const getFormattedTime = (item) => {
  
  if (item.statusSolicitacao > 2 && item.statusSolicitacao != 8) {
    const tempoEstimado = item?.regulacao?.disparo?.tempoEstimado ?? 0;
    return moment(item.dhSolicitacao)
      .add(tempoEstimado, "minute")
      .format("HH:mm");
  } else {
    return "-";
  }
};

// const filteredDados = computed(() => {
//   if (dados.value.content) {
//     let filteredData = dados.value.content;

//     if (filterStatus.value === 0) {
//       filteredData = filteredData.filter(
//         (item) => item.statusSolicitacao === 0
//       );
//     } else if (filterFinalizados.value) {
//       filteredData = filteredData.filter((item) =>
//         [7, 9, 10].includes(item.statusSolicitacao)
//       );
//     } else {
//       filteredData = filteredData.filter(
//         (item) => ![0, 7, 8, 9, 10].includes(item.statusSolicitacao)
//       );
//       return filteredData;
//     }

//     return filteredData;
//   }
// });

const getStatusLabel = (cod) => {
  switch (cod) {
    case 0:
      return "Cancelado";
    case 1:
      return "Aguardando Liberação";
    case 2:
      return "Aguardando disparo";
    case 3:
      return "Caminho da Solicitante";
    case 4:
      return "Parada na solicitante";
    case 5:
      return "Caminho da Executante";
    case 6:
      return "Parada na Executante";
    case 7:
      return "Finalizado";
    case 8:
      return "Em Regulação";
    case 9:
      return "Ambulância própria";
    default:
      return "";
  }
};

// const toggleFilterFinalizados = () => {
//   canceladoActive.value = false;
//   filterFinalizados.value = !filterFinalizados.value;
//   finalizadoActive.value = !finalizadoActive.value;
//   filterStatus.value = null;
// };

// const toggleFilterStatus = (status) => {
//   filterStatus.value = filterStatus.value === status ? null : status;

//   canceladoActive.value = false;
//   finalizadoActive.value = false;

//   if (filterStatus.value === 0) canceladoActive.value = true;
// };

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

const openModalInfo = (id) => {
  if (dados.value && dados.value.content) {
    itemSelecionado.value = null;
    const item = dados.value.content.find((item) => item.id === id);
    if (item) {
      itemSelecionado.value = item;
      info.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados or dados.Lista is undefined");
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
    idSolicitacao: itemSelecionado.value.id,
    justificativa: motivoCancelamento.value,
  };
  try {
    const resp = await axios.post("solicitacao/setCancelar", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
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

const closeModal = () => {
  info.value.hide();
};

const openModalCancelarTb = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  cancelarSol.value.open();
  focusTextarea();
};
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

.trNormal {
  --bs-table-bg: #f2f1f3 !important;
}

.repetido {
  color: red;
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
  /* background-color: #f2f1f3; */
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
</style>
