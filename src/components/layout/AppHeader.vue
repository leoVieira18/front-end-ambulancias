<template>
  <header class="sms-header">
    <div class="sms-header-inner">
      <div class="sms-brand">
        <router-link to="/" class="sms-brand-link">
          <h1 class="sms-brand-title">Plataforma SMSRio</h1>
          <h4 class="sms-brand-subtitle">{{ sistema }}</h4>
        </router-link>
      </div>

      <div class="sms-header-right">
        <div class="sms-logo-nav">
          <img
            src="https://web2.smsrio.org/publico/img/Logo_PCRJ-Saude_Horizontal%2BSUS_UmaCor-Branco.png"
            alt="Logotipo Prefeitura"
            class="sms-pref-logo"
          />
          <NavLinks :horizontal="true" />
        </div>

        <div class="sms-header-controls">
          <button
            type="button"
            class="sms-theme-switch"
            :class="{ 'is-dark': isDark }"
            :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
            :title="isDark ? 'Modo claro' : 'Modo escuro'"
            @click="toggleDarkMode"
          >
            <span class="sms-theme-thumb">
              <i :class="isDark ? 'bi bi-moon-fill' : 'bi bi-sun-fill'"></i>
            </span>
          </button>

          <UserButton :usuario="usuario" :unidade="unidade" />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted, ref } from "vue";
import NavLinks from "./navbar/NavLinks.vue";
import UserButton from "./navbar/UserButton.vue";

defineProps({
  sistema: {
    type: String,
    default: "",
  },
  usuario: {
    type: String,
    default: "",
  },
  unidade: {
    type: String,
    default: "",
  },
});

const isDark = ref(false);

const aplicarTema = (dark) => {
  isDark.value = dark;
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("smsrio-theme", dark ? "dark" : "light");
  } catch (_) {
    // ignore storage errors
  }
};

const toggleDarkMode = () => {
  aplicarTema(!isDark.value);
};

onMounted(() => {
  try {
    const saved = localStorage.getItem("smsrio-theme");
    if (saved === "dark") {
      aplicarTema(true);
    }
  } catch (_) {
    // ignore storage errors
  }
});
</script>

<style scoped>
.sms-header {
  display: flex;
  flex-direction: column;
  background: linear-gradient(to right, #01bdef 35%, #004a80);
  color: #ffffff;
  width: 100%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  position: relative;
  z-index: 1000;
}

.sms-header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 6px 12px 6px 16px;
  gap: 12px;
}

.sms-brand {
  display: flex;
  align-items: center;
  padding-left: 8px;
  min-width: 0;
}

.sms-brand-link {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  min-width: 0;
}

.sms-brand-title {
  margin: 0;
  font-weight: 700;
  font-size: 24px;
  color: #14344c;
  letter-spacing: 0.025em;
  line-height: 1;
}

.sms-brand-subtitle {
  margin: -2px 0 0;
  color: #ffffff;
  font-weight: 400;
  font-size: 1.05rem;
  line-height: 1.5rem;
}

.sms-header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-right: 12px;
}

.sms-logo-nav {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.sms-pref-logo {
  height: 52px;
  margin: 0 14px;
  object-fit: contain;
}

.sms-header-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
}

.sms-theme-switch {
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background-color: rgba(255, 255, 255, 0.25);
  padding: 2px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background-color 0.2s ease;
}

.sms-theme-switch.is-dark {
  background-color: #14344c;
}

.sms-theme-thumb {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #004a80;
  font-size: 0.68rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.sms-theme-switch.is-dark .sms-theme-thumb {
  transform: translateX(20px);
  background-color: #0f172a;
  color: #52dbff;
}

@media (min-width: 640px) {
  .sms-brand-title {
    font-size: 29px;
  }

  .sms-brand-subtitle {
    font-size: 1.35rem;
  }
}

@media (max-width: 1100px) {
  .sms-header-inner {
    padding: 6px 10px 6px 12px;
    gap: 8px;
  }

  .sms-brand {
    padding-left: 0;
  }

  .sms-brand-title {
    font-size: 22px;
  }

  .sms-brand-subtitle {
    font-size: 0.95rem;
    line-height: 1.25rem;
  }

  .sms-pref-logo {
    height: 38px;
    margin: 0 6px;
  }

  .sms-header-right {
    gap: 8px;
    padding-right: 4px;
  }
}

@media (max-width: 767.98px) {
  .sms-logo-nav {
    display: none;
  }

  .sms-header-inner {
    padding: 8px 10px;
  }

  .sms-brand-title {
    font-size: 19px;
  }

  .sms-brand-subtitle {
    font-size: 0.82rem;
    line-height: 1.15rem;
  }

  .sms-header-right {
    padding-right: 0;
    flex-shrink: 0;
  }

  .sms-header-controls {
    flex-direction: row;
    gap: 10px;
    padding: 0;
  }
}
</style>
