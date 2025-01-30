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
        <tr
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
              class="iconeInativo"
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
              @click="openModalChat(item.id)"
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
        </tr>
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
      <Disparar
        :item="dados.Lista.find((item) => item.id === itemSelecionadoId)"
        @close="closeModalDisparar"
      />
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
                >{{
                  isUserMessage(message) ? "Você" : message.nomeProfissional
                }}:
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
  </div>
</template>

<script setup>
import { onMounted, nextTick, onBeforeUnmount, ref, computed } from "vue";
import axios from "@/axios/axios-api";
import Disparar from "./modais/Disparar.vue";
import DadosClinicos from "../regularSolicitacao/modais/DadosClinicos.vue";
import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "@/stores/base";
import { useChatStore } from "@/stores/chat";
import moment from "moment";

const baseStore = useBaseStore();
const disparoStore = useDisparoStore();
const chatStore = useChatStore();

const emits = defineEmits(["mudaAba"]);

const filterStatus = ref(null);
const filterFinalizados = ref(false);
const emRegulacaoActive = ref(false);
const canceladoActive = ref(false);
const finalizadoActive = ref(false);
const itemSelecionadoId = ref(null);
const itemSelecionado = ref(null);
const disparar = ref(null);
const modalDadosClinicos = ref(null);
const cancelarSol = ref(null);
const motivoCancelamento = ref(null);
const newMessage = ref(null);
const modalChat = ref(null);
const chatContainer = ref(null);

const dados = computed(() => disparoStore.selects);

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

const currentUser = baseStore.usuario.cpf;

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
      cpfProfissional: baseStore.usuario.cpf,
      dhEnvio: new Date()
        .toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" })
        .replace("T", " "),
    };

    try {
      const resp = await axios.post("chat/enviar", messageData, config);

      if (resp.data.success) {
        console.log(messageData);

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

function formatToTimeChat(dateTime) {
  if (!dateTime) return "";
  const [date, time] = dateTime.split(" ");
  return time.slice(0, 5);
}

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

const openModalActions = (id, iconNumber) => {
  if (dados.value && dados.value.Lista) {
    itemSelecionado.value = null;
    const item = dados.value.Lista.find((item) => item.id === id);
    if (item) {
      itemSelecionado.value = { ...item, iconeSelect: iconNumber };

      modalDadosClinicos.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados or dados.Lista is undefined");
  }
};

const openModalChat = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  getMessages();
  modalChat.value.open();
};

const openModalCancelarTb = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  cancelarSol.value.open();
  focusTextarea();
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

const closeModalCancelarSol = () => {
  disparoStore.getLista("Lista");
  cancelarSol.value.hide();
};

const focusTextarea = () => {
  nextTick(() => {
    const textarea = document.querySelector(".cancelarSolicitacao textarea");
    if (textarea) {
      textarea.focus();
    }
  });
};

const refresh = () => {
  disparoStore.getLista("Lista");
  disparoStore.equipe = [];
};

const closeModalDisparar = () => {
  disparar.value.hide();
};

onMounted(() => {
  disparoStore.getLista("Lista");
  updateElapsedTimes();
});

const elapsedTime = ref([]);

const updateElapsedTimes = () => {
  const currentTime = new Date();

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

const filteredDados = computed(() => {
  let filteredData = dados.value.Lista;

  if (filterStatus.value == "8") {
    filteredData = filteredData.filter((item) => item.status_sol.cod == "8");
  } else if (filterStatus.value === 0) {
    filteredData = filteredData.filter((item) => item.status_sol.cod == "0");
  } else if (filterFinalizados.value) {
    filteredData = filteredData.filter((item) =>
      [7, 9, 10].includes(item.status_sol.cod)
    );
  } else {
    filteredData = filteredData.filter(
      (item) => ![0, 7, 8, 9, 10].includes(item.status_sol.cod)
    );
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

const openModalDisparar = (id) => {
  itemSelecionadoId.value = id;
  console.log("itemSelecionadoId:", itemSelecionadoId.value);

  disparar.value.open();
};
</script>

<style>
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

.table-autorizar {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-autorizar th,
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

.table-autorizar thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  /* cursor: default; */
}

.table-autorizar tbody td {
  border: 0 !important;
  /* background-color: #f2f1f3; */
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
  cursor: pointer;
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
