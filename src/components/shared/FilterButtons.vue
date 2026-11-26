<template>
  <div class="row my-4 p-2">
    <div class="col-md-10">
      <button
        v-if="showEmRegulacao"
        class="btn btn-outline-secondary"
        :class="{ active: emRegulacaoActive }"
        style="margin-right: 5px"
        @click="toggleEmRegulacao"
      >
        Em Regulação ({{ countEmRegulacao }})
      </button>
      <button
        v-if="showCancelados"
        class="btn btn-outline-secondary"
        :class="{ active: canceladoActive }"
        style="margin-right: 5px"
        @click="toggleCancelados"
      >
        Cancelados ({{ countCancelados }})
      </button>
      <button
        v-if="showNaoAutorizado"
        class="btn btn-outline-secondary"
        :class="{ active: naoAutorizadoActive }"
        style="margin-right: 5px"
        @click="toggleNaoAutorizado"
      >
        Não Autorizado ({{ countNaoAutorizado }})
      </button>
      <button
        v-if="showFinalizados"
        class="btn btn-outline-secondary"
        :class="{ active: finalizadoActive }"
        style="margin-right: 5px"
        @click="toggleFinalizados"
      >
        Finalizados ({{ countFinalizados }})
      </button>
      <button
        v-if="showAndamento"
        class="btn btn-outline-secondary"
        :class="{ active: andamentoActive }"
        style="margin-right: 5px"
        @click="toggleAndamento"
      >
        Em Andamento ({{ countAndamento }})
      </button>
    </div>

    <div class="col-md-2">
      <div class="input-group mb-3">
        <input
          type="text"
          :value="searchQuery"
          @input="updateSearchQuery"
          class="form-control"
          placeholder="Filtro"
          aria-label="Recipient's username"
          aria-describedby="basic-addon2"
        />
        <span class="input-group-text" id="basic-addon2"
          ><i class="bi bi-search"></i
        ></span>
      </div>
    </div>
  </div>
</template>

<script setup>
// defineProps and defineEmits are compiler macros

const props = defineProps({
  showEmRegulacao: { type: Boolean, default: true },
  emRegulacaoActive: Boolean,
  countEmRegulacao: Number,

  showCancelados: { type: Boolean, default: true },
  canceladoActive: Boolean,
  countCancelados: Number,

  showNaoAutorizado: { type: Boolean, default: false },
  naoAutorizadoActive: Boolean,
  countNaoAutorizado: Number,

  showFinalizados: { type: Boolean, default: true },
  finalizadoActive: Boolean,
  countFinalizados: Number,

  showAndamento: { type: Boolean, default: true },
  andamentoActive: Boolean,
  countAndamento: Number,

  searchQuery: String,
});

const emit = defineEmits(["toggleEmRegulacao", "toggleCancelados", "toggleNaoAutorizado", "toggleFinalizados", "toggleAndamento", "update:searchQuery"]);

const toggleEmRegulacao = () => {
  emit("toggleEmRegulacao");
};

const toggleAndamento = () => {
  emit("toggleAndamento");
};
const toggleCancelados = () => {
  emit("toggleCancelados");
};

const toggleNaoAutorizado = () => {
  emit("toggleNaoAutorizado");
};

const toggleFinalizados = () => {
  emit("toggleFinalizados");
};

const updateSearchQuery = (event) => {
  emit("update:searchQuery", event.target.value);
};
</script>