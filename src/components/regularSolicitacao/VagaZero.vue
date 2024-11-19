<template>
  <div class="row my-4 p-2">
    <div class="col-md-10">
      <button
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
      </button>
    </div>

    <div class="col-md-2">
      <div class="input-group mb-3">
        <input
          type="text"
          v-model="searchQuery"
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
  </div>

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
          <th scope="col" class="text-center">Chat</th>
          <!-- <th scope="col" class="text-center">Hora Prevista Chegar</th> -->
          <th scope="col" class="text-center">HEC</th>
          <th scope="col" class="text-center">Tempo decorrido</th>
          <th style="width: 14%" scope="col" class="text-center">
            Informações
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(item, index) in filteredDados"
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
            {{ getStatusLabel(item.status_sol.cod) }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              @click="openModalChat()"
              src="/img/SistemaAmbulancias-Icones_icone04.svg"
            />
          </td>
          <td class="text-center">
            <span v-if="item.status_sol.cod > 2">{{
              getFormattedTime(item)
            }}</span>
            <span v-else>-</span>
          </td>
          <td v-if="item.status_sol.cod == 0" class="text-center">
            {{
              calculateFinalElapsedTime(
                item.dhSolicitacao,
                item.dadosCancelamento.timestamp
              )
            }}
          </td>
          <td v-else-if="item.status_sol.cod == 7" class="text-center">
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
              @click="openMyModal(item.id, '1')"
              src="/img/icone_dados_clinicos_user.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              @click="openMyModal(item.id, '3')"
              src="/img/icone_timeline.svg"
              alt="Timeline"
            />

            <img
              v-if="item.regulacao?.disparo"
              class="iconeLiberar"
              @click="openMyModal(item.id, '2')"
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
        </tr>
      </tbody>
    </table>

    <vue-modality
      class="regular"
      ref="regular"
      title=""
      centered
      width="55%"
      hide-footer
      @hide="delBloqueio()"
    >
      <Regular :item="itemSelecionado" @close="closeModalRegular" />
    </vue-modality>

    <vue-modality
      class="dadosClinicos"
      ref="myRef"
      centered
      width="890px"
      title=""
      hide-cancel
      ok-title="Fechar"
      @ok="myRef.hide()"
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
    <vue-modality ref="modalChat" title="Chat" hide-footer>
      <!-- Chat Interface -->
      <div class="chat-container">
        <div
          v-for="message in messages"
          :key="message.id"
          :class="{
            'message-right': isUserMessage(message),
            'message-left': !isUserMessage(message),
          }"
          class="chat-message"
        >
          <p>
            <strong>{{ message.user }}:</strong> {{ message.text }}
          </p>
          <span class="timestamp">{{ message.timestamp }}</span>
        </div>
      </div>

      <!-- Message Input -->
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
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed, nextTick } from "vue";
import axios from "@/axios/axios-api";
import DadosClinicos from "./modais/DadosClinicos.vue";
import Regular from "./modais/Regular.vue";

import { useRegulacaoStore } from "@/stores/regulacao";
import { useBaseStore } from "@/stores/base";
import moment from "moment";
const regulacaoStore = useRegulacaoStore();

const myRef = ref(null);
const idChat = ref(123);
const newMessage = ref(null);
const modalChat = ref(null);
const regular = ref(null);
const cancelarSol = ref(null);
const motivoCancelamento = ref(null);

const itemSelecionado = ref(null);
const baseStore = useBaseStore();
const dados = computed(() => regulacaoStore.selects);

const currentUser = "Você"; // Example for current user (could be dynamic)

let socket;

onMounted(() => {
  // Initialize WebSocket connection
  socket = new WebSocket(`ws://localhost:8080/chat/${idChat.value}`);

  // Listen for incoming messages
  socket.addEventListener("message", (event) => {
    const receivedMessage = JSON.parse(event.data);
    messages.value.push(receivedMessage);
  });
});

// onUnmounted(() => {
//   // Close WebSocket connection when component is destroyed
//   if (socket) {
//     socket.close();
//   }
// });

// Function to check if the message is from the current user
const isUserMessage = (message) => {
  return message.user === currentUser;
};

const sendMessage = () => {
  if (newMessage.value.trim()) {
    const messageData = {
      idChat: idChat.value,
      user: currentUser,
      text: newMessage.value,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Send the message to the server via WebSocket
    socket.send(JSON.stringify(messageData));

    // Optionally, add the message locally to the chat
    messages.value.push(messageData);

    newMessage.value = ""; // Clear input field
  }
};

const openModalCancelarTb = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  cancelarSol.value.open();
  focusTextarea();
};

const focusTextarea = () => {
  nextTick(() => {
    const textarea = document.querySelector(".cancelarSolicitacao textarea");
    if (textarea) {
      textarea.focus();
    }
  });
};

const setCancelarTb = async () => {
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
      closeModalCancelarSol();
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
const openModalRegular = async (id) => {
  let retBloquear = await regulacaoStore.bloquearSolicitacao(id);

  if (!retBloquear) return;

  if (dados.value && dados.value.Lista) {
    itemSelecionado.value = null;
    const item = dados.value.Lista.find((item) => item.id === id);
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

const delBloqueio = () => {
  regulacaoStore.getLista("Lista");
  regulacaoStore.desbloquearSolicitacao(itemSelecionado.value.id);
};

const closeModalRegular = () => {
  regular.value.hide();
};

const closeModalCancelarSol = () => {
  regulacaoStore.getLista("Lista");
  cancelarSol.value.hide();
};

const openMyModal = (id, iconNumber) => {
  if (dados.value && dados.value.Lista) {
    itemSelecionado.value = null;
    const item = dados.value.Lista.find((item) => item.id === id);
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

onMounted(() => {
  regulacaoStore.getLista("Lista");
  moment().locale("pt-br");
});

const filterStatus = ref(null);
const filterFinalizados = ref(false);
const emRegulacaoActive = ref(false);
const canceladoActive = ref(false);
const finalizadoActive = ref(false);
const searchQuery = ref("");

const elapsedTime = ref([]);

const updateElapsedTimes = () => {
  const currentTime = new Date();
  moment.locale("pt-br");
  elapsedTime.value = dados.value.Lista.map((item) => {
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

const { emit } = defineEmits(["mudaAba"]);

const countCancelados = computed(
  () => dados.value.Lista.filter((item) => item.status_sol.cod == "0").length
);
const countEmRegulacao = computed(
  () => dados.value.Lista.filter((item) => item.status_sol.cod == "8").length
);
const countFinalizados = computed(
  () =>
    dados.value.Lista.filter(
      (item) => item.status_sol.cod == "7" || item.status_sol.cod == "9"
    ).length
);

const filteredDados = computed(() => {
  let filteredData = dados.value.Lista;

  if (filterStatus.value == "8") {
    filteredData = filteredData.filter((item) => item.status_sol.cod == "8");
  } else if (filterStatus.value === 0) {
    filteredData = filteredData.filter((item) => item.status_sol.cod == "0");
  } else if (filterFinalizados.value === true) {
    filteredData = filteredData.filter((item) =>
      [7, 9, 10].includes(item.status_sol.cod)
    );
  } else {
    filteredData = filteredData.filter(
      (item) => ![0, 7, 8, 9, 10].includes(item.status_sol.cod)
    );
  }

  if (searchQuery.value) {
    const searchValue = searchQuery.value.toUpperCase();
    return filteredData.filter((item) => {
      const pacienteNome = item.paciente?.nome?.toUpperCase() || "";
      return pacienteNome.includes(searchValue);
    });
  }

  return filteredData;
});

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

const toggleFilterFinalizados = () => {
  emRegulacaoActive.value = false;
  canceladoActive.value = false;
  filterFinalizados.value = !filterFinalizados.value;
  finalizadoActive.value = !finalizadoActive.value;
  filterStatus.value = null;
};

const toggleFilterStatus = (status) => {
  filterStatus.value = filterStatus.value === status ? null : status;

  filterFinalizados.value = false;
  emRegulacaoActive.value = false;
  canceladoActive.value = false;
  finalizadoActive.value = false;

  if (filterStatus.value === 8) {
    emRegulacaoActive.value = true;
  } else if (filterStatus.value === 0) {
    canceladoActive.value = true;
  }
};

const openModalChat = () => {
  modalChat.value.open();
};

const messages = ref([
  {
    id: 1,
    user: "Dr. Silva",
    text: "Olá, equipe. Precisamos discutir a transferência do paciente João, que está em estado crítico.",
    timestamp: "10:30 AM",
  },
  {
    id: 2,
    user: "Enfermeira Ana",
    text: "Sim, Dr. Silva. Recebi a notificação sobre a situação dele. Quais são os próximos passos?",
    timestamp: "10:32 AM",
  },
  {
    id: 3,
    user: "Dr. Silva",
    text: "A equipe de emergência recomenda a transferência imediata para a unidade de terapia intensiva.",
    timestamp: "10:33 AM",
  },
  {
    id: 4,
    user: "Técnico Pedro",
    text: "Estou pronto para ajudar. Temos ambulância disponível para a transferência?",
    timestamp: "10:35 AM",
  },
  {
    id: 5,
    user: "Enfermeira Ana",
    text: "Sim, já confirmei com a central. A ambulância pode chegar em 15 minutos.",
    timestamp: "10:36 AM",
  },
  {
    id: 6,
    user: "Dr. Silva",
    text: "Ótimo! Vamos preparar o paciente e reunir toda a documentação necessária para a transferência.",
    timestamp: "10:38 AM",
  },
  {
    id: 7,
    user: "Enfermeira Ana",
    text: "Entendido. Vou verificar se todos os exames e laudos estão prontos.",
    timestamp: "10:40 AM",
  },
  {
    id: 8,
    user: "Técnico Pedro",
    text: "Estou na sala de emergência, prontos para iniciar o transporte assim que tudo estiver em ordem.",
    timestamp: "10:42 AM",
  },
  {
    id: 9,
    user: "Dr. Silva",
    text: "Perfeito! Vamos garantir que o paciente seja transferido com segurança.",
    timestamp: "10:45 AM",
  },
]);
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
}

.chat-container {
  max-height: 400px;
  overflow-y: auto;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f5f5f5;
}

.chat-message {
  max-width: 70%;
  margin-bottom: 10px;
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
}
</style>