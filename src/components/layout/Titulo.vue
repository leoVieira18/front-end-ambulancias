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
    border-bottom: 2px solid rgba(0, 74, 128, 0.2);
    margin-bottom: 18px;
    font-size: 1.25rem;
    font-weight: 600;
    padding: 8px 12px 10px;
    color: var(--azul-texto, #14344c);
    letter-spacing: 0.01em;
}
</style>