<template>
  <div>
    <Titulo nome="Liberação ambulância da central para a solicitante" />
  </div>

  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5>
        <strong>Unidade Solicitante: </strong>{{ props.item.unidade_solicitante.NOME_FANTA }}
      </h5>
    </div>
  </div>
  <div class="box-sol text-center">
    <div class="row mb-4">
      <div class="col"><strong>Data Solicitação: </strong>{{ props.item.dhSolicitacao }} </div>

      <div class="col">
        Telefone de Contato da Unidade: {{ props.item.unidade_solicitante.TELEFONE }}
      </div>
    </div>
    <div class="row">
      <!-- <div class="col">Profissional Solicitante:  {{ props.item }}</div> -->
      <div class="col">Profissional Solicitante: {{ props.item.nomeProfissional }}</div>

      <div class="col">Telefone de Contato: {{ props.item.telefoneProfissional }}</div>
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
      <div class="col-5">Nome do Paciente:  {{ props.item.paciente.nome }}</div>
      <div class="col-2">Idade: {{ props.item.paciente.idade }}</div>
      <div class="col-3">CPF: {{ props.item.paciente.cpfPaciente }}</div>
      <div class="col-2">Sexo: 
        <span v-if="props.item.paciente.sexo === 'M'">Masculino</span>
        <span v-else-if="props.item.paciente.sexo === 'F'">Feminino</span>
        <span v-else>Outros</span>
      </div>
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
          <td>{{ props.item.pa }} mmHg</td>
          <td>{{ props.item.fc }} bpm</td>
          <td>{{ props.item.fr }} irpm</td>
          <td>{{ props.item.temp }} ºC</td>
          <td>{{ props.item.glasgowValor }}</td>
          <td>{{ props.item.peso }} kg</td>
          <td>{{ props.item.ventilacao }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div>Classificação de Risco:  {{ props.item.classificacaoRisco }}</div>
  <div>CID Diagnóstico: {{ props.item.cid10 }}</div>
  <div>Teste de antígeno para COVID: 
    <span v-if="props.item.testeAntigeno == 1">Sem Informação</span>
    <span v-else-if="props.item.testeAntigeno == 2">Positivo</span>
    <span v-else>Negativo</span>
  </div>
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Histórico</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ props.item.historico }}
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Hipótese Diagnóstica</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ props.item.hipoteseDiagnostica }}
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Observações</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ props.item.observacao }}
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
        <td>-</td>
        <td>-</td>
        <td>-</td>
        <td>-</td>
      </tr>
    </tbody>
  </table>

  <div class="row">
    <div class="col-7">Unidade de Destino: 
      <span v-if="props.item.regulacao.length > 0"> {{ props.item.regulacao.unidade_executante.NOME_FANTA }}</span>
      <span v-else> A definir </span>
    </div>
    <div class="col-5 text-end">
      <vue3-basic-autocomplete input-class="form-control" v-model="unidadeSelecionada"
        :options="selects.UnidadesExecutantes" trackby="NOME_FANTA" none-find="sem resultados" :minlength="3" clear-btn
        list-max-height="190" />
      <!-- <button class="btn btn-primary">Alterar</button> -->
    </div>
  </div>

  <div class="alert alert-warning mt-4">
    <div class="text-center mb-2">
      <span><strong> Definição da Regulação </strong></span>
    </div>
    <div>Não há definição da regulação</div>
  </div>

  <div>
    <textarea class="form-control" name="" id="" rows="4"></textarea>
  </div>
  <div class="d-grid d-md-flex justify-content-md-end my-2">
    <button class="btn btn-primary">Salvar</button>
  </div>
  <div class="d-grid gap-2 d-md-flex mb-3">
    <div class="col-md-3">
      <span><strong>Tipo de Ambulância: </strong> {{ props.item.tipo_ambulancia.tipo }}
      </span>
    </div>
    <div class="col-md-3">
      <button class="btn btn-primary me-md-1">Alterar</button>
    </div>
  </div>

  <div class="d-grid gap-2 d-md-flex mb-4">
    <div class="col-md-3">
      <span><strong>Tipo de Urgência:</strong> {{ dados[0].tipoUrgencia }}</span>
    </div>
    <div class="col-md-4">
      <select class="form-select">
        <option value="0" disabled>Selecione</option>
        <option v-for="item in selects.TipoUrgencia" :key="item.id" value="item.descricao">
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
      <small style="color: red"><strong>(Somente preencher se houver segunda unidade.)</strong></small>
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
      <span><strong>Definição da Regulação pelo médico regulador:</strong></span>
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
        <option v-for="item in selects.TipoUrgencia" :key="item.id" value="item.descricao">
          {{ item.descricao }}
        </option>
      </select>
    </div>
    <!-- <div class="col-md-6">
      <div class="d-grid gap-2 d-md-flex justify-content-md-end">
        <span><strong>Alterar DATA e HORA da regulação:</strong></span>
        <button class="btn btn-primary me-md-1">Alterar</button>
      </div>
    </div> -->
  </div>

  <code>
        <pre>
      {{ props.item }}
    </pre>
        </code>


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
import { onMounted, computed, ref } from "vue";
import { useBaseStore } from "@/stores/base";
import Titulo from "../../layout/Titulo.vue";


const baseStore = useBaseStore();

onMounted(() => {

  baseStore.getOpcao("UnidadesExecutantes");
});

const unidadeSelecionada = ref(null)
const props = defineProps(['item']);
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
  max-width: 80%;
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