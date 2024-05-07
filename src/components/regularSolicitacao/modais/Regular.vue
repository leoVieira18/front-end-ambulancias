<template>
  <div>
    <Titulo nome="Liberação ambulância da central para a solicitante" />
  </div>

  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5>
        <strong>Unidade Solicitante: </strong
        >{{ props.item.unidade_solicitante.NOME_FANTA }}
      </h5>
    </div>
  </div>
  <div class="box-sol text-center">
    <div class="row mb-4">
      <div class="col">
        <strong>Data Solicitação: </strong>{{ props.item.dhSolicitacao }}
      </div>

      <div class="col">
        Telefone de Contato da Unidade: {{
          props.item.unidade_solicitante.TELEFONE
        }}
      </div>
    </div>
    <div class="row">
      <!-- <div class="col">Profissional Solicitante:  {{ props.item }}</div> -->
      <div class="col">
        Profissional Solicitante: {{ props.item.nomeProfissional }}
      </div>

      <div class="col">
        Telefone de Contato: {{ props.item.telefoneProfissional }}
      </div>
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
      <div class="col-2">
        Sexo: 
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
  <div>
    Teste de antígeno para COVID: 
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
    <div class="col">
      Unidade de Destino: 
      <span
        v-if="
          props.item.regulacao.length > 0 &&
          props.item.regulacao[0].unidade_executante &&
          props.item.regulacao[0].unidade_executante.NOME_FANTA
        "
      >
        {{ props.item.regulacao[0].unidade_executante.NOME_FANTA }}
      </span>
      <span v-else> A definir </span>
    </div>
  </div>
  <div class="row mt-3">
    <div class="col-8 text-end">
      <vue3-basic-autocomplete
        input-class="form-control"
        v-model="unidadeSelecionada"
        :options="selects.UnidadesExecutantes"
        trackby="NOME_FANTA"
        none-find="sem resultados"
        :minlength="3"
        clear-btn
        list-max-height="190"
      />
    </div>
    <div class="col-1">
      <button
        class="btn btn-primary"
        @click="changeUnidadeExecutante"
        :disabled="!unidadeSelecionada"
      >
        Alterar
      </button>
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
      <span
        ><strong>Tipo de Ambulância: </strong>
        {{ props.item.tipo_ambulancia.tipo }}
      </span>
    </div>
    <div class="col-md-3">
      <button class="btn btn-primary me-md-1" @click="openModal">
        Alterar
      </button>
    </div>
  </div>

  <div class="d-grid gap-2 d-md-flex mb-4">
    <div class="col-md-3">
      <span><strong>Tipo de Urgência:</strong></span>
    </div>
    <div class="col-md-4">
      <select
        class="form-select"
        v-model="tipoUrgenciaSelecionada"
        @change="changeTipoUrgencia"
      >
        <option value="0" disabled>Selecione</option>
        <option
          v-for="item in selects.TipoUrgencia"
          :key="item.id"
          :value="item.id"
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
        <td colspan="3">SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10</td>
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
    <!-- <div class="col-md-6">
      <div class="d-grid gap-2 d-md-flex justify-content-md-end">
        <span><strong>Alterar DATA e HORA da regulação:</strong></span>
        <button class="btn btn-primary me-md-1">Alterar</button>
      </div>
    </div> -->
  </div>

  <div class="row">
    <div class="col-4">
      <button
        class="btn btn-warning"
        @click="setEmRegulacao"
        style="color: #fff !important"
      >
        Em Regulação
      </button>
    </div>
    <div class="col-8 d-grid gap-2 d-md-flex justify-content-md-end">
      <button class="btn btn-danger me-md-1" @click="setCancelar">
        Cancelar Solicitação
      </button>
      <button class="btn btn-primary" @click="autorizarLiberacao">
        Autorizar Liberação
      </button>
    </div>
  </div>

  <vue-modality
    class="tpAmb"
    ref="tipoAmbulancia"
    title="Novo tipo de Ambulância"
    centered
    width="28%"
    ok-title="Salvar"
    hide-cancel
    @ok="changeAmbulanceType"
  >
    <div class="text-center">
      <div
        v-for="option in selects.TipoAmbulancia"
        :key="option.id"
        class="form-check form-check-inline"
      >
        <input
          class="form-check-input"
          type="radio"
          name="tpAmbulaNew"
          :value="option"
          v-model="tipoAmbulanciaSelecionada"
        />
        <label class="form-check-label">{{ option.tipo }}</label>
      </div>
    </div>
  </vue-modality>
</template>

<script setup>
import { onMounted, computed, ref } from "vue";
import { useBaseStore } from "@/stores/base";
import Titulo from "../../layout/Titulo.vue";
import axios from "@/axios/axios-api";

const baseStore = useBaseStore();

onMounted(() => {
  baseStore.getOpcao("UnidadesExecutantes");
});

const unidadeSelecionada = ref(
  props.item.regulacao[0]?.unidade_executante || null
);
const tipoAmbulanciaSelecionada = ref(props.item.tipo_ambulancia);
const tipoUrgenciaSelecionada = ref(props.item.tipo_urgencia.id);
const props = defineProps(["item"]);
const selects = computed(() => baseStore.selects);
const emit = defineEmits(["close"]);

const openModal = () => {
  tipoAmbulancia.value.open();
};

const tipoAmbulancia = ref(null);

const changeAmbulanceType = async (payload) => {
  baseStore.loading = true;
  baseStore.error = null;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const dados = {
    idSolicitacao: props.item.id,
    tipoAmbulancia: tipoAmbulanciaSelecionada.value.id,
  };

  try {
    const resp = await axios.post("regulacao/setTipoAmbulancia", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      baseStore.error = {
        status: true,
        msg: `Tipo de Ambulância alterado com sucesso!`,
      };
      props.item.tipo_ambulancia = {
        id: tipoAmbulanciaSelecionada.value.id,
        tipo: tipoAmbulanciaSelecionada.value.tipo,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
    };
  }
  tipoAmbulancia.value.hide();
};

const changeUnidadeExecutante = async () => {
  baseStore.loading = true;
  baseStore.error = null;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const dados = {
    idSolicitacao: props.item.id,
    cnesExecutante: unidadeSelecionada.value.COD_UB,
  };

  try {
    const resp = await axios.post(
      "regulacao/setUnidadeExecutante",
      dados,
      config
    );

    baseStore.loading = false;
    if (resp.data.success) {
      baseStore.error = {
        status: true,
        msg: `Solicitação registrada com sucesso!`,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
    };
  }

  if (props.item.regulacao && props.item.regulacao[0]) {
    props.item.regulacao[0].unidade_executante = {
      NOME_FANTA: unidadeSelecionada.value.NOME_FANTA,
    };
  }
};

const changeTipoUrgencia = async (payload) => {
  baseStore.loading = true;
  baseStore.error = null;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const dados = {
    idSolicitacao: props.item.id,
    tipoUrgencia: tipoUrgenciaSelecionada.value,
  };

  try {
    const resp = await axios.post("regulacao/setTipoUrgencia", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      baseStore.error = {
        status: true,
        msg: `Tipo de Urgência alterado com sucesso!`,
      };
      props.item.tipo_urgencia = {
        id: tipoUrgenciaSelecionada.value.id,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
    };
  }
};

const autorizarLiberacao = async (payload) => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };
  const dados = {
    idSolicitacao: props.item.id,
  };
  try {
    const resp = await axios.post("regulacao/setRegulacao", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      baseStore.error = {
        status: true,
        msg: `Solicitação registrada com sucesso!`,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
    };
  }
  emit("close");
};

// adicionar confirmação
const setEmRegulacao = async () => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };
  const dados = {
    idSolicitacao: props.item.id,
  };
  try {
    const resp = await axios.post("regulacao/setEmRegulacao", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      baseStore.error = {
        status: true,
        msg: `Solicitação cancelada com sucesso!`,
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
  emit("close");
};

const setCancelar = async () => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };
  const dados = {
    idSolicitacao: props.item.id,
  };
  try {
    const resp = await axios.post("solicitacao/setCancelar", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      baseStore.error = {
        status: true,
        msg: `Solicitação cancelada com sucesso!`,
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
  emit("close");
};
</script>

<style>
.tpAmb .vue-modality-dialog {
  max-height: 20vh;
  /* text-align: center; */
}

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