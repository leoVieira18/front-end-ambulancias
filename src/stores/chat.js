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
                    this.msgList = resp.data.content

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
