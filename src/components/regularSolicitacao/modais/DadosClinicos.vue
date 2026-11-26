<template>
  <ModalDadosClinicos :item="item" />
</template>

<script setup>
import ModalDadosClinicos from "@/components/shared/ModalDadosClinicos.vue";

defineProps(["item"]);
</script>
