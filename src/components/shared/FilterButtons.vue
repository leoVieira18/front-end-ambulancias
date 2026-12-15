<template>
  <div class="sms-filter-bar my-3">
    <div class="sms-filter-chips">
      <button
        v-if="showEmRegulacao"
        type="button"
        class="sms-chip"
        :class="{ 'is-active': emRegulacaoActive }"
        @click="toggleEmRegulacao"
      >
        <span class="sms-chip-dot sms-dot-amber"></span>
        <span>Em Regulação</span>
        <span class="sms-chip-count">{{ countEmRegulacao }}</span>
      </button>
      <button
        v-if="showCancelados"
        type="button"
        class="sms-chip"
        :class="{ 'is-active': canceladoActive }"
        @click="toggleCancelados"
      >
        <span class="sms-chip-dot sms-dot-red"></span>
        <span>Cancelados</span>
        <span class="sms-chip-count">{{ countCancelados }}</span>
      </button>
      <button
        v-if="showNaoAutorizado"
        type="button"
        class="sms-chip"
        :class="{ 'is-active': naoAutorizadoActive }"
        @click="toggleNaoAutorizado"
      >
        <span class="sms-chip-dot sms-dot-red"></span>
        <span>Não Autorizado</span>
        <span class="sms-chip-count">{{ countNaoAutorizado }}</span>
      </button>
      <button
        v-if="showFinalizados"
        type="button"
        class="sms-chip"
        :class="{ 'is-active': finalizadoActive }"
        @click="toggleFinalizados"
      >
        <span class="sms-chip-dot sms-dot-green"></span>
        <span>Finalizados</span>
        <span class="sms-chip-count">{{ countFinalizados }}</span>
      </button>
      <button
        v-if="showAndamento"
        type="button"
        class="sms-chip"
        :class="{ 'is-active': andamentoActive }"
        @click="toggleAndamento"
      >
        <span class="sms-chip-dot sms-dot-blue"></span>
        <span>Em Andamento</span>
        <span class="sms-chip-count">{{ countAndamento }}</span>
      </button>
    </div>

    <div class="sms-filter-search">
      <div class="input-group input-group-sm">
        <span class="input-group-text">
          <i class="bi bi-search"></i>
        </span>
        <input
          type="text"
          :value="searchQuery"
          @input="updateSearchQuery"
          class="form-control"
          placeholder="Buscar na listagem..."
          aria-label="Buscar na listagem"
        />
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

<style scoped>
.sms-filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background-color: var(--background, #ffffff);
  border: 1px solid rgba(2, 6, 24, 0.08);
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.sms-filter-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.sms-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 9999px;
  border: 1px solid rgba(2, 6, 24, 0.12);
  background-color: #f8fafc;
  color: #334155;
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.16s ease;
}

.sms-chip:hover {
  border-color: #019ac2;
  color: #004a80;
  background-color: #f0f9ff;
}

.sms-chip.is-active {
  background-color: #004a80;
  border-color: #004a80;
  color: #ffffff;
  box-shadow: 0 2px 6px rgba(0, 74, 128, 0.25);
}

.sms-chip-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  flex-shrink: 0;
}

.sms-dot-amber { background-color: #eab308; }
.sms-dot-red { background-color: #dc2626; }
.sms-dot-green { background-color: #16a34a; }
.sms-dot-blue { background-color: #019ac2; }

.sms-chip-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 9999px;
  background-color: rgba(2, 6, 24, 0.08);
  font-size: 0.75rem;
  font-weight: 700;
}

.sms-chip.is-active .sms-chip-count {
  background-color: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}

.sms-filter-search {
  min-width: 220px;
  flex: 0 1 280px;
}

@media (max-width: 1100px) {
  .sms-filter-bar {
    padding: 10px 12px;
    gap: 10px;
  }

  .sms-chip {
    padding: 5px 10px;
    font-size: 0.8rem;
    gap: 6px;
  }

  .sms-filter-search {
    min-width: 200px;
    flex: 1 1 240px;
  }
}

@media (max-width: 768px) {
  .sms-filter-bar {
    padding: 10px;
    gap: 8px;
  }

  .sms-filter-chips {
    width: 100%;
    gap: 6px;
  }

  .sms-chip {
    padding: 5px 9px;
    font-size: 0.78rem;
  }

  .sms-filter-search {
    min-width: 100%;
    flex: 1 1 100%;
  }
}

:global(.dark) .sms-filter-bar {
  background-color: #1f2326;
  border-color: rgba(255, 255, 255, 0.1);
}

:global(.dark) .sms-chip {
  background-color: #272c31;
  border-color: rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
}

:global(.dark) .sms-chip:hover {
  border-color: #52dbff;
  color: #52dbff;
  background-color: rgba(82, 219, 255, 0.1);
}

:global(.dark) .sms-chip.is-active {
  background-color: #004a80;
  border-color: #52dbff;
  color: #ffffff;
}

:global(.dark) .sms-chip-count {
  background-color: rgba(255, 255, 255, 0.12);
}
</style>