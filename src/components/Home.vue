<template>
  <div class="w-100">
    <div class="box-sistemas">
      <div class="box-sistemas-container">
        <div
          v-for="(item, index) in allowedItems"
          :key="index"
          class="box-item"
        >
          <RouterLink :to="item.link">
            <img class="icone" :src="item.icone" alt="" />
            <h5>{{ item.title }}</h5>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useBaseStore } from "@/stores/base";
import { useRouter } from "vue-router";

const router = useRouter();

const baseStore = useBaseStore();

const allItems = [
  {
    title: "SOLICITAR AMBULÂNCIA",
    link: "/solicitarVagaZero",
    icone: "img/SistemaAmbulancias-Icones_SolicitarAmbulancia.svg",
  },
  {
    title: "REGULAR SOLICITAÇÃO",
    link: "/regular",
    icone: "img/SistemaAmbulancias-Icones_RegularSolicitacao.svg",
  },
  {
    title: "AUTORIZAR LIBERAÇÃO",
    link: "/autorizar",
    icone: "img/SistemaAmbulancias-Icones_AutorizarLiberacao.svg",
  },
  {
    title: "ACOMPANHAR SOLICITAÇÃO",
    link: "/acompanhar/acompanharSolicitacao",
    icone: "img/SistemaAmbulancias-Icones_AcompanharSolicitacoes.svg",
  },
  // { title, link: '/acompanhar/acompanharRemocoes', icone: 'img/SistemaAmbulancias-Icones_AcompanharRemocoes.svg' },
  {
    title: "HISTÓRICO GERAL",
    link: "#",
    icone: "img/SistemaAmbulancias-Icones_HistoricoGeral.svg",
  },
  {
    title: "CADASTRAR AMBULÂNCIA",
    link: "/cadastro/ambulancia",
    icone: "img/SistemaAmbulancias-Icones_CadastrarAmbulancia.svg",
  },
  {
    title: "CADASTRAR EQUIPE",
    link: "/cadastro/equipe",
    icone: "img/SistemaAmbulancias-Icones_CadastrarEquipe.svg",
  },
];

const allowedItems = computed(() => {
  switch (baseStore.usuario.pamb) {
    case 1:
      return allItems.filter((item) =>
        [
          "SOLICITAR AMBULÂNCIA",
          "ACOMPANHAR SOLICITAÇÃO",
          "HISTÓRICO GERAL",
        ].includes(item.title)
      );
    case 2:
      return allItems.filter((item) =>
        ["ACOMPANHAR SOLICITAÇÃO", "HISTÓRICO GERAL"].includes(item.title)
      );
    case 3:
      return allItems.filter((item) =>
        ["REGULAR SOLICITAÇÃO", "HISTÓRICO GERAL"].includes(item.title)
      );
    case 4:
      return allItems.filter((item) =>
        [
          "AUTORIZAR LIBERAÇÃO",
          "HISTÓRICO GERAL",
          "CADASTRAR AMBULÂNCIA",
          "CADASTRAR EQUIPE",
        ].includes(item.title)
      );
    case 5:
      return allItems.filter((item) =>
        ["ACOMPANHAR SOLICITAÇÃO", "HISTÓRICO GERAL"].includes(item.title)
      );
    case 6:
      return allItems.filter((item) =>
        ["ACOMPANHAR SOLICITAÇÃO", "HISTÓRICO GERAL"].includes(item.title)
      );
    case 7:
      return allItems.filter((item) =>
        [
          "SOLICITAR AMBULÂNCIA",
          "REGULAR SOLICITAÇÃO",
          "HISTÓRICO GERAL",
        ].includes(item.title)
      );
    case 8:
      return allItems.filter((item) =>
        [
          "SOLICITAR AMBULÂNCIA",
          "ACOMPANHAR SOLICITAÇÃO",
          "HISTÓRICO GERAL",
        ].includes(item.title)
      );
    default:
      return allItems;
  }
});
</script>

<style>
.notificacao-container {
  width: 99%;
  max-width: 800px;
  margin: 0 auto;
}

/* .notificacao-container h4 {
    color: #004a88;
    font-size: 18px;
    margin-bottom: 6px;
} */

.box-item a {
  color: white;
}

.box-sistemas {
  align-items: center;
  justify-content: center;
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 48px;
  margin-bottom: 48px;
}

.box-sistemas-container {
  max-width: 920px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 28px;
}

.icone {
  width: 64px;
  height: 64px;
  margin-bottom: 8px;
  transition: transform 0.2s ease;
}

.box-item {
  width: 100%;
  min-height: 120px;
  background: linear-gradient(135deg, #004a80 0%, #019ac2 100%);
  color: white;
  cursor: pointer;
  padding: 16px 20px;
  justify-content: center;
  align-items: center;
  text-align: center;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  gap: 6px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 14px rgba(0, 74, 128, 0.22);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.box-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(0, 74, 128, 0.3);
  filter: brightness(1.05);
}

.box-item:hover .icone {
  transform: scale(1.08);
}

.box-item h5 {
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  line-height: 1.3;
}

@media (min-width: 660px) {
  .box-item {
    width: 205px;
    height: 145px;
  }
}

@media (max-width: 1100px) {
  .box-sistemas {
    margin-top: 28px;
    margin-bottom: 28px;
  }

  .box-sistemas-container {
    gap: 18px;
    padding: 0 12px;
  }
}

@media (max-width: 659.98px) {
  .box-sistemas {
    margin-top: 16px;
    margin-bottom: 20px;
  }

  .box-sistemas-container {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    padding: 0 8px;
  }

  .box-item {
    min-height: 118px;
    padding: 14px 10px;
    border-radius: 12px;
  }

  .icone {
    width: 46px;
    height: 46px;
    margin-bottom: 6px;
  }

  .box-item h5 {
    font-size: 0.8rem;
  }
}

@media (max-width: 380px) {
  .box-sistemas-container {
    grid-template-columns: 1fr;
  }
}
</style>
