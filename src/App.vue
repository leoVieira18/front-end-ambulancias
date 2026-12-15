<template>
  <div id="app-container">
    <Loading v-if="dados.isLoading" />
    <AppHeader sistema="Sistema de Ambulâncias - Vaga-Zero" :usuario="dados.usuario.nome"
      :unidade="dados.usuario.unidade" />

    <main id="main-container">
      <router-view v-slot="{ Component, route }">
        <Transition name="page-slide" mode="out-in">
          <div :key="route.path" class="page-wrapper">
            <component :is="Component" />
          </div>
        </Transition>
      </router-view>
    </main>

    <vue-modality ref="modalSucesso" hide-header success ok-title="Fechar" @ok="fechaModalSucesso()" hide-cancel
      centered no-close-on-backdrop width="320px">
      <span v-if="dados.statusAjax">{{ dados.statusAjax.msg }}</span>
    </vue-modality>

    <vue-modality ref="modalErro" hide-header error ok-title="Fechar" @ok="$refs.modalErro.hide()" hide-cancel centered
      no-close-on-backdrop>
      <span v-if="dados.statusAjax">{{ dados.statusAjax.msg }}</span>
    </vue-modality>

    <AppFooter />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, reactive, ref, watch, computed } from "vue";
import { useRouter } from "vue-router";
import { useWebsocket } from '@/components/shared/websocket'
import Loading from "@/components/layout/Loading.vue";
import AppHeader from "@/components/layout/AppHeader.vue";
import AppFooter from "@/components/layout/AppFooter.vue";

import { useBaseStore } from "@/stores/base";
const baseStore = useBaseStore();

const router = useRouter();

const { startWebsocket, desconectaWebsocket } = useWebsocket()

const fechaModalSucesso = () => {
  modalSucesso.value.hide();
  if (dados.statusAjax.rota) {
    router.push(dados.statusAjax.rota);
  }
};

let opcoesCarregadas = false;

const carregarOpcoes = () => {
  if (opcoesCarregadas) return;
  opcoesCarregadas = true;

  baseStore.getOpcao("TipoAmbulancia");
  baseStore.getOpcao("Cargo");
  baseStore.getOpcao("Glasgow");
  baseStore.getOpcao("TipoUrgencia");
  baseStore.getOpcao("OpcaoVentilacao");
  baseStore.getOpcao("Unidades");
  baseStore.getOpcao("EmpresaAmbulancia");
  baseStore.getOpcao("Cid");
  baseStore.getOpcao("base");
  baseStore.getOpcao("MotivoCancelamento");
};

onMounted(() => {
  console.log("bem-vindo(a) ao console.");
  startWebsocket();
  baseStore.atualizaToken();
  console.log(router.currentRoute.value.name);
});

watch(
  () => baseStore.usuario.tokenAcesso,
  (token) => {
    if (token) carregarOpcoes();
  },
  { immediate: true }
);

onUnmounted(() => {
  desconectaWebsocket();
});

const dados = reactive({
  usuario: computed(() => baseStore.usuario),
  isLoading: computed(() => baseStore.loading),
  statusAjax: computed(() => baseStore.error),
});

const modalSucesso = ref(null);
const modalErro = ref(null);

watch(
  () => dados.statusAjax,
  (value) => {
    if (value && value.status) modalSucesso.value.open();
    if (value && !value.status) modalErro.value.open();
  }
);
</script>

<style>
#app-container {
  min-height: 100vh;
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  overflow-x: clip;
}

#main-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 16px 12px 24px;
}

main {
  flex-grow: 1;
  min-width: 0;
}

.page-wrapper {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  flex: 1;
}

@media (max-width: 1100px) {
  #main-container {
    padding: 10px 8px 20px;
  }
}

@media (max-width: 768px) {
  #main-container {
    padding: 8px 6px 16px;
  }
}

.page-slide-enter-active,
.page-slide-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.page-slide-enter-from {
  opacity: 0;
  transform: translateX(16px);
}

.page-slide-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}
</style>