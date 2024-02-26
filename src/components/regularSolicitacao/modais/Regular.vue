<template>
  <div>
    <Titulo nome="Liberação ambulância da central para a solicitante" />
  </div>

  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5>
        <strong>Unidade Solicitante: </strong>{{ dados[0].unidadeSolicitante }}
      </h5>
    </div>
  </div>
  <div class="box-sol text-center">
    <div class="row mb-4">
      <div class="col">Data Solicitação:  {{ dados[0].dataHora }}</div>

      <div class="col">
        Telefone de Contato da Unidade: {{ dados[0].telefoneMotorista }}
      </div>
    </div>
    <div class="row">
      <div class="col">Profissional Solicitante:  {{ dados[0].dataHora }}</div>

      <div class="col">Telefone de Contato: {{ dados[0].telefoneMedico }}</div>
    </div>
  </div>
  <div>
    <Titulo nome="Informações do Paciente" />
  </div>
  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5 style="color: #004a80">
        <strong>Dados do Paciente</strong>
      </h5>
    </div>
  </div>
  <div class="box-sol">
    <div class="row mb-4">
      <div class="col-5">Nome do Paciente:  {{ dados[0].nomePaciente }}</div>
      <div class="col-2">Idade: {{ dados[0].idadePaciente }}</div>
      <div class="col-3">CPF: {{ dados[0].cpfPaciente }}</div>
      <div class="col-2">Sexo: {{ dados[0].sexoPaciente }}</div>
    </div>
  </div>
  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5 style="color: #004a80">
        <strong>Dados Clínicos</strong>
      </h5>
    </div>
  </div>
  <div>
    <table class="table table-bordered text-center">
      <thead>
        <tr class="table-secondary">
          <th>PA</th>
          <th>FC</th>
          <th>FR</th>
          <th>TEMP</th>
          <th>GLASGOW</th>
          <th>PESO</th>
          <th>VENTILAÇÃO</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ dados[0].pa }} mmHg</td>
          <td>{{ dados[0].fc }} bpm</td>
          <td>{{ dados[0].fr }} irpm</td>
          <td>{{ dados[0].temp }} ºC</td>
          <td>{{ dados[0].glasgow }}</td>
          <td>{{ dados[0].peso }} kg</td>
          <td>{{ dados[0].ventilacao }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div>Classificação de Risco:  {{ dados[0].classificacao }}</div>
  <div>CID Diagnóstico: {{ dados[0].cid }}</div>
  <div>Teste de antígeno para COVID: {{ dados[0].covid }}</div>
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Histórico</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ dados[0].historico }}
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Hipótese Diagnóstica</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ dados[0].hipotese }}
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Observações</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ dados[0].observacoes }}
  <div>
    <Titulo nome="Informações do Destino/Executante" />
  </div>
  <div class="row mt-4">
    <div class="col-sm-12 text-center">
      <h5 style="color: #004a80">
        <strong>Histórico de Alteração da Unidade de Destino</strong>
      </h5>
    </div>
  </div>
  <hr />
  <table class="table table-bordered text-center">
    <thead>
      <tr class="table-secondary">
        <th>Unidade de Destino Anterior</th>
        <th>Médico Regulador</th>
        <th>Data da Alteração</th>
        <th>Definição do Regulador</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>{{ dados[0].pa }}</td>
        <td>{{ dados[0].fc }}</td>
        <td>{{ dados[0].fr }}</td>
        <td>{{ dados[0].temp }}</td>
      </tr>
    </tbody>
  </table>

  <div class="row">
    <div class="col-8">Unidade de Destino: {{ dados[0].unidadeDestino }}</div>
    <div class="col-4 text-end">
      <button class="btn btn-primary">Alterar</button>
    </div>
  </div>

  <div class="alert alert-warning mt-4">
    <div class="text-center mb-2">
      <span><strong> Definição da Regulação </strong></span>
    </div>
    <div>Não há definição da reguação</div>
  </div>

  <div>
    <textarea class="form-control" name="" id="" rows="4"></textarea>
  </div>
  <div class="d-grid d-md-flex justify-content-md-end my-2">
    <button class="btn btn-primary">Salvar</button>
  </div>
  <div class="d-grid gap-2 d-md-flex mb-3">
    <div class="col-md-3">
      <span
        ><strong>Tipo de Ambulância: </strong> {{ dados[0].tipoAmbulancia }}
      </span>
    </div>
    <div class="col-md-3">
      <buttton class="btn btn-primary me-md-1">Alterar</buttton>
    </div>
  </div>

  <div class="d-grid gap-2 d-md-flex mb-4">
    <div class="col-md-3">
      <span
        ><strong>Tipo de Urgência:</strong> {{ dados[0].tipoUrgencia }}</span
      >
    </div>
    <div class="col-md-4">
      <select class="form-select">
        <option value="0" disabled>Selecione</option>
        <option
          v-for="item in selects.TipoUrgencia"
          :key="item.id"
          value="item.descricao"
        >
          {{ item.descricao }}
        </option>
      </select>
    </div>
  </div>

  <table class="table table-bordered text-center">
    <thead>
      <tr class="table-secondary">
        <th colspan="3">Clínica</th>
        <th colspan="3">Regulações</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td colspan="3">
          <span><strong>Unidades</strong></span>
        </td>
        <td colspan="1">
          <span><strong>Hoje</strong></span>
        </td>
        <td colspan="1">
          <span><strong>Há até 2h</strong></span>
        </td>
        <td colspan="1">
          <span><strong>Há até 30m</strong></span>
        </td>
      </tr>
      <tr>
        <td colspan="3">{{ dados[0].unidadeDestino }}</td>
        <td colspan="1">6</td>
        <td colspan="1">0</td>
        <td colspan="1">0</td>
      </tr>
      <tr>
        <td colspan="3">SMS COORD DE EMERG REGIONAL CER ILHA DO GOV-AP 31</td>
        <td colspan="1">14</td>
        <td colspan="1">0</td>
        <td colspan="1">0</td>
      </tr>
      <tr>
        <td colspan="3">SMS COORD DE EMERGENCIA REGIONAL CER CENTRO - AP 10</td>
        <td>9</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SES RJ UPA 24H SANTA CRUZ</td>
        <td>6</td>
        <td>2</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">
          SMS COORD DE EMERGENCIA REGIONAL CER CAMPO GRANDE - AP 52
        </td>
        <td>5</td>
        <td>2</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS UPA 24H ROCHA MIRANDA - AP 33</td>
        <td>5</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">
          SMS COORD DE EMERGENCIA REGIONAL CER SANTA CRUZ - AP 53
        </td>
        <td>5</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS UPA 24H MADUREIRA - AP 33</td>
        <td>4</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS COORD DE EMERGENCIA REGIONAL CER LEBLON - AP 21</td>
        <td>3</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SES UPA 24H MARE AP 31</td>
        <td>3</td>
        <td>1</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">
          SMS HOSPITAL MUNICIPAL FRANCISCO DA SILVA TELLES AP 33
        </td>
        <td>3</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS UPA 24H CIDADE DE DEUS - AP 40</td>
        <td>3</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS UPA 24H ROCINHA - AP 21</td>
        <td>3</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SES RJ UPA 24H MARECHAL HERMES</td>
        <td>2</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS UPA 24H COMPLEXO DO ALEMAO - AP 31</td>
        <td>2</td>
        <td>0</td>
        <td>0</td>
      </tr>
      <tr>
        <td colspan="3">SMS COORD DE EMERGENCIA REGIONAL CER BARRA - AP 40</td>
        <td>2</td>
        <td>0</td>
        <td>0</td>
      </tr>
    </tbody>
  </table>

  <div>
    <span><strong>Unidade de Destino Final: </strong></span>
    <span>Não há destino final cadastrado</span>
    <button class="btn btn-primary" style="margin-left: 16px !important">
      Alterar
    </button>
    <div class="mb-2">
      <small style="color: red"
        ><strong>(Somente preencher se houver segunda unidade.)</strong></small
      >
    </div>
    <div class="alert alert-warning py-2">
      <div class="row text-center mb-1">
        <div class="col-md-6">
          <span><strong> Definição da Regulação </strong></span>
        </div>
        <div class="col-md-6">
          <span>Não há definição da reguação</span>
        </div>
      </div>
    </div>
  </div>
  <div class="row">
    <div class="col-md-2">
      <span
        ><strong>Definição da Regulação pelo médico regulador:</strong></span
      >
    </div>

    <div class="col-md-10 mb-3">
      <textarea class="form-control" rows="4"></textarea>
    </div>
  </div>
  <div class="row mb-5">
    <div class="col-md-2">
      <span><strong>Tipo de Urgência: (Destino Final)</strong></span>
    </div>

    <div class="col-md-4">
      <select class="form-select">
        <option value="0" selected disabled>Selecione</option>
        <option
          v-for="item in selects.TipoUrgencia"
          :key="item.id"
          value="item.descricao"
        >
          {{ item.descricao }}
        </option>
      </select>
    </div>
    <div class="col-md-6">
      <div class="d-grid gap-2 d-md-flex justify-content-md-end">
        <span><strong>Alterar DATA e HORA da regulação:</strong></span>
        <button class="btn btn-primary me-md-1">Alterar</button>
      </div>
    </div>
  </div>

  <div class="row">
    <div class="col-4">
      <button class="btn btn-warning" style="color: #fff !important">
        Em Regulação
      </button>
    </div>
    <div class="col-8 d-grid gap-2 d-md-flex justify-content-md-end">
      <button class="btn btn-danger me-md-1">Cancelar Solicitação</button>
      <button class="btn btn-primary">Autorizar Liberação</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useBaseStore } from "@/stores/base";

import Titulo from "../../layout/Titulo.vue";
const baseStore = useBaseStore();

const selects = computed(() => baseStore.selects);

const dados = [
  {
    id: "15588",
    cnsPaciente: "701522458512546",
    dataHora: "26/10/2023 10:27:43",
    nomePaciente: "José da Silva",
    cpfPaciente: "158.568.457-51",
    idadePaciente: "51",
    sexoPaciente: "Masculino",
    nomeMedico: "JOAQUIM PEREIRA",
    telefoneMedico: "(21) 96425-8888",
    telefoneMotorista: "(21) 99852-1218",
    cid: "Z72 - Problemas relacionados com o estilo de vida.",
    pa: "120/080",
    fc: "106",
    fr: "30",
    temp: "36,3",
    glasgow: "15",
    peso: "95",
    covid: "Sem Informação",
    ventilacao: "AR AMBIENTE",
    classificacao: "Urgência",
    historico:
      "PACIENTE COM QUADRO DE DE DOR ABDOMINAL EM QID INTENSA COM PIORA A COMPRESSAO E PIOR AINDA AO DESCOMPRIMIR HÁ 02 DIAS. RELATA QUE TEVE UM QUADRO DE SINCOPE HOJE EM SUA RESIDENCIA DEVIDO INTENSIDADE DA DOR",
    hipotese: "DOR ADBOMINAL",
    observacoes: "-",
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

const dadosAmbulancia = [
  {
    frota: "T-301",
    placa: "LRO-8967",
    tipoAmbulancia: "BÁSICA",
    horaLiberacao: "16:29:35",
    classificação: "Urgência",
    motorista: "Daniel Gullo",
    telefoneMotorista: "(21) 2234-5678",
    medico: "CHARLES DE GAULLE",
    enfermeiro: "ALBERTO SANTOS DUMONT",
    tecnicoEnfermagem: "CHESLEY SULLENBERG",
  },
];
</script>

<style>
.box-sol {
  max-width: 70%;
  margin: auto;
  /* border: 0.05rem solid #004980; */
  padding: 10px;
}

.table-dados-clinicos td {
  background-color: #d9d9d9;
  padding: auto;
  cursor: default !important;
}

.bg-transparent {
  background-color: transparent !important;
}

.label {
  color: #000;
  font-weight: 600;
  width: 170px;
}

.label-clinico {
  color: #000;
  font-weight: 600;
}

.linha-azul-1 {
  position: absolute;
  top: 125px;
  left: 53px;
  width: 39px;
  height: 20px;
  background-color: #004980;
}

.linha-azul-2 {
  position: absolute;
  top: 202px;
  left: 58px;
  width: 35px;
  height: 20px;
  background-color: #004980;
}
</style>