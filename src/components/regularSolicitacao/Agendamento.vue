<template>
  <div class="row my-4 p-2">
    <div class="col-md-10"></div>

    <div class="col-md-2">
      <div class="input-group mb-3">
        <input
          type="text"
          v-model="searchQuery"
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

  <code>
    <pre>
    {{ dados }}
  </pre
    >
  </code>

  <div :class="{ 'table-responsive': true, 'table-hover': true }">
    <table class="table table-agendamento">
      <thead>
        <tr>
          <th style="width: 5%" scope="col" class="text-center">Data</th>
          <th style="width: 5%" scope="col" class="text-center">Hora</th>
          <th scope="col" class="text-center">Unidade de origem</th>
          <th scope="col" class="text-center">Tipo de transferência</th>
          <th style="width: 25%" scope="col" class="text-center">
            Nome do paciente
          </th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th scope="col" class="text-center">Dados da ambulância</th>
          <th scope="col" class="text-center">Unidade de Sestino</th>
          <th scope="col" class="text-center">Status</th>
          <!-- <th scope="col" class="text-center">Hora Prevista Chegar</th> -->
          <th scope="col" class="text-center">Cancelar</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in dados" :key="index">
          <td class="text-center">a</td>
          <td class="text-center">b</td>
          <td class="text-center">c</td>
          <td class="text-center">d</td>
          <td class="text-center">e</td>
          <td class="text-center">f</td>
          <td class="text-center">g</td>
          <td class="text-center">h</td>
          <td class="text-center">i</td>
          <td class="text-center">j</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, nextTick } from "vue";
import axios from "@/axios/axios-api";

import { useRegulacaoAgendamentoStore } from "@/stores/agendamento/regulacao";
import { useBaseStore } from "@/stores/base";
import moment from "moment";
const regulacaoAgendamentoStore = useRegulacaoAgendamentoStore();
const baseStore = useBaseStore();

const dados = computed(
  () => regulacaoAgendamentoStore.selects.Lista.agendamento
);

onMounted(() => {
  regulacaoAgendamentoStore.getLista("Lista");
});

const formattedDate = (dateString) => {
  const date = new Date(dateString.replace(/-/g, "/"));
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
};

const getFormattedTime = (item) => {
  if (item.status_sol.cod > 2 && item.status_sol.cod != 8) {
    const tempoEstimado = item?.regulacao?.disparo?.tempoEstimado ?? 0;
    return moment(item.dhSolicitacao)
      .add(tempoEstimado, "minute")
      .format("HH:mm");
  } else {
    return "-";
  }
};

const { emit } = defineEmits(["mudaAba"]);
</script>


<style>
.regular .vue-modality-dialog {
  height: 85vh;
}

.dadosClinicos .vue-modality-dialog {
  max-height: 85vh;
}

.trCancelado {
  --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
  --bs-table-bg: #99ff99 !important;
}

.trLiberar {
  --bs-table-bg: #a9d3ff !important;
}

.trEmRegula {
  --bs-table-bg: #fdfd9f !important;
}

.trAguardando {
  --bs-table-bg: #a9d3ff !important;
}

.trAguardandoLiberacao {
  --bs-table-bg: #a9d3ff !important;
}

.trNormal {
  --bs-table-bg: #f2f1f3 !important;
}

.repetido {
  color: red;
}

.table-agendamento {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-agendamento th,
td {
  padding: 0.75rem;
  vertical-align: middle;
  border-top: 0 !important;
  border-collapse: separate;
  border-spacing: 4px;
  background-color: #aeaeae;
  /* cursor: pointer; */
}

.bg-transparent {
  background-color: transparent !important;
}

.table-agendamento thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  /* cursor: default; */
}

.table-agendamento tbody td {
  border: 0 !important;
  /* background-color: #f2f1f3; */
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}

.iconeLiberar {
  height: 40px;
  cursor: pointer;
}

.iconeInativo {
  height: 40px;
  cursor: default;
}
</style>