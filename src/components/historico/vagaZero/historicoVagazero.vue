<template>
<div :class="{ 'table-responsive': true, 'table-hover': true }">
    <table class="table table-vaga-zero">
        <thead>
            <tr>
                <td>Exportar</td>
                <td>Nome do Paciente</td>
                <td>Dados clínicos</td>
                <td>Tipo de Ambulancia</td>
                <td>Tipo de Urgência</td>
                <td>AP Solicitante</td>
                <td>Unidade Solicitante</td>
                <td>AP Destino</td>
                <td>Unidade Destino</td>
                <td>Data de Solicitação</td>
                <td>Status</td>
            </tr>
        </thead>
    </table>
</div>
</template>
<script setup>
import {onMounted} from "vue";
import {}
onMounted(() => {
    console.log('i a lá');
})
</script>
<style></style>