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

    <solicitacaoTable :listSolicitacao="filteredDados" 
    @openModalRegular="openModalRegular"
    @openModalChat="openModalChat"
    @openMyModal="openMyModal"
    @openModalCancelarTb="openModalCancelarTb"/>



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
  
</template>

<script setup>
import {
  onMounted,
  onUpdated,
  onBeforeUnmount,
  ref,
  computed,
  nextTick,
} from "vue";
import axios from "@/axios/axios-api";
import DadosClinicos from "./modais/DadosClinicos.vue";
import Regular from "./modais/Regular.vue";


import { useRegulacaoStore } from "@/stores/regulacao";
import { useBaseStore } from "@/stores/base";
import { useChatStore } from "@/stores/chat";
import moment from "moment";

import FilterButtons from "@/components/shared/FilterButtons.vue";
import solicitacaoTable from "@/components/shared/SolicitacaoTable.vue";
import { useFilters } from "@/utils/userFilter";

const regulacaoStore = useRegulacaoStore();

const chatStore = useChatStore();

const myRef = ref(null);
const newMessage = ref(null);
const modalChat = ref(null);
const chatContainer = ref(null);
const regular = ref(null);
const cancelarSol = ref(null);
const motivoCancelamento = ref(null);
const { emit } = defineEmits(["mudaAba"]);

const itemSelecionado = ref(null);
const baseStore = useBaseStore();

const dados = computed(() => regulacaoStore.selects);

const currentUser = baseStore.usuario.cpfProfissional;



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
} = useFilters(dados,{page:'regular'});



function formatToTimeChat(dateTime) {
  if (!dateTime) return "";
  const [date, time] = dateTime.split(" ");
  return time.slice(0, 5);
}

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
  console.log(itemSelecionado.value);
  baseStore.loading = true;
  baseStore.error = null;
    if (!motivoCancelamento.value) {
    baseStore.loading = false;
    baseStore.error = { status: false, msg: "Motivo Cancelamento não pode ser vazio" };
    return;
  }
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };
  const dados = {
    idSolicitacao: itemSelecionado.value,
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
  chatStore.setChatContainer(chatContainer);
  chatStore.getTotalNaoLida();
  moment().locale("pt-br");
});

const filterStatus = ref(null);
const filterFinalizados = ref(false);


const scrollToBottom = () => {
  requestAnimationFrame(() => {
    const lastMessage = chatContainer.value?.lastElementChild;
    if (lastMessage) {
      lastMessage.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  });
};

// FUNÇÕES CHAT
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
    } 
}};


const getMessages = async () => {
  baseStore.loading = true;

  const config = {
          headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
    params: {
      idSolicitacao: itemSelecionado.value,
    },
  };

  try {

    const msgLida = await axios.post("chat/setLida",{idSolicitacao: itemSelecionado.value},{headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
      }});
    const resp = await axios.get("chat/getMensagens", config);
    chatStore.setMessages(resp.data);
    console.log(msgLida);
  } catch (e) {
    console.error(`Error: ${e.message}`);
  } finally {
    baseStore.loading = false;
  }
};


const isUserMessage = (message) => {

  return message.cpfProfissional === currentUser;
};

const openModalChat = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  getMessages();
  modalChat.value.open();
};

const messages = ref([]);

</script>

<style>

</style>
