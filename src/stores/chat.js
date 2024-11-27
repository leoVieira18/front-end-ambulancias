import { defineStore } from 'pinia';

export const useChatStore = defineStore('chat', {
    state: () => ({
        messages: [],
        chatContainer: null, // Store for the chat container reference
    }),
    actions: {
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
