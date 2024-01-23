<template>
  <div class="row my-4 p-2">
    <div class="col-md-10">
      <button class="btn btn-primary" style="margin-right: 5px;">Em Regulação (9)</button>
      <button class="btn btn-primary" style="margin-right: 5px;">Cancelados (38
        )</button>
      <button class="btn btn-primary" style="margin-right: 5px;">Finalizados (164)</button>
    </div>
    <div class="col-md-2">
      <div class="input-group mb-3">
        <input type="text" class="form-control" placeholder="Filtro" aria-label="Recipient's username"
          aria-describedby="basic-addon2">
        <span class="input-group-text" id="basic-addon2"><i class="bi bi-search"></i></span>
      </div>
    </div>
  </div>

  <div :class="{ 'table-responsive': true, 'table-hover': alterarSituacao }">
    <table class="table table-vaga-zero">
      <thead>
        <tr>
          <th style="width: 5%" scope="col" class="text-center">Data/hora</th>
          <th style="width: 25%" scope="col" class="text-center">Nome paciente</th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th scope="col" class="text-center">Tipo de urgência</th>
          <th scope="col" class="text-center">Unidade solicitante</th>
          <th scope="col" class="text-center">Unidade de destino</th>
          <th scope="col" class="text-center">Liberar/Cancelar</th>
          <th scope="col" class="text-center">Status</th>
          <th scope="col" class="text-center">Mensagem</th>
          <th scope="col" class="text-center">Hora liberação</th>
          <th scope="col" class="text-center">Tempo decorrido</th>
          <th scope="col" class="text-center">Informações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in dados" :key="index" :class="{
          'red-background': item.status === '1',
          'green-background': item.status === '2',
          'trAguardando': item.status === '3',
        }" @click="openMyModal">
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
          <td class="text-center">
            {{ item.liberarCancelar }}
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
            {{ item.informacoes }}
          </td>
        </tr>
      </tbody>
    </table>


    <vue-modality ref="myRef" title="Dados Clinicos do Paciente
" centered width="690px" hide-cancel ok-title="Fechar" @ok="myRef.hide()">
      <div class="container-fluid">
        <div class="row">
          <div class="col-md-6">
            <label for="Nome">Nome: </label>
            <span>teste</span>
          </div>

          <div class="col-md-6">
            <label for="Nome">Nome: </label>
            <span>teste</span>
          </div>
        </div>
      </div>
    </vue-modality>


  </div>
</template>

<script setup>
import { ref } from "vue";

const myRef = ref(null)
const openMyModal = () => { myRef.value.open() }

const dados = [
  {
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    tipoAmbulancia: "UTI Móvel",
    tipoUrgencia: "Clínica",
    unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
    unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
    liberarCancelar: "1",
    status: "2",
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
    status: "3",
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
    status: "3",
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
    status: "2",
    mensagem: "2",
    horaLiberacao: "26/10/2023 10:35:13",
    tempoDecorrido: "00:02:15",
    informacoes: "1 2 3 4 5",
  },
];

const getColor = (status) => {
  if (status == "1") {
    return "red";
  } else {
    return "green";
  }
};
</script>

<style>
/* .table.red-background {
  --bs-table-bg: red;
} */

.red-background {
  --bs-table-bg: #FDFD9F;
  /* background-color: red; */
}

.green-background {
  --bs-table-bg: #A9D3FF;
  /* background-color: green; */
}

.trCancelado {
  --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
  --bs-table-bg: #99FF99 !important;
}

.trLiberar {
  --bs-table-bg: #A9D3FF !important;
}

.trEmRegula {
  --bs-table-bg: #FDFD9F !important;
}

.trAguardando {
  --bs-table-bg: #f2f1f3 !important;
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
  cursor: pointer;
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
}

.table-vaga-zero tbody td {
  border: 0 !important;
  /* background-color: #f2f1f3; */
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}
</style>