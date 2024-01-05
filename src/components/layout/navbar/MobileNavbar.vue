<template>
    <nav class="mobile-nav">
        <i class="fa fa-times fechar_icone" aria-hidden="true" @click="$emit('fechaNavbar')"></i>
        <h2>SMS Rio</h2>
        <h2>Sistema de Ambulâncias - Vaga-Zero</h2>
        <div class="divisor-navbar"></div>
        <ul>
            <li>
                <a href="/painel">Painel SMSRio</a>
            </li>
            <!-- <li @click="$emit('fechaNavbar')" v-if="usuario.pamp == 2">
                <router-link to="/">Notificação</router-link>
            </li> -->
            <li @click="$emit('fechaNavbar')">
                <router-link to="/">Início</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Listagem</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Solicitar Ambulância</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Regular Solicitação</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Autorizar Liberação</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Acompanhamento</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Cadastro</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Histórico</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Relatórios</router-link>
            </li>
            <li @click="$emit('fechaNavbar')">
                <router-link to="/naoautorizado">Suporte</router-link>
            </li>
            <li>
                <a href="/publico/controller/encerrarSessao.php">Sair</a>
            </li>
        </ul>
    </nav>
</template>

<script setup>
import { computed, ref, onMounted } from "vue";
import { useBaseStore } from "@/stores/base";
const emit = defineEmits(['fechaNavbar'])

const baseStore = useBaseStore();
const usuario = computed(() => baseStore.usuario);

onMounted(() => {
    document.documentElement.addEventListener('click', event => {
        if (event.target === document.documentElement) emit('fechaNavbar');
    })
})

const dropdownRelatorio = ref(false)
</script>

<style>
.mobile-nav {
    position: fixed;
    top: 0;
    height: 100vh;
    width: 426px;
    max-width: 94%;
    background-color: white;
    display: flex;
    flex-direction: column;
    z-index: 66;
    padding: 24px;
}

.fechar_icone {
    color: black;
    align-self: flex-end;
    margin: 1rem 1rem 2rem 0;
    cursor: pointer;
    font-size: 20px;
}

.divisor-navbar {
    margin: 1rem 0 2rem 0;
    border: .6px solid black;
}

.mobile-nav h2 {
    color: #255e8b;
    font-size: 1.7rem;
}

.mobile-nav h2:first-of-type {
    align-self: center;
}

.mobile-nav h2:last-of-type {
    align-self: center;
    font-weight: 300;
    margin-top: 1rem;
}

.mobile-nav li {
    margin-bottom: 0.4rem;
}

.mobile-nav a,
.mobile-nav a:active,
.mobile-nav a:hover {
    color: #255e8b;
    font-size: 1.4rem;
    cursor: pointer;
}

.dropdown-content-mobile {
    font-weight: 300;
}
</style>

