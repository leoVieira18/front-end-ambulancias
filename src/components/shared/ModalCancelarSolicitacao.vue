<template>
  <vue-modality
    ref="cancelarSol"
    class="cancelarSolicitacao"
    title="Cancelar Solicitação"
    hide-cancel
    centered
    width="38%"
    ok-title="Confirmar"
    @ok="confirmarCancelamento"
  >
    <div class="mb-2">
      <span>Motivo</span>
    </div>
    <div class="text-center">
      <textarea
        ref="motivoTextarea"
        name="motivo"
        class="form-control text-uppercase"
        v-model="motivoCancelamento"
        rows="5"
      ></textarea>
    </div>
  </vue-modality>
</template>

<script setup>
import { ref, nextTick } from "vue";
import axios from "@/axios/axios-api";
import { useBaseStore } from "@/stores/base";

const props = defineProps({
  endpoint: {
    type: String,
    default: "solicitacao/setCancelar",
  },
  requireMotivo: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["cancelled"]);

const baseStore = useBaseStore();
const cancelarSol = ref(null);
const motivoTextarea = ref(null);
const motivoCancelamento = ref("");
const targetId = ref(null);

const open = (itemOrId) => {
  const id = typeof itemOrId === "object" && itemOrId !== null ? itemOrId.id : itemOrId;
  targetId.value = id;
  motivoCancelamento.value = "";
  cancelarSol.value?.open();
  nextTick(() => {
    motivoTextarea.value?.focus();
  });
};

const hide = () => {
  cancelarSol.value?.hide();
};

const confirmarCancelamento = async () => {
  baseStore.loading = true;
  baseStore.error = null;

  if (props.requireMotivo && !motivoCancelamento.value?.trim()) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: "Motivo Cancelamento não pode ser vazio",
    };
    return;
  }

  const dados = {
    idSolicitacao: targetId.value,
    justificativa: motivoCancelamento.value,
  };

  try {
    const resp = await axios.post(props.endpoint, dados);
    baseStore.loading = false;
    if (resp.data.success) {
      hide();
      emit("cancelled", targetId.value);
      baseStore.error = {
        status: true,
        msg: "Solicitação cancelada com sucesso!",
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar o cancelamento (${e.message})`,
    };
  }
};

defineExpose({
  open,
  hide,
});
</script>

<style>
.cancelarSolicitacao .vue-modality-dialog {
  max-height: 35vh;
}
</style>
