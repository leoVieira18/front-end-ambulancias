<template>
  <nav :class="horizontal ? 'sms-nav-horizontal' : 'sms-nav-vertical'">
    <a href="/painel" :class="linkClass" title="Painel SMSRio" @click="emit('navigate')">
      <i class="bi bi-house-door sms-nav-icon"></i>
      <span :class="{ 'sms-hide-lg': horizontal }">Painel SMSRio</span>
    </a>

    <router-link to="/" :class="linkClass" title="Início" @click="emit('navigate')">
      <i class="bi bi-grid sms-nav-icon"></i>
      <span :class="{ 'sms-hide-lg': horizontal }">Início</span>
    </router-link>

    <!-- Solicitar -->
    <div v-if="allowedRoutes.solicitar" class="sms-nav-dropdown">
      <button
        type="button"
        :class="[linkClass, 'sms-nav-dropdown-btn']"
        title="Solicitar"
        @click="toggleSubmenu('solicitar')"
      >
        <i class="bi bi-plus-circle sms-nav-icon"></i>
        <span :class="{ 'sms-hide-lg': horizontal }">Solicitar</span>
        <i class="bi bi-chevron-down sms-nav-caret"></i>
      </button>
      <div
        :class="[
          horizontal ? 'sms-dropdown-panel' : 'sms-vertical-submenu',
          { 'is-open': openSubmenu === 'solicitar' },
        ]"
      >
        <router-link
          to="/solicitarVagaZero"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Vaga Zero
        </router-link>
        <router-link
          v-if="Number(pamb) !== 1"
          to="/solicitarAgendamento"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Agendamento
        </router-link>
      </div>
    </div>

    <router-link
      v-if="allowedRoutes.regular"
      to="/regular"
      :class="linkClass"
      title="Regular"
      @click="handleNavigate"
    >
      <i class="bi bi-clipboard2-pulse sms-nav-icon"></i>
      <span :class="{ 'sms-hide-lg': horizontal }">Regular</span>
    </router-link>

    <router-link
      v-if="allowedRoutes.autorizar"
      to="/autorizar"
      :class="linkClass"
      title="Autorizar"
      @click="handleNavigate"
    >
      <i class="bi bi-truck sms-nav-icon"></i>
      <span :class="{ 'sms-hide-lg': horizontal }">Autorizar</span>
    </router-link>

    <router-link
      v-if="allowedRoutes.acompanhar"
      to="/acompanhar/acompanharSolicitacao"
      :class="linkClass"
      title="Acompanhar"
      @click="handleNavigate"
    >
      <i class="bi bi-geo-alt sms-nav-icon"></i>
      <span :class="{ 'sms-hide-lg': horizontal }">Acompanhar</span>
    </router-link>

    <!-- Cadastro -->
    <div v-if="allowedRoutes.cadastro" class="sms-nav-dropdown">
      <button
        type="button"
        :class="[linkClass, 'sms-nav-dropdown-btn']"
        title="Cadastro"
        @click="toggleSubmenu('cadastro')"
      >
        <i class="bi bi-folder-plus sms-nav-icon"></i>
        <span :class="{ 'sms-hide-lg': horizontal }">Cadastro</span>
        <i class="bi bi-chevron-down sms-nav-caret"></i>
      </button>
      <div
        :class="[
          horizontal ? 'sms-dropdown-panel' : 'sms-vertical-submenu',
          { 'is-open': openSubmenu === 'cadastro' },
        ]"
      >
        <router-link
          to="/cadastro/ambulancia"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Ambulância
        </router-link>
        <router-link
          to="/cadastro/equipe"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Equipe
        </router-link>
        <router-link
          v-if="allowedRoutes.desbloquear"
          to="/cadastro/desbloquear"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Desbloquear Solicitação
        </router-link>
      </div>
    </div>

    <!-- Relatórios -->
    <div class="sms-nav-dropdown">
      <button
        type="button"
        :class="[linkClass, 'sms-nav-dropdown-btn']"
        title="Relatórios"
        @click="toggleSubmenu('relatorios')"
      >
        <i class="bi bi-bar-chart-line sms-nav-icon"></i>
        <span :class="{ 'sms-hide-lg': horizontal }">Relatórios</span>
        <i class="bi bi-chevron-down sms-nav-caret"></i>
      </button>
      <div
        :class="[
          horizontal ? 'sms-dropdown-panel' : 'sms-vertical-submenu',
          { 'is-open': openSubmenu === 'relatorios' },
        ]"
      >
        <router-link to="/naoautorizado" class="sms-dropdown-link" @click="handleNavigate">
          Indicadores CTA
        </router-link>
        <router-link to="/naoautorizado" class="sms-dropdown-link" @click="handleNavigate">
          Vaga Zero - Técnico
        </router-link>
        <router-link to="/naoautorizado" class="sms-dropdown-link" @click="handleNavigate">
          Vaga Zero - Administrativo
        </router-link>
        <router-link to="/naoautorizado" class="sms-dropdown-link" @click="handleNavigate">
          Vaga Zero - Recusas
        </router-link>
        <router-link to="/naoautorizado" class="sms-dropdown-link" @click="handleNavigate">
          Vaga Zero - Dashboards
        </router-link>
        <router-link to="/naoautorizado" class="sms-dropdown-link" @click="handleNavigate">
          Pesquisa de Satisfação
        </router-link>
      </div>
    </div>

    <!-- Histórico -->
    <div class="sms-nav-dropdown">
      <button
        type="button"
        :class="[linkClass, 'sms-nav-dropdown-btn']"
        title="Histórico"
        @click="toggleSubmenu('historico')"
      >
        <i class="bi bi-clock-history sms-nav-icon"></i>
        <span :class="{ 'sms-hide-lg': horizontal }">Histórico</span>
        <i class="bi bi-chevron-down sms-nav-caret"></i>
      </button>
      <div
        :class="[
          horizontal ? 'sms-dropdown-panel' : 'sms-vertical-submenu',
          { 'is-open': openSubmenu === 'historico' },
        ]"
      >
        <router-link
          to="/historico/vagazero"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Histórico - Vaga-Zero
        </router-link>
        <router-link
          to="/historico/agendamento"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Histórico Agendamento
        </router-link>
        <router-link
          to="/naoautorizado"
          class="sms-dropdown-link"
          @click="handleNavigate"
        >
          Histórico Simplificado
        </router-link>
      </div>
    </div>

    <router-link to="/naoautorizado" :class="linkClass" title="Suporte" @click="handleNavigate">
      <i class="bi bi-question-circle sms-nav-icon"></i>
      <span :class="{ 'sms-hide-lg': horizontal }">Suporte</span>
    </router-link>

    <a v-if="!horizontal" href="/usuariopainel" :class="linkClass" @click="emit('navigate')">
      <i class="bi bi-person-badge sms-nav-icon"></i>
      <span>Painel do Usuário</span>
    </a>

    <a
      v-if="!horizontal"
      href="/publico/controller/encerrarSessao.php"
      class="sms-logout-link"
    >
      <i class="bi bi-box-arrow-right sms-nav-icon"></i>
      <span>Sair</span>
    </a>
  </nav>
</template>

<script setup>
import { computed, ref } from "vue";
import { useBaseStore } from "@/stores/base";

const props = defineProps({
  horizontal: { type: Boolean, default: false },
});

const emit = defineEmits(["navigate"]);

const baseStore = useBaseStore();
const pamb = computed(() => Number(baseStore.usuario?.pamb));
const openSubmenu = ref(null);

const allowedRoutes = computed(() => ({
  solicitar: [1, 4, 7, 9].includes(pamb.value),
  regular: [3, 7, 9].includes(pamb.value),
  autorizar: [4, 9].includes(pamb.value),
  acompanhar: [1, 2, 5, 6, 8, 9].includes(pamb.value),
  cadastro: [4, 9].includes(pamb.value),
  desbloquear: pamb.value === 9,
}));

const linkClass = computed(() =>
  props.horizontal ? "sms-nav-link-horizontal" : "sms-nav-link-vertical"
);

const toggleSubmenu = (key) => {
  openSubmenu.value = openSubmenu.value === key ? null : key;
};

const handleNavigate = () => {
  openSubmenu.value = null;
  emit("navigate");
};
</script>

<style scoped>
.sms-nav-horizontal {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 4px;
}

.sms-nav-vertical {
  display: flex;
  flex-direction: column;
  padding: 4px 0 0;
}

.sms-nav-icon {
  font-size: 0.95rem;
  flex-shrink: 0;
}

.sms-nav-caret {
  font-size: 0.7rem;
  margin-left: 2px;
  opacity: 0.85;
}

.sms-nav-link-horizontal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.92);
  background: transparent;
  border: 0;
  border-radius: 6px;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}

.sms-nav-link-horizontal:hover,
.sms-nav-link-horizontal.router-link-exact-active {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.14);
}

.sms-nav-link-vertical {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 16px;
  font-size: 0.875rem;
  color: var(--foreground, #020618);
  background: transparent;
  border: 0;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.sms-nav-link-vertical:hover,
.sms-nav-link-vertical.router-link-exact-active {
  background-color: rgba(0, 74, 128, 0.1);
}

.sms-nav-dropdown {
  position: relative;
}

.sms-nav-dropdown-btn {
  justify-content: flex-start;
}

.sms-dropdown-panel {
  display: none;
  position: absolute;
  top: 100%;
  right: 0;
  min-width: 215px;
  padding: 6px 0;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.16);
  z-index: 1200;
}

.sms-nav-dropdown:hover > .sms-dropdown-panel,
.sms-dropdown-panel.is-open {
  display: block;
}

.sms-vertical-submenu {
  display: none;
  flex-direction: column;
  background-color: rgba(0, 74, 128, 0.05);
  padding: 2px 0;
}

.sms-vertical-submenu.is-open {
  display: flex;
}

.sms-dropdown-link {
  display: block;
  padding: 8px 16px;
  font-size: 0.85rem;
  color: #14344c;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.sms-vertical-submenu .sms-dropdown-link {
  padding-left: 36px;
}

.sms-dropdown-link:hover {
  background-color: rgba(0, 74, 128, 0.1);
  color: #004a80;
}

.sms-logout-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  margin-top: 6px;
  font-size: 0.875rem;
  color: #374151;
  border-top: 1px solid rgba(2, 6, 24, 0.12);
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.sms-logout-link:hover {
  background-color: rgba(220, 38, 38, 0.1);
  color: #b91c1c;
}

@media (max-width: 1100px) {
  .sms-hide-lg {
    display: none;
  }

  .sms-nav-link-horizontal {
    padding: 6px 8px;
  }
}

:global(.dark) .sms-dropdown-panel {
  background: rgba(24, 26, 27, 0.96);
  border-color: rgba(255, 255, 255, 0.1);
}

:global(.dark) .sms-dropdown-link {
  color: #e2e8f0;
}

:global(.dark) .sms-dropdown-link:hover {
  background-color: rgba(82, 219, 255, 0.12);
  color: #52dbff;
}

:global(.dark) .sms-nav-link-vertical {
  color: #f8fafc;
}

:global(.dark) .sms-nav-link-vertical:hover,
:global(.dark) .sms-nav-link-vertical.router-link-exact-active {
  background-color: rgba(82, 219, 255, 0.12);
}

:global(.dark) .sms-logout-link {
  color: #e5e7eb;
  border-top-color: rgba(255, 255, 255, 0.15);
}

:global(.dark) .sms-logout-link:hover {
  background-color: rgba(239, 68, 68, 0.2);
  color: #fca5a5;
}
</style>
