<template>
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
            <strong>{{ isUserMessage(message) ? "Você" : message.nomeProfissional }}: </strong>
            {{ message.texto }}
          </p>
          <span class="timestamp">{{ formatToTimeChat(message.dhEnvio) }}</span>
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
import { ref, computed, onMounted } from "vue";
import axios from "@/axios/axios-api";
import { useBaseStore } from "@/stores/base";
import { useChatStore } from "@/stores/chat";
import { formatToTimeChat } from "@/utils/formatters";

const props = defineProps({
  markAsRead: {
    type: Boolean,
    default: true,
  },
});

const baseStore = useBaseStore();
const chatStore = useChatStore();

const modalChat = ref(null);
const chatContainer = ref(null);
const newMessage = ref("");
const activeSolicitacaoId = ref(null);

const currentUserCpf = computed(
  () => baseStore.usuario?.cpfProfissional || baseStore.usuario?.cpf
);

onMounted(() => {
  chatStore.setChatContainer(chatContainer);
});

const isUserMessage = (message) => {
  return message.cpfProfissional === currentUserCpf.value;
};

const getMessages = async () => {
  if (!activeSolicitacaoId.value) return;
  baseStore.loading = true;

  try {
    if (props.markAsRead) {
      await axios.post("chat/setLida", {
        idSolicitacao: activeSolicitacaoId.value,
      });
      chatStore.marcarComoLidaLocal(activeSolicitacaoId.value);
    }
    const resp = await axios.get("chat/getMensagens", {
      params: { idSolicitacao: activeSolicitacaoId.value },
    });
    chatStore.setMessages(resp.data);
  } catch (e) {
    console.error(`Error: ${e.message}`);
  } finally {
    baseStore.loading = false;
  }
};

const sendMessage = async () => {
  if (!newMessage.value?.trim() || !activeSolicitacaoId.value) return;

  const messageData = {
    texto: newMessage.value,
    idSolicitacao: activeSolicitacaoId.value,
    nomeProfissional: "Você",
    cpfProfissional: currentUserCpf.value,
    dhEnvio: new Date()
      .toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" })
      .replace("T", " "),
  };

  try {
    const resp = await axios.post("chat/enviar", messageData);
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
  }
};

const open = (itemOrId) => {
  const id = typeof itemOrId === "object" && itemOrId !== null ? itemOrId.id : itemOrId;
  activeSolicitacaoId.value = id;
  getMessages();
  modalChat.value?.open();
};

const hide = () => {
  modalChat.value?.hide();
};

defineExpose({
  open,
  hide,
});
</script>

<style>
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

.unidade {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
}
</style>
