<template>
  <nav class="main-nav">
    <ul class="navbar_items">
      <li>
        <a href="/painel">Painel SMSRio</a>
      </li>
      <!-- <li v-if="usuario.pamp == 2"> -->
      <li>
        <router-link to="/">Início</router-link>
      </li>
      <li class="dropdown">
        <span class="dropbtn">
          <router-link to="/solicitarVagaZero">Solicitar</router-link>
        </span>
        <div class="dropdown-content">
          <router-link to="/solicitarVagaZero">Vaga Zero</router-link>
          <router-link to="/solicitarAgendamento">Agendamento</router-link>
        </div>
      </li>
      <li>
        <router-link to="/regular">Regular Solicitação</router-link>
      </li>
      <li>
        <router-link to="/autorizar">Autorizar Liberação</router-link>
      </li>
      <li>
        <router-link to="/acompanhar/acompanharSolicitacao">Acompanhar Solicitação</router-link>
      </li>
      <!-- <li class="dropdown">
        <a class="dropbtn">Acompanhamento</a>
        <div class="dropdown-content">
          <router-link to="/acompanhar/acompanharRemocoes">Acompanhar Remoções</router-link>
        </div>
      </li> -->
      <li class="dropdown">
        <a class="dropbtn">Cadastro</a>
        <div class="dropdown-content">
          <router-link to="/cadastro/ambulancia">Ambulância</router-link>
          <router-link to="/cadastro/equipe">Equipe</router-link>
          <!-- <router-link to="/cadastro/motorista">Motorista</router-link> -->
          <router-link v-if="usuario.pamb === 9" to="/cadastro/desbloquear">Desbloquear
            Solicitação</router-link>
        </div>
      </li>
      <li class="dropdown">
        <a class="dropbtn">Relatórios</a>
        <div class="dropdown-content">
          <router-link to="/naoautorizado">Indicadores CTA</router-link>
          <router-link to="/naoautorizado">Vaga Zero - Técnico</router-link>
          <router-link to="/naoautorizado">Vaga Zero - Administrativo</router-link>
          <router-link to="/naoautorizado">Vaga Zero - Recusas</router-link>
          <router-link to="/naoautorizado">Vaga Zero - Dashboards</router-link>
          <router-link to="/naoautorizado">Pesquisa de Satisfação</router-link>
        </div>
      </li>
      <li class="dropdown">
        <a class="dropbtn">Histórico</a>
        <div class="dropdown-content">
          <router-link to="/naoautorizado">Histórico - Vaga-Zero</router-link>
          <router-link to="/naoautorizado">Histórico Agendamento</router-link>
          <router-link to="/naoautorizado">Histórico Simplificado</router-link>
        </div>
      </li>
      <li>
        <router-link to="/naoautorizado">Suporte</router-link>
      </li>
      <li>
        <a href="/publico/controller/encerrarSessao.php">Sair</a>
      </li>
    </ul>
  </nav>
</template>

<script>
import { computed } from "vue";
import { useBaseStore } from "@/stores/base";
export default {
  setup() {
    const baseStore = useBaseStore();
    const usuario = computed(() => baseStore.usuario);

    const listaCpfs = [
      "10054714796",
      "04506498577",
      "03347232569",
      "12152371704",
    ];

    const validaDashboard = computed(() => {
      if (listaCpfs.includes(usuario.value.cpf)) return true;
      else return false;
    });

    return {
      validaDashboard,
      usuario
    };
  },
};
</script>

<style>
.navbar_items {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: stretch;
}

.navbar_items li {
  margin-right: 0.4rem;
  padding: 0.62rem;
}

.navbar_items li:last-of-type {
  margin-right: 0;
}

.navbar_items li:hover {
  background-color: #004a80;
}

.navbar_items li:hover a {
  color: #fff;
}

.main-nav a,
.main-nav a:active {
  color: black;
}

.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  margin-top: 9px;
  margin-left: -9px;
  background-color: #004a80;
  min-width: 200px;
  z-index: 1;
  text-align: left;
}

.dropdown-content-maior {
  min-width: 200px;
}

.dropdown-content a {
  color: white !important;
  padding: 10px 16px;
  text-decoration: none;
  display: block;
}

.dropdown:hover .dropbtn {
  color: #fff;
}

.dropdown-content a:hover {
  background-color: white !important;
  color: black !important;
}

.dropdown:hover .dropdown-content {
  display: block;
}

.dropdown:hover #relatorios {
  color: #5d5b5b;
}

.dropdown-item {
  color: black !important;
}
</style>
