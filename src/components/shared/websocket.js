import { ref } from 'vue'
import { useChatStore } from '@/stores/chat';

export function useWebsocket() {

    const websocket = ref(null)

    const startWebsocket = (path, cnes, token) => {
        if (!websocket.value || websocket.value?.readyState === 3) conectaWebsocket(path, cnes, token)
    }

    const conectaWebsocket = (path, cnes, token) => {
        let base = location.host

        if (import.meta.env.MODE == 'development') {
            base = 'dev2.smsrio.org'
        }

        let wsUri = 'ws://dev2.smsrio.org:9040/ambulancias/regulador'
        websocket.value = new WebSocket(wsUri);

        let self = this;
        websocket.value.onopen = function () {
            console.log('websocket ativo');
        };

        websocket.value.onclose = function () {
            console.log('websocket desconectado :/');
        };

        websocket.value.onmessage = (resp) => {
            let resposta = JSON.parse(resp.data)

            const chatStore = useChatStore();

            if (resposta.op == "chat") {
                chatStore.addMessage(resposta);
                chatStore.scrollToBottom();
            }

            // if (resposta.op == "AIHsInternacao") leitosStore.updateAihs(dados)

            // if (resposta.op == "ultimaValidacao") leitosStore.updateUltimaValidacao(dados)
            // if (resposta.op == "ultimaInternacao") leitosStore.updateUltimaInternacao(dados)
        };
    }

    const desconectaWebsocket = () => {
        if (websocket.value && websocket.value?.readyState === 1) websocket.value.close()
    }

    return { websocket, startWebsocket, conectaWebsocket, desconectaWebsocket }
}