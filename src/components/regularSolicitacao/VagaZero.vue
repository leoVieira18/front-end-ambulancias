<template>
  <div :class="{ 'table-responsive': true, 'table-hover': alterarSituacao }">
    <table class="table table-vaga-zero">
      <thead>
        <tr>
          <th scope="col" class="text-start">Data/hora</th>
          <th scope="col" class="text-start">Nome paciente</th>
          <th scope="col" class="text-start">Tipo de ambulância</th>
          <th scope="col" class="text-start">Tipo de urgência</th>
          <th scope="col" class="text-start">Unidade solicitante</th>
          <th scope="col" class="text-start">Unidade de destino</th>
          <th scope="col" class="text-start">Liberar/Cancelar</th>
          <th scope="col" class="text-start">Status</th>
          <th scope="col" class="text-start">Mensagem</th>
          <th scope="col" class="text-start">Hora liberação</th>
          <th scope="col" class="text-start">Tempo decorrido</th>
          <th scope="col" class="text-start">Informações</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(item, index) in dados"
          :key="index"
          :class="{
            'red-background': item.status === '1',
            'green-background': item.status !== '1',
          }"
        >
          <td class="text-start">{{ item.dataHora }}</td>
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
  </div>
</template>

<script setup>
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
.red-background {
  background-color: red;
}

.green-background {
  background-color: green;
}

.table-vaga-zero {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-vaga-zero th,
td {
  padding: 0.75rem;
  vertical-align: top;
  border-top: 0 !important;
  border-collapse: separate;
  border-spacing: 4px;
  background-color: #aeaeae;
}

.bg-transparent {
  background-color: transparent !important;
}

.table-vaga-zero thead th {
  border: 0 !important;
  background-color: #aeaeae;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
}

.table-vaga-zero tbody td {
  border: 0 !important;
  background-color: #f2f1f3;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}
</style>