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
        <strong>Data Solicitação: </strong
        >{{ formattedDate(props.item.dhSolicitacao) }}
      </div>

      <div class="col">
        <span
          ><strong>Telefone de Contato da Unidade: </strong
          >{{ formattedTel(props.item.unidade_solicitante.TELEFONE) }}</span
        >
      </div>
    </div>
    <div class="row">
      <div class="col">
        <span
          ><strong>Profissional Solicitante: </strong
          >{{ props.item.nomeProfissional }}</span
        >
      </div>

      <div class="col">
        <span
          ><strong>Telefone de Contato: </strong
          >{{ props.item.telefoneProfissional }}</span
        >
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
  <div class="box-dadosSol">
    <div class="row mb-3">
      <div class="col-6">
        <span
          ><strong>Nome do Paciente: </strong
          >{{ props.item.paciente.nome }}</span
        >
      </div>
      <div v-if="!props.item.paciente.iddMeses" class="col-2">
        <span
          ><strong>Idade: </strong>{{ props.item.paciente.idade }} anos</span
        >
      </div>
      <div v-else class="col-2">
        <span
          ><strong>Idade: </strong
          >{{ props.item.paciente.iddMeses }} meses</span
        >
      </div>
      <div class="col-2">
        <span><strong>CPF: </strong>{{ props.item.paciente.cpfPaciente }}</span>
      </div>
      <div class="col-2">
        <span><strong>Sexo: </strong></span>
        <span v-if="props.item.paciente.sexo == '1'">Masculino</span>
        <span v-else-if="props.item.paciente.sexo == '2'">Feminino</span>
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
  <div>
    <strong>Classificação de Risco:</strong>  {{
      props.item.classificacaoRisco
    }}
  </div>
  <div><strong>CID Diagnóstico:</strong> {{ props.item.cid10 }}</div>
  <div>
    <strong> Teste de antígeno para COVID: </strong>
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
  <template v-if="props.item.observacao">
    {{ props.item.observacao }}
  </template>
  <template v-else> SEM OBSERVAÇÕES </template>
  <div class="mt-5">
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
      <tr v-for="item in regulacaoStore.historicoRecusa" :key="item.id">
        <td>{{ item.unidadeAlterada }}</td>
        <td>{{ item.medicoRegulador }}</td>
        <td>{{ item.dhAlteracao }}</td>
        <td>{{ item.outrosMotivos }}</td>
      </tr>
    </tbody>
  </table>

  <div class="row">
    <div class="col">
      <strong>Unidade de Destino: </strong>
      <span>
        <span v-if="!props.item.regulacao?.unidade_executante.NOME_FANTA"
          >Sem unidade selecionada</span
        >
        <span v-else>{{
          props.item.regulacao?.unidade_executante.NOME_FANTA
        }}</span>
      </span>
      <button
        style="margin: 0 0 0 20px"
        class="btn btn-primary"
        @click="openModalAterarExec"
      >
        Alterar
      </button>
    </div>
  </div>
  <!-- <div class="row mt-3">
    <div class="col-8 text-end">
      <span>{{props.item.regulacao.unidade_executante.NOME_FANTA}}</span></div>
    <div class="col-1">
      <button class="btn btn-primary" @click="changeUnidadeExecutante" :disabled="!unidadeSelecionada"> 
      <button class="btn btn-primary" @click="openModalAterarExec" :disabled="!unidadeSelecionada">
        Alterar
      </button>
    </div>
  </div> -->

  <div class="alert alert-warning mt-4">
    <div class="text-center mb-2">
      <span v-if="props.item.regulacao?.definicaoRegulador"
        ><strong> Definição da Regulação </strong></span
      >
      <span v-else><strong> Não há definição da regulação </strong></span>
    </div>

    <div>
      <span v-if="props.item.regulacao?.definicaoRegulador">
        <strong
          >{{ props.item.regulacao.medicoRegulador }} -
          {{ formattedDate(props.item.regulacao.dhDefinicao) }}</strong
        ><br />{{ props.item.regulacao.definicaoRegulador }}
      </span>
    </div>
  </div>

  <!-- Essa textarea vai pra dentro do modal Alterar Unidade Destino -->
  <!-- <div>
    <textarea class="form-control" name="" id="" v-model="justDefRegulador" rows="4"></textarea>
  </div>
  <div class="d-grid d-md-flex justify-content-md-end my-2">
    <button class="btn btn-primary" @click="salvaDefinicaoRegulador">Salvar</button>
  </div> -->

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

  <table class="table table-bordered text-center mb-4">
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
      <tr
        v-for="(item, index) in regulacaoStore.QtdRegulacaoUnidExec"
        :key="index"
      >
        <td colspan="3">{{ item.unidade }}</td>
        <td colspan="1">{{ item.hoje }}</td>
        <td colspan="1">{{ item.twoHours }}</td>
        <td colspan="1">{{ item.thirtyMinutes }}</td>
      </tr>
    </tbody>
  </table>

  <div class="col-md-12">
    <div
      v-if="
        props.item.regulacao?.unidade_executante.NOME_FANTA &&
        !props.item.regulacao.regulacao_final
      "
      class="d-grid gap-2 d-md-flex justify-content-md-end"
    >
      <button
        class="btn btn-primary me-md-1"
        @click="temDestinoFinal = !temDestinoFinal"
      >
        Adicionar Destino Final
      </button>
    </div>
    <hr />
  </div>

  <template
    v-if="
      (props.item.regulacao?.unidade_executante.NOME_FANTA &&
        temDestinoFinal) ||
      (props.item.regulacao && props.item.regulacao.regulacao_final)
    "
  >
    <div>
      <span><strong>Unidade de Destino Final: </strong></span>
      <span v-if="props.item.regulacao?.regulacao_final">{{
        props.item.regulacao?.regulacao_final.cnesExecutanteFinal
      }}</span>
      <span v-else>Não há destino final cadastrado</span>
      <button
        class="btn btn-primary mb-3"
        style="margin-left: 16px !important"
        @click="openModalAterarExecFinal"
      >
        Alterar
      </button>
      <div class="mb-2">
        <small style="color: red"
          ><strong
            >(Somente preencher se houver segunda unidade.)</strong
          ></small
        >
      </div>
      <div class="alert alert-warning py-2">
        <div class="row text-center mb-1">
          <div class="col-md-6">
            <span><strong> Definição da Regulação </strong></span>
          </div>
          <div class="col-md-6">
            <span v-if="props.item.regulacao.regulacao_final">{{
              props.item.regulacao.regulacao_final.definicaoReguladorFinal
            }}</span>
            <span v-else>Não há definição da regulação</span>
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
        <textarea
          class="form-control"
          rows="4"
          v-model="justDefReguladorFinal"
        ></textarea>
        <!-- v-model="props.item.regulacao.regulacao_final.definicaoReguladorFinal" ???? -->
      </div>
    </div>
    <div class="row mb-5">
      <div class="col-md-2">
        <span><strong>Tipo de Urgência: (Destino Final)</strong></span>
      </div>

      <div class="col-md-4">
        <select class="form-select" v-model="tipoUrgenciaFinalSelecionada">
          <option value="0" selected disabled>Selecione</option>
          <option
            v-for="item in selects.TipoUrgencia"
            :key="item.id"
            :value="item.id"
          >
            {{ item.descricao }}
          </option>
        </select>
      </div>
      <div class="col-md-6">
        <div class="d-grid gap-2 d-md-flex justify-content-md-end">
          <!-- <span><strong>Salvar regulação final:</strong></span> -->
          <button
            class="btn btn-primary me-md-1"
            @click="salvaDefinicaoReguladorFinal"
          >
            Salvar
          </button>
        </div>
      </div>
      <pre
        >{{ props.item.regulacao.regulacao_final }}
  </pre
      >
      <!-- <div class="col-md-6">
        <div class="d-grid gap-2 d-md-flex justify-content-md-end">
          <span><strong>Alterar DATA e HORA da regulação:</strong></span>
          <button class="btn btn-primary me-md-1">Alterar</button>
        </div>
      </div> -->
    </div>
  </template>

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
      <button class="btn btn-danger me-md-1" @click="openModalCancelar">
        Cancelar Solicitação
      </button>
      <button
        class="btn btn-primary"
        @click="autorizarLiberacao"
        :disabled="
          !props.item.regulacao?.unidade_executante && !unidadeSelecionada
        "
      >
        Autorizar Liberação
      </button>
    </div>
  </div>

  <vue-modality
    class="tpAmb"
    ref="tipoAmbulancia"
    title="Novo tipo de Ambulância"
    centered
    width="48%"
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

  <vue-modality
    class="cancelarSolicitacao"
    ref="cancelarSol"
    title="Cancelar Solicitação"
    hide-cancel
    centered
    width="38%"
    ok-title="Confirmar"
    @ok="setCancelar"
  >
    <div class="mb-2">
      <span>Motivo</span>
    </div>
    <div class="text-center">
      <textarea
        name="motivo"
        class="form-control"
        v-model="motivoCancelamento"
        rows="5"
      ></textarea>
    </div>
  </vue-modality>

  <vue-modality
    class="AlterarUnidadeExecutanteFinal"
    :class="{ regulacao: props.item.regulacao }"
    ref="alterarUnidadeExecFinal"
    title="Dados Unidade Executante"
    centered
    width="40%"
    @hide="clearUnidadeSelecionada()"
    hide-cancel
    ok-title="Salvar"
    @ok="closeModalDestinoFinal"
    @unidadeExecFinal="unidadeSelecionadaFinal"
  >
    <div class="row">
      <div class="col-2">
        <strong>Unidade Executante: </strong>
      </div>
      <div class="col">
        <vue3-basic-autocomplete
          input-class="form-control"
          v-model="unidadeSelecionadaFinal"
          placeholder="A definir"
          :options="selects.UnidadesExecutantes"
          trackby="NOME_FANTA"
          none-find="sem resultados"
          :minlength="3"
          clear-btn
          list-max-height="190"
        />
      </div>
    </div>
    <div class="row mt-4 mb-4">
      <div class="col">
        <strong>AP: </strong>{{ unidadeSelecionadaFinal?.DIST_SANIT }}
      </div>
      <div class="col">
        <strong>CNES: </strong> {{ unidadeSelecionadaFinal?.COD_UB }}
      </div>
      <div class="col">
        <strong>Telefone: </strong> {{ unidadeSelecionadaFinal?.TELEFONE }}
      </div>
    </div>
  </vue-modality>

  <vue-modality
    class="AlterarUnidadeExecutante"
    :class="{ regulacao: props.item.regulacao }"
    ref="AlterarUnidadeExec"
    title="Dados Unidade Executante"
    centered
    width="40%"
    hide-footer
  >
    <div class="row">
      <div class="col-2">
        <strong>Unidade Executante: </strong>
      </div>
      <div class="col">
        <vue3-basic-autocomplete
          input-class="form-control"
          v-model="unidadeSelecionada"
          placeholder="A definir"
          :options="selects.UnidadesExecutantes"
          trackby="NOME_FANTA"
          none-find="sem resultados"
          :minlength="3"
          clear-btn
          list-max-height="190"
        />
      </div>
    </div>
    <div class="row mt-4 mb-4">
      <div class="col">
        <strong>AP: </strong>{{ unidadeSelecionada?.DIST_SANIT }}
      </div>
      <div class="col">
        <strong>CNES: </strong> {{ unidadeSelecionada?.COD_UB }}
      </div>
      <div class="col">
        <strong>Telefone: </strong> {{ unidadeSelecionada?.TELEFONE }}
      </div>
    </div>
    <div>
      <label class="mb-3" for="justDefRegulador"
        ><strong> Justificativa Regulador </strong></label
      >
      <textarea
        class="form-control"
        v-model="justDefRegulador"
        rows="4"
        :disabled="!unidadeSelecionada"
      ></textarea>
    </div>
    <template v-if="props.item.regulacao">
      <div class="row" style="margin-top: 20px">
        <div class="col-4">
          <strong>Motivo da Recusa / Alteração: </strong>
        </div>
        <div class="col-4">
          <select
            v-model="idMotivo"
            class="form-select"
            :disabled="!unidadeSelecionada"
          >
            <option value="0" selected>Selecione</option>
            <option
              v-for="item in selects.OpcaoRecusa"
              :key="item.id"
              :value="item.id"
            >
              {{ item.descricao }}
            </option>
          </select>
        </div>
      </div>
      <div class="row" style="margin-top: 20px">
        <strong>Outros Motivos:</strong>
        <textarea
          class="form-control"
          rows="5"
          v-model="outrosMotivosRecusa"
          :disabled="!unidadeSelecionada"
        ></textarea>
      </div>
    </template>
    <footer>
      <div class="row">
        <button class="btn btn-primary" @click="changeUnidadeExecutante">
          Salvar
        </button>
      </div>
    </footer>
  </vue-modality>
</template>

<script setup>
import { onMounted, computed, ref } from "vue";
import { useBaseStore } from "@/stores/base";
import Titulo from "../../layout/Titulo.vue";
import axios from "@/axios/axios-api";
import { useRegulacaoStore } from "@/stores/regulacao";

const regulacaoStore = useRegulacaoStore();
const baseStore = useBaseStore();

const motivoCancelamento = ref(null);
const tipoAmbulancia = ref(null);
const cancelarSol = ref(null);
const justDefRegulador = ref(null);
const justDefReguladorFinal = ref(null);
const AlterarUnidadeExec = ref(null);
const alterarUnidadeExecFinal = ref(null);
const idMotivo = ref(null);
const outrosMotivosRecusa = ref(null);
const tipoAmbulanciaSelecionada = ref(props.item.tipo_ambulancia);
const tipoUrgenciaSelecionada = ref(props.item.tipo_urgencia.id);
const tipoUrgenciaFinalSelecionada = ref(
  props.item.regulacao?.regulacao_final.tipoUrgenciaFinal || 0
);
const props = defineProps(["item"]);
const selects = computed(() => baseStore.selects);
const store = computed(() => regulacaoStore.regulacao);
const temDestinoFinal = ref(false);
const emit = defineEmits(["close", "unidadeExecFinal"]);

onMounted(() => {
  baseStore.getOpcao("OpcaoRecusa");
  regulacaoStore.getQtdRegulacaoUnidExec(props.item.tipo_urgencia.id);
  baseStore.getOpcao("UnidadesExecutantes");
  regulacaoStore.getHistoricoAlteracao(props.item.id);
});

const formattedTel = (num) => {
  if (num.length === 9) {
    return num.slice(0, 5) + "-" + num.slice(5);
  } else if (num.length === 8) {
    return num.slice(0, 4) + "-" + num.slice(4);
  }
  return num; // Return as is if it doesn't match expected lengths
};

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

const unidadeSelecionada = ref(
  props.item.regulacao?.unidade_executante || null
);

const unidadeSelecionadaFinal = ref(
  props.item.regulacao?.regulacao_final.cnesExecutanteFinal || null
);

const openModal = () => {
  tipoAmbulancia.value.open();
};

const openModalCancelar = () => {
  cancelarSol.value.open();
};

const openModalAterarExec = () => {
  AlterarUnidadeExec.value.open();
};
const openModalAterarExecFinal = () => {
  alterarUnidadeExecFinal.value.open();
};

const salvaDefinicaoReguladorFinal = async () => {
  let config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  let dados = {
    definicaoReguladorFinal: justDefReguladorFinal.value,
    cnesExecutanteFinal: unidadeSelecionadaFinal.value.COD_UB,
    idSolicitacao: props.item.id,
    tipoUrgenciaFinal: tipoUrgenciaFinalSelecionada.value,
  };

  try {
    let resp = await axios.post("regulacao/setRegulacaoFinal", dados, config);
    props.item.regulacao = resp.data.content.regulacao;
    justDefReguladorFinal.value = "";

    if (resp.data.success) {
      emit("close");
      regulacaoStore.getLista("Lista");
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
};
const changeAmbulanceType = async () => {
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

const clearUnidadeSelecionada = () => {
  if (!unidadeSelecionada) unidadeSelecionada.value = "";
  idMotivo.value = "";
  outrosMotivosRecusa.value = "";
};

// melhorar isso
const changeUnidadeExecutante = async () => {
  baseStore.loading = true;
  baseStore.error = null;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  if (unidadeSelecionada) {
    const dados = {
      idSolicitacao: props.item.id,
      cnesExecutante: unidadeSelecionada.value.COD_UB,
      justificativa: justDefRegulador.value,
      idMotivo: idMotivo.value,
      outrosMotivos: outrosMotivosRecusa.value,
    };

    try {
      const resp = await axios.post(
        "regulacao/setUnidadeExecutante",
        dados,
        config
      );

      baseStore.loading = false;
      if (resp.data.success && unidadeSelecionada.value.COD_UB) {
        props.item.regulacao = resp.data.content;

        baseStore.error = {
          status: true,
          msg: `Solicitação registrada com sucesso!`,
        };
        regulacaoStore.getHistoricoAlteracao(props.item.id);
        AlterarUnidadeExec.value.hide();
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
  } else {
    console.log("teste");
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
    };
  }

  if (props.item.regulacao && props.item.regulacao) {
    props.item.regulacao.unidade_executante = {
      NOME_FANTA: unidadeSelecionada.value.NOME_FANTA,
    };
  }
};

const closeModalDestinoFinal = () => {
  emit("unidadeExecFinal");
  alterarUnidadeExecFinal.value.hide();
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
      console.log(tipoUrgenciaSelecionada.value.id);
      regulacaoStore.getQtdRegulacaoUnidExec(tipoUrgenciaSelecionada.value);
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
      emit("close");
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
  // baseStore.desbloquearSolicitacao(props.item.id)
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
      emit("close");
      // baseStore.desbloquearSolicitacao(props.item.id)
      baseStore.error = {
        status: true,
        msg: `Solicitação regulada com sucesso!`,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar a regulação (${e.message})`,
    };
  }
  // emit("close");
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
    justificativa: motivoCancelamento.value,
  };
  try {
    const resp = await axios.post("solicitacao/setCancelar", dados, config);
    baseStore.loading = false;
    regulacaoStore.desbloquearSolicitacao(props.item.id);
    if (resp.data.success) {
      emit("close");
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
};
</script>

<style>
.tpAmb .vue-modality-dialog {
  max-height: 20vh;
}

.cancelarSolicitacao .vue-modality-dialog {
  max-height: 30vh;
}

.AlterarUnidadeExecutanteFinal .vue-modality-dialog {
  max-height: 30vh;
}

.alterarUnidadeExecFinal .vue-modality-dialog {
  max-height: 38vh;
}

.AlterarUnidadeExecutante.regulacao .vue-modality-dialog {
  max-height: 61vh;
}

.AlterarUnidadeExecutante .vue-modality-dialog footer {
  bottom: 0;
  position: absolute;
  padding: 10px 0 10px;
  right: 4%;
}

.box-sol {
  max-width: 89%;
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
</style>