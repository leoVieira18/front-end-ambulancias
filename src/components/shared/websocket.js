import { ref } from 'vue'
import { useChatStore } from '@/stores/chat';
import { useRegulacaoStore } from '@/stores/regulacao';

const INITIAL_RECONNECT_DELAY_MS = 5000;
const MAX_RECONNECT_DELAY_MS = 60000;

export function useWebsocket() {

    const websocket = ref(null);
    let reconnectTimer = null;
    let reconnectAttempts = 0;
    let manualDisconnect = false;
    let lastArgs = [];

    const clearReconnectTimer = () => {
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }
    };

    const scheduleReconnect = () => {
        if (manualDisconnect || reconnectTimer) return;

        const delay = Math.min(
            INITIAL_RECONNECT_DELAY_MS * Math.pow(2, reconnectAttempts),
            MAX_RECONNECT_DELAY_MS
        );
        reconnectAttempts += 1;

        console.log(`websocket desconectado :/ tentando reconectar em ${Math.round(delay / 1000)}s...`);
        reconnectTimer = setTimeout(() => {
            reconnectTimer = null;
            conectaWebsocket(...lastArgs);
        }, delay);
    };

    const startWebsocket = (path, cnes, token) => {
        manualDisconnect = false;
        lastArgs = [path, cnes, token];

        const state = websocket.value?.readyState;
        if (state === WebSocket.OPEN || state === WebSocket.CONNECTING) {
            return;
        }

        conectaWebsocket(path, cnes, token);
    };

    const conectaWebsocket = (path, cnes, token) => {
        clearReconnectTimer();

        let base = location.host;
        if (import.meta.env.MODE === 'development') {
            base = 'dev2.smsrio.org';
        }

        const wsUri = import.meta.env.VITE_WS_URL || `wss://${base}/wss/ambulancias/regulador`;
        websocket.value = new WebSocket(wsUri);

        websocket.value.onopen = () => {
            reconnectAttempts = 0;
            console.log('websocket ativo');
        };

        websocket.value.onerror = () => {
            console.warn(`Falha na conexão WebSocket (${wsUri})`);
        };

        websocket.value.onclose = () => {
            scheduleReconnect();
        };

        websocket.value.onmessage = (resp) => {
            try {
                const resposta = JSON.parse(resp.data);
                console.log("websocket: ", resposta);
                const chatStore = useChatStore();
                const regulacaoStore = useRegulacaoStore();

                if (resposta.op === "chat") {
                    chatStore.addMessage(resposta.dados);
                    chatStore.addToMsgList(resposta.dados);
                    chatStore.scrollToBottom();
                }

                if (resposta.op === "insert" && Array.isArray(regulacaoStore.selects?.Lista)) {
                    regulacaoStore.selects.Lista.unshift(resposta.dados);
                }
            } catch (e) {
                console.error("Erro ao processar mensagem WebSocket:", e);
            }
        };
    };

    const desconectaWebsocket = () => {
        manualDisconnect = true;
        clearReconnectTimer();

        if (
            websocket.value &&
            (websocket.value.readyState === WebSocket.OPEN ||
                websocket.value.readyState === WebSocket.CONNECTING)
        ) {
            websocket.value.close();
        }
    };

    return { websocket, startWebsocket, conectaWebsocket, desconectaWebsocket };
}