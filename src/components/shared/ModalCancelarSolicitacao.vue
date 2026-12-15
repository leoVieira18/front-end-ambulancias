<template>
  <vue-modality
    ref="cancelarSol"
    :class="['cancelarSolicitacao', { cancelarSolicitacaoMotivo: exibeSelectMotivo }]"
    title="Cancelar Solicitação"
    hide-cancel
    centered
    width="38%"
    ok-title="Confirmar"
    @ok="confirmarCancelamento"
  >
    <template v-if="exibeSelectMotivo">
      <div class="mb-3 text-start">
        <label for="selectMotivoCancelamento" class="form-label fw-semibold mb-1">
          Motivo de cancelamento
        </label>
        <select
          id="selectMotivoCancelamento"
          v-model="idMotivoCancelamento"
          class="form-select"
        >
          <option value="" disabled>Selecione o motivo de cancelamento</option>
          <option
            v-for="opcao in motivosCancelamento"
            :key="opcao.id"
            :value="opcao.id"
          >
            {{ getLabelOpcao(opcao) }}
          </option>
        </select>
      </div>
      <div class="text-start">
        <label for="textareaJustificativa" class="form-label fw-semibold mb-1">
          Justificativa
        </label>
        <textarea
          id="textareaJustificativa"
          ref="motivoTextarea"
          name="justificativa"
          class="form-control text-uppercase"
          v-model="motivoCancelamento"
          :disabled="!isOutroSelecionado"
          :placeholder="
            isOutroSelecionado
              ? 'Informe a justificativa do cancelamento'
              : 'Habilitado apenas quando o motivo for Outro'
          "
          rows="4"
        ></textarea>
      </div>
    </template>
    <template v-else>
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
    </template>
  </vue-modality>
</template>

<script setup>
import { ref, computed, watch, nextTick } from "vue";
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
  usarMotivoSelect: {
    type: Boolean,
    default: null,
  },
});

const emit = defineEmits(["cancelled"]);

const baseStore = useBaseStore();
const cancelarSol = ref(null);
const motivoTextarea = ref(null);
const idMotivoCancelamento = ref("");
const motivoCancelamento = ref("");
const targetId = ref(null);

const exibeSelectMotivo = computed(
  () => props.usarMotivoSelect ?? props.endpoint === "solicitacao/setCancelar"
);

const motivosCancelamento = computed(
  () => baseStore.selects.MotivoCancelamento || []
);

const getLabelOpcao = (opcao) =>
  opcao?.descricao ?? opcao?.motivo ?? opcao?.nome ?? "";

const motivoSelecionado = computed(() =>
  motivosCancelamento.value.find(
    (opcao) => String(opcao.id) === String(idMotivoCancelamento.value)
  )
);

const isOutroSelecionado = computed(() => {
  const label = String(getLabelOpcao(motivoSelecionado.value))
    .trim()
    .toLowerCase();
  return label === "outro" || label === "outros";
});

watch(isOutroSelecionado, (isOutro) => {
  if (!isOutro) {
    motivoCancelamento.value = "";
  } else {
    nextTick(() => {
      motivoTextarea.value?.focus();
    });
  }
});

const open = (itemOrId) => {
  const id =
    typeof itemOrId === "object" && itemOrId !== null ? itemOrId.id : itemOrId;
  targetId.value = id;
  idMotivoCancelamento.value = "";
  motivoCancelamento.value = "";
  if (exibeSelectMotivo.value && motivosCancelamento.value.length === 0) {
    baseStore.getOpcao("MotivoCancelamento");
  }
  cancelarSol.value?.open();
  if (!exibeSelectMotivo.value) {
    nextTick(() => {
      motivoTextarea.value?.focus();
    });
  }
};

const hide = () => {
  cancelarSol.value?.hide();
};

const confirmarCancelamento = async () => {
  baseStore.loading = true;
  baseStore.error = null;

  let dados;

  if (exibeSelectMotivo.value) {
    if (!idMotivoCancelamento.value) {
      baseStore.loading = false;
      baseStore.error = {
        status: false,
        msg: "Selecione o motivo de cancelamento",
      };
      return;
    }

    if (isOutroSelecionado.value && !motivoCancelamento.value?.trim()) {
      baseStore.loading = false;
      baseStore.error = {
        status: false,
        msg: "Justificativa não pode ser vazia",
      };
      return;
    }

    dados = {
      idSolicitacao: targetId.value,
      idMotivoCancelamento: idMotivoCancelamento.value,
      justificativa: isOutroSelecionado.value
        ? motivoCancelamento.value.trim()
        : "",
    };
  } else {
    if (props.requireMotivo && !motivoCancelamento.value?.trim()) {
      baseStore.loading = false;
      baseStore.error = {
        status: false,
        msg: "Motivo Cancelamento não pode ser vazio",
      };
      return;
    }

    dados = {
      idSolicitacao: targetId.value,
      justificativa: motivoCancelamento.value,
    };
  }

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
  max-height: 70vh;
}

.cancelarSolicitacaoMotivo .vue-modality-dialog {
  max-height: 70vh !important;
}
</style>
