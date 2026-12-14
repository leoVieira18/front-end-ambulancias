import { defineStore } from 'pinia';
import axios from '@/axios/axios-api'
import {
    useBaseStore
} from '@/stores/base'


export const useChatStore = defineStore('chat', {
    state: () => ({
        messages: [],
        msgList:[],
        chatContainer: null,
        totalGeral: 0
    }),
    actions: {
        setTotalGeral(add) {
            this.totalGeral += add;
        }, 
        getTotalGeral() {
            return this.totalGeral
        },
        async getTotalNaoLida() {
            console.log('chamei')
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            try {
                const resp = await axios.get(`/chat/getNaoLida`, config)
                console.log('msg',resp)
                if (resp.data.success) {
                    this.msgList = Array.isArray(resp.data.content) ? resp.data.content : []

                    baseStore.loading = false
                }else{
                    baseStore.error = { status: false, msg: resp.data.content }
                    baseStore.loading = false
                }
                
            } catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
            }
            
        },

        getTotalNaoLidasPorSolicitacao(idSolicitacao, cnesUsuario) {
            const lista = Array.isArray(this.msgList) ? this.msgList : [];
            return lista.reduce((total, message) => {
                if (
                    String(message.idSolicitacao) === String(idSolicitacao) &&
                    String(message.cnes ?? "") !== String(cnesUsuario ?? "") &&
                    Number(message.lida) === 0
                ) {
                    return total + 1;
                }
                return total;
            }, 0);
        },

        getTotalMensagensPorSolicitacao(idSolicitacao) {
            const lista = Array.isArray(this.msgList) ? this.msgList : [];
            return lista.filter(
                (message) => String(message.idSolicitacao) === String(idSolicitacao)
            ).length;
        },

        getTotalNaoLidasLista(listaSolicitacoes, cnesUsuario) {
            if (!Array.isArray(listaSolicitacoes)) return 0;
            return listaSolicitacoes.reduce(
                (total, item) =>
                    total + this.getTotalNaoLidasPorSolicitacao(item.id, cnesUsuario),
                0
            );
        },

        addToMsgList(newMessage) {
            if (!newMessage || !newMessage.idSolicitacao) return;
            if (!Array.isArray(this.msgList)) {
                this.msgList = [];
            }
            if (newMessage.id != null) {
                const exists = this.msgList.some((m) => String(m.id) === String(newMessage.id));
                if (exists) return;
            }
            this.msgList.push({
                ...newMessage,
                lida: newMessage.lida ?? 0,
            });
        },

        marcarComoLidaLocal(idSolicitacao) {
            if (!idSolicitacao || !Array.isArray(this.msgList)) return;
            const baseStore = useBaseStore();
            const cnesUsuario = baseStore.usuario?.cnes;
            this.msgList.forEach((msg) => {
                if (
                    String(msg.idSolicitacao) === String(idSolicitacao) &&
                    String(msg.cnes ?? "") !== String(cnesUsuario ?? "")
                ) {
                    msg.lida = 1;
                }
            });
        },
        
        setMessages(newMessages) {
            this.messages = newMessages;
            
        },
        addMessage(newMessage) {
            this.messages.push(newMessage);
        },
        setChatContainer(containerRef) {
            this.chatContainer = containerRef;
        },
        scrollToBottom() {
            requestAnimationFrame(() => {
                const lastMessage = this.chatContainer?.lastElementChild;
                if (lastMessage) {
                    lastMessage.scrollIntoView({ behavior: "smooth", block: "end" });
                }
            });
        },
    },
});
