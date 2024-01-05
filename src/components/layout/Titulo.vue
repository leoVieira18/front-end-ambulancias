<template>
    <div class="barratitulo">
        <i class="bi" :class="icone"></i> {{ nome }}
    </div>
</template>

<script setup>
const props = defineProps(['icone', 'nome'])
</script>

<style>
.barratitulo {
    text-align: center;
    border-bottom: 1px solid #004a80;
    margin-bottom: 14px;
    font-size: 20px;
    padding: 5px;
    color: #004a80;
}
</style>