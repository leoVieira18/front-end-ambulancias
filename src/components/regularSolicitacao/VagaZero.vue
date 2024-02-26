<template>
  <div class="row my-4 p-2">
    <div class="col-md-10">
      <button
        class="btn btn-outline-secondary"
        :class="{ active: emRegulacaoActive }"
        style="margin-right: 5px"
        @click="toggleFilterStatus(7)"
      >
        Em Regulação ({{ countEmRegulacao }})
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{ active: canceladoActive }"
        style="margin-right: 5px"
        @click="toggleFilterStatus(0)"
      >
        Cancelados ({{ countCancelados }} )
      </button>
      <button
        class="btn btn-outline-secondary"
        :class="{ active: finalizadoActive }"
        style="margin-right: 5px"
        @click="toggleFilterFinalizados"
      >
        Finalizados ({{ countFinalizados }})
      </button>
    </div>

    <div class="col-md-2">
      <div class="input-group mb-3">
        <input
          type="text"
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

  <div :class="{ 'table-responsive': true, 'table-hover': true }">
    <table class="table table-vaga-zero">
      <thead>
        <tr>
          <th style="width: 5%" scope="col" class="text-center">Data/hora</th>
          <th style="width: 25%" scope="col" class="text-center">
            Nome paciente
          </th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th scope="col" class="text-center">Tipo de urgência</th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade solicitante
          </th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade de destino
          </th>
          <th scope="col" class="text-center">Liberar / Cancelar</th>
          <th scope="col" class="text-center">Status</th>
          <th scope="col" class="text-center">Mensagem</th>
          <th scope="col" class="text-center">Hora liberação</th>
          <th scope="col" class="text-center">Tempo decorrido</th>
          <th style="width: 13%" scope="col" class="text-center">
            Informações
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(item, index) in filteredDados"
          :key="index"
          :class="{
            trCancelado: item.status === '0',
            trAguardando: item.status === '1' || item.status === '2',
            trNormal:
              item.status === '3' ||
              item.status === '4' ||
              item.status === '5' ||
              item.status === '6',
            trFinalizado:
              item.status === '8' ||
              item.status === '9' ||
              item.status === '10',
            trEmRegula: item.status === '7',
          }"
        >
          <td class="text-center">{{ item.dataHora }}</td>
          <td class="text-center">{{ item.nomePaciente }}</td>
          <td class="text-center">
            {{ item.tipoAmbulancia }}
          </td>
          <td class="text-center">
            {{ item.tipoUrgencia }}
          </td>
          <td class="text-center">
            {{ item.unidadeSolicitante }}
          </td>
          <td class="text-center">
            {{ item.unidadeDestino }}
          </td>
          <td
            v-if="item.status == 1 || item.status == 2 || item.status == 7"
            class="text-center"
          >
            <img
              class="iconeLiberar"
              @click="openModalRegular"
              src="/img/SistemaAmbulancias-Icones_icone01.svg"
              alt=""
            />
          </td>
          <td v-else class="text-center">
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone02.svg"
              alt=""
            />
          </td>
          <td class="text-center">
            {{ item.status }}
          </td>
          <td class="text-center">
            {{ item.mensagem }}
          </td>
          <td class="text-center">
            {{ item.horaLiberacao }}
          </td>
          <td class="text-center">
            {{ item.tempoDecorrido }}
          </td>
          <td class="text-center">
            <img
              class="iconeLiberar"
              @click="openMyModal"
              src="/img/SistemaAmbulancias-Icones_icone06.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone07.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone08.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone09.svg"
              alt=""
            />
            <img
              class="iconeLiberar"
              src="/img/SistemaAmbulancias-Icones_icone03.svg"
              alt=""
            />
          </td>
        </tr>
      </tbody>
    </table>

    <vue-modality
      ref="regular"
      title=""
      centered
      width="55%"
      hide-footer
      ok-title="Fechar"
      @ok="regular.hide()"
    >
      <Regular />
    </vue-modality>

    <vue-modality
      ref="myRef"
      title=""
      centered
      width="890px"
      hide-cancel
      ok-title="Fechar"
      @ok="myRef.hide()"
    >
      <DadosClinicos />
    </vue-modality>
    <!-- 0 = Cancelado,
    1 = Aguardando Liberação,
    2 = Aguardando disparo,
    3 = Caminho da Solicitante,
    4 = Parada na solicitante,
    5 = Caminho da Executante,
    6 = Parada na Executante,
    7 = finalizado,
    8 = Em Regulação,
    9 = Ambulância própria -->
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import DadosClinicos from "./modais/DadosClinicos.vue";
import Regular from "./modais/Regular.vue";

import { useRegulacaoStore } from "@/stores/regulacao";
const regulacaoStore = useRegulacaoStore();

const emits = defineEmits(["mudaAba"]);

const myRef = ref(null);
const regular = ref(null);
const openModalRegular = () => {
  regular.value.open();
};
const openMyModal = () => {
  myRef.value.open();
};

onMounted(() => {
  regulacaoStore.getLista("Lista");
});

const dados = [
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "1",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "1",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "1",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "4",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "4",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "8",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "0",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "7",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "9",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
];

const filterStatus = ref(null);
const filterFinalizados = ref(false);
const emRegulacaoActive = ref(false);
const canceladoActive = ref(false);
const finalizadoActive = ref(false);

const countCancelados = computed(
  () => dados.filter((item) => item.status === "0").length
);
const countEmRegulacao = computed(
  () => dados.filter((item) => item.status === "7").length
);
const countFinalizados = computed(
  () =>
    dados.filter((item) => item.status === "8" || item.status === "9").length
);

const filteredDados = computed(() => {
  let filteredData = [];

  if (filterStatus.value === 7) {
    filteredData = dados.filter((item) => item.status === "7");
  } else if (filterStatus.value === 0) {
    filteredData = dados.filter((item) => item.status === "0");
  } else if (filterFinalizados.value) {
    filteredData = dados.filter((item) =>
      ["8", "9", "10"].includes(item.status)
    );
  } else {
    filteredData = dados.filter(
      (item) => !["0", "7", "8", "9", "10"].includes(item.status)
    );
  }

  return filteredData;
});

const toggleFilterFinalizados = () => {
  emRegulacaoActive.value = false;
  canceladoActive.value = false;
  filterFinalizados.value = !filterFinalizados.value;
  finalizadoActive.value = !finalizadoActive.value;
  filterStatus.value = null;
};

const toggleFilterStatus = (status) => {
  filterStatus.value = filterStatus.value === status ? null : status;

  emRegulacaoActive.value = false;
  canceladoActive.value = false;
  finalizadoActive.value = false;

  if (filterStatus.value === 7) {
    emRegulacaoActive.value = true;
  } else if (filterStatus.value === 0) {
    canceladoActive.value = true;
  }
};

const teste = () => {
  console.log("teste");
};
</script>

<style>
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

.table-vaga-zero {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-vaga-zero th,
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

.table-vaga-zero thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  /* cursor: default; */
}

.table-vaga-zero tbody td {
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
</style>