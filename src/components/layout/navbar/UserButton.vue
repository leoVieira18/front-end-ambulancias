<template>
  <div class="sms-user-wrapper" ref="userButtonRef">
    <button
      type="button"
      class="sms-user-avatar"
      :title="usuario || 'Menu do usuário'"
      @click.stop="toggleDropdown"
    >
      {{ iniciais }}
    </button>

    <Transition name="sms-pop">
      <div v-if="isOpen" class="sms-user-dropdown" @click.stop>
        <div class="sms-user-info">
          <p class="sms-user-name" :title="usuario">
            {{ usuario || "Usuário" }}
          </p>
          <p class="sms-user-unit" :title="unidade">
            {{ unidade || "Unidade não informada" }}
          </p>
        </div>

        <div class="sms-user-menu">
          <NavLinks @navigate="closeDropdown" />
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import NavLinks from "./NavLinks.vue";

const props = defineProps({
  usuario: {
    type: String,
    default: "",
  },
  unidade: {
    type: String,
    default: "",
  },
});

const isOpen = ref(false);
const userButtonRef = ref(null);

const iniciais = computed(() => {
  if (!props.usuario) return "U";

  const palavras = props.usuario
    .trim()
    .split(" ")
    .filter((p) => p.length > 0);

  if (palavras.length === 0) return "U";
  if (palavras.length === 1) return palavras[0].substring(0, 2).toUpperCase();

  return (palavras[0][0] + palavras[1][0]).toUpperCase();
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const closeDropdown = () => {
  isOpen.value = false;
};

const handleClickOutside = (event) => {
  if (userButtonRef.value && !userButtonRef.value.contains(event.target)) {
    closeDropdown();
  }
};

onMounted(() => document.addEventListener("click", handleClickOutside));
onUnmounted(() => document.removeEventListener("click", handleClickOutside));
</script>

<style scoped>
.sms-user-wrapper {
  position: relative;
}

.sms-user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 9999px;
  border: 0;
  background-color: #f1f5f9;
  color: #14344c;
  font-weight: 600;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 0.15s ease, box-shadow 0.15s ease;
}

.sms-user-avatar:hover {
  opacity: 0.9;
}

.sms-user-avatar:focus {
  outline: none;
  box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #004a80;
}

.sms-user-dropdown {
  position: absolute;
  right: 0;
  margin-top: 8px;
  width: 265px;
  max-width: calc(100vw - 24px);
  max-height: 80vh;
  overflow-y: auto;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
  border-radius: 8px;
  border: 1px solid rgba(2, 6, 24, 0.08);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);
  z-index: 1300;
}

.sms-user-info {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(2, 6, 24, 0.1);
}

.sms-user-name {
  margin: 0;
  font-weight: 600;
  font-size: 0.92rem;
  color: #111827;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.25;
}

.sms-user-unit {
  margin: 4px 0 0;
  font-size: 0.82rem;
  color: #6b7280;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.25;
}

.sms-user-menu {
  padding: 4px 0;
}

.sms-pop-enter-active {
  transition: opacity 0.12s ease-out, transform 0.12s ease-out;
}
.sms-pop-leave-active {
  transition: opacity 0.08s ease-in, transform 0.08s ease-in;
}
.sms-pop-enter-from,
.sms-pop-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

:global(.dark) .sms-user-avatar {
  background-color: #1e293b;
  color: #52dbff;
}

:global(.dark) .sms-user-dropdown {
  background: rgba(24, 26, 27, 0.94);
  border-color: rgba(255, 255, 255, 0.1);
}

:global(.dark) .sms-user-info {
  border-bottom-color: rgba(255, 255, 255, 0.12);
}

:global(.dark) .sms-user-name {
  color: #ffffff;
}

:global(.dark) .sms-user-unit {
  color: #9ca3af;
}
</style>
