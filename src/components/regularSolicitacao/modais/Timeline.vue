<template>
  <ModalTimeline :itemTimeline="itemTimeline" />
</template>

<script setup>
import ModalTimeline from "@/components/shared/ModalTimeline.vue";

defineProps(["itemTimeline"]);
</script>
