<template>
  <div>
    <div class="container">
      <!-- Alterar depois color h5 -->
      <h5 class="mb-4"><strong>Dados da Solicitação</strong></h5>

      <div class="row mb-3">
        <div class="col-md-3">
          <strong>Data da Solicitação:</strong> {{ formatDate }}
        </div>
        <div class="col-md-3">
          <strong>Hora da Solicitação:</strong> {{ formatTime }}
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-11">
          <strong>Unidade:</strong>
          {{ props.item.unidade_solicitante.NOME_FANTA }}
        </div>
        <div class="col-md-1">
          <strong>AP:</strong>

          {{ props.item.unidade_solicitante.DIST_SANIT }}
        </div>
      </div>
      <div v-if="props.item.statusSolicitacao != 2" class="row mb-3">
        <div class="col">
          <strong>Unidade de Destino: </strong>
          {{ props.item.regulacao.unidade_executante.NOME_FANTA }}
        </div>
      </div>

      <div class="row mb-4">
        <div class="col-md-7">
          <strong>Profissional Solicitante:</strong>
          {{ props.item.nomeProfissional }}
        </div>
        <div class="col-md-3">
          <strong>Código do Conselho:</strong>
          {{ props.item.conselhoProfissional }}
        </div>
        <div class="col-md-2">
          <strong>Tel:</strong>
          {{ formatPhoneNumber(props.item.telefoneProfissional) }}
        </div>
      </div>

      <hr class="mb-4" />

      <h5 class="mb-4"><strong>Dados do Paciente</strong></h5>
      <div class="row mb-3">
        <div class="col-md-6">
          <strong>Nome do Paciente:</strong> {{ props.item.paciente.nome }}
        </div>
        <div class="col">
          <strong>CPF:</strong>
          <span v-if="props.item.paciente.cpfPaciente != null">
            {{ formatCPF(props.item.paciente.cpfPaciente) }}
          </span>
          <span v-else>
            {{ props.item.paciente.justificativa }}
          </span>
        </div>
        <div v-if="props.item.paciente.idade" class="col">
          <strong>Idade:</strong> {{ props.item.paciente.idade }} Anos
        </div>
        <div v-else-if="props.item.paciente.iddMeses == '0'" class="col">
          <strong>Idade:</strong> Menos de 1 Mês
        </div>
        <div v-else class="col">
          <strong>Idade:</strong> {{ props.item.paciente.idade }} Meses
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-6">
          <strong>Idade Gestacional:</strong> > 35 semanas
        </div>
        <div class="col">
          <strong>Classificação de risco:</strong>
          {{ props.item.classificacaoRisco }}
        </div>
        <div class="col">
          <strong>Tipo de Urgência:</strong> {{ props.item.tipoUrgencia }}
        </div>
      </div>
      <div class="row mb-3">
        <div class="col-md-12">
          <strong>CID Diagnostico:</strong> {{ props.item.cid10 }}
        </div>
      </div>

      <hr />


      <template v-if="props.item.statusSolicitacao == 2">
        <div class="row mb-3">
          <div class="col-md-3">
            <strong>Tipo de Ambulância: </strong>{{ props.item.tipo_ambulancia.tipo }}
          </div>
          <div class="col-md-3">
            <button class="btn btn-primary me-md-1" @click="openModal">
              Alterar
            </button>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col-md-2">
            <strong>Número da Frota: </strong>
          </div>
          <div class="col-md-3">
            <!-- getListaAmbulancia/Equipe -->
            <select class="form-select" id="slcFrota" v-model="frotaAmbulancia" @change="buscaEquipe">
              <option value="0" disabled selected>
                Selecione o número da Frota
              </option>
              <option v-for="item in disparoStore.selects['frota']" :key="item.id" :value="item.id">
                {{ item.frota }}
              </option>
            </select>
          </div>
          <div class="col-md-1" v-if="disparoStore.loadingFrota">
            <div class="spinner-border text-secondary" role="status"></div>
          </div>
        </div>

        <!-- v-if com table equipe ? -->

        <div class="row" v-if="
          (disparoStore.equipe.lenght > 0 ||
            disparoStore.equipe.equipe?.profissional.length > 0)
        ">
          <div class="col">
            <table class="table stacked">
              <thead>
                <tr>
                  <th olspan="2" style="text-align: center">
                    <h3>Dados da Ambulancia</h3>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Telefone</strong>
                  </td>
                  <td>{{ disparoStore.equipe.equipe?.telefone }}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Empresa</strong>
                  </td>
                  <td>{{ disparoStore.equipe.empresa }}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Base</strong>
                  </td>
                  <td>{{ disparoStore.equipe.equipe?.base.sigla }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="col">
            <table class="table stacked">
              <thead>
                <tr>
                  <th colspan="2" style="text-align: center">
                    <h3>Dados da Equipe</h3>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in disparoStore.equipe.equipe
                  ?.profissional" :key="index">
                  <td>
                    <strong>{{ item.cargo }}</strong>
                  </td>
                  <td>
                    {{ item.nome }}<br /><small>Telefone: {{ item.telefone }}</small>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col">
            <strong>Unidade de Destino: </strong>
            {{ props.item.regulacao.unidade_executante.NOME_FANTA }}
          </div>
        </div>

        <div class="row mb-3">
          <div class="col-md-5">
            <strong>Tempo estimado para a chegada à unidade solicitante: </strong>
          </div>
          <div class="col-2">
            <div class="input-tempo-estimado input-group">
              <input type="text" class="form-control" id="etaSolicitante" v-model="tempoEstimado" />
              <div class="input-group-append">
                <span class="input-group-text" id="minEtaSolicitante">min</span>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <strong>Alterar DATA e HORA de Liberação?</strong>
          </div>
          <div class="col-md-1">
            <button class="btn btn-primary" @click="openModalAlterarDataHora">
              Alterar
            </button>
          </div>
        </div>
      </template>
      <template v-else>
        <h5 class="mb-4"><strong>Dados da Liberação</strong></h5>
        <div class="row mb-3">
          <div class="col-md-3">
            <strong>Data da Liberação:</strong> {{ formatDate }}
          </div>
          <div class="col-md-3">
            <strong>Hora da Liberação:</strong> {{ formatTime }}
          </div>
        </div>
        <div class="row mb-3">
          <div class="col-md-3">
            <strong>Ambulância:</strong>{{ props.item.regulacao.disparo.equipe.ambulancia.tipo }}
          </div>
          <div class="col-md-3">
            <strong>Motorista:</strong> {{ formatTime }}
          </div>
          <div class="col-md-3">
            <strong>Telefone Motorista:</strong> {{ formatTime }}
          </div>
        </div>
        <div class="row mb-3">
          <div class="col-md-3">
            <strong>Disparador:</strong>
            <!-- {{ props.item.regulacao.disparo }} -->
          </div>
        </div>
      </template>



      <hr />

      <div class="box-hora confirmado">
        <h5 class="mb-3"><strong>Chegada a Solicitante</strong></h5>
        <div class="row mb-3">
          <div class="col-md-3 mb-3">
            <label class="form-label">Data da Chegada:</label>
            <input type="date" id="dtChdSol" class="form-control" value="04/07/2024">
          </div>
          <div class="col-md-3">
            <label class="form-label">Hora da Chegada:</label>
            <input type="time" id="hrChdSol" class="form-control" value="14:47:17">
          </div>
        </div>
        <div class="row">
          <div class="col-md-3">
            <label class="form-label">Confirma chegada à Solicitante? </label>
          </div>
          <div class="col-md-3">
            <button class="btn btn-success">Confirmar</button>
          </div>
        </div>
      </div>

      <div class="box-hora nao-confirmado">
        <h5 class="mb-3"><strong>Saída da Solicitante</strong></h5>
        <div class="row mb-3">
          <div class="col-md-3 mb-3">
            <label class="form-label">Data da Chegada:</label>
            <input type="date" id="dtChdSol" class="form-control" value="04/07/2024">
          </div>
          <div class="col-md-3">
            <label class="form-label">Hora da Chegada:</label>
            <input type="time" id="hrChdSol" class="form-control">
          </div>
        </div>
        <div class="row">
          <div class="col-md-3">
            <label class="form-label">Confirma chegada à solicitante? </label>
          </div>
          <div class="col-md-3">
            <button class="btn btn-success">Confirmar</button>
          </div>
        </div>
        <div class="row">
          <div class="col-md-3">
            <label class="form-label">Distância Estimada: </label>
          </div>
          <div class="col-md-3">
            <label class="form-label">Hora estimada de chegada: </label>
          </div>
        </div>
      </div>

      <div class="box-hora nao-confirmado">
        <h5 class="mb-3"><strong>Chegada ao Destino</strong></h5>
        <div class="row mb-3">
          <div class="col-md-3 mb-3">
            <label class="form-label">Data da Saída:</label>
            <input type="text" id="dtChdSol" class="form-control" value="04/07/2024">
          </div>
          <div class="col-md-3">
            <label class="form-label">Hora da Saída:</label>
            <input type="time" id="hrChdSol" class="form-control" value="14:47:17">
          </div>
        </div>
        <div class="row">
          <div class="col-md-3">
            <label class="form-label">Confirma saída da solicitante? </label>
          </div>
          <div class="col-md-3">
            <button class="btn btn-success">Confirmar</button>
          </div>
        </div>
      </div>

      <div class="box-hora nao-confirmado">
        <h5 class="mb-3"><strong>Saída ao Destino</strong></h5>
        <div class="row mb-3">
          <div class="col-md-3 mb-3">
            <label class="form-label">Data da Saída:</label>
            <input type="text" id="dtChdSol" class="form-control" value="04/07/2024">
          </div>
          <div class="col-md-3">
            <label class="form-label">Hora da Saída:</label>
            <input type="time" id="hrChdSol" class="form-control" value="14:47:17">
          </div>
        </div>
        <div class="row">
          <div class="col-md-3">
            <label class="form-label">Confirma saída do destino? </label>
          </div>
          <div class="col-md-3">
            <button class="btn btn-success">Confirmar</button>
          </div>
        </div>
      </div>

      <hr />



      <div class="d-flex justify-content-between">
        <button class="btn btn-danger" @click="openModalCancelar">
          Cancelar Solicitação
        </button>
        <button v-if="props.item.statusSolicitacao == 1 || props.item.statusSolicitacao == 8" class="btn btn-primary"
          @click="setDisparo">
          Autorizar Liberação
        </button>
      </div>
    </div>
  </div>
  <vue-modality class="tpAmb" ref="tipoAmbulancia" title="Novo tipo de Ambulância" centered width="28%"
    ok-title="Salvar" hide-cancel @ok="changeAmbulanceType">
    <div class="text-center">
      <div v-for="option in selects.TipoAmbulancia" :key="option.id" class="form-check form-check-inline">
        <input class="form-check-input" type="radio" name="tpAmbulaNew" :value="option"
          v-model="tipoAmbulanciaSelecionada" />
        <label class="form-check-label">{{ option.tipo }}</label>
      </div>
    </div>
  </vue-modality>

  <vue-modality ref="alterarDataHora" title="Alterar Data e Hora de liberação?" centered width="28%" ok-title="Salvar"
    @ok="closeModalAltDhLiberacao()">
    <div class="row">
      <div class="col-auto">
        <strong>Data:</strong>
      </div>
      <div class="col-3">
        <input type="text" class="form-control" v-model="dataLiberacao" />
      </div>
      <div class="col-auto">
        <strong>Hora:</strong>
      </div>
      <div class="col-3">
        <input type="text" class="form-control" v-model="horaLiberacao" />
      </div>
    </div>
    <div class="text-center"></div>
  </vue-modality>

  <vue-modality class="cancelarSolicitacao" ref="cancelarSol" title="Cancelar Solicitação" hide-cancel centered
    width="38%" ok-title="Confirmar" @ok="setCancelar">
    <div class="mb-2">
      <span>Motivo</span>
    </div>
    <div class="text-center">
      <textarea name="motivo" class="form-control" v-model="motivoCancelamento" rows="5"></textarea>
    </div>
  </vue-modality>

</template>

<script setup>
import { ref, computed } from "vue";
import { useBaseStore } from "@/stores/base";
import { useDisparoStore } from "@/stores/disparo";
import axios from "@/axios/axios-api";
import { onMounted } from "vue";
import moment from "moment/moment";
import temposDisparo from "@/components/autorizarLiberacao/Tempos.vue"
const baseStore = useBaseStore();
const disparoStore = useDisparoStore();
const selects = computed(() => baseStore.selects);

const props = defineProps(["item"]);
const emit = defineEmits(["close"]);

const motivoCancelamento = ref(null);
const cancelarSol = ref(null);
const tipoAmbulancia = ref(null);
const alterarDataHora = ref(null);
const frotaAmbulancia = ref(null);
const tempoEstimado = ref(null);
const dataLiberacao = ref(null);
const horaLiberacao = ref(null);

const tipoAmbulanciaSelecionada = ref(props.item.tipo_ambulancia);

const formatTime = computed(() => {
  const time = new Date(props.item.dhSolicitacao);
  return time.toLocaleTimeString();
});

const formatDate = computed(() => {
  const date = new Date(props.item.dhSolicitacao);
  return date.toLocaleDateString();
});

onMounted(() => {
  disparoStore.getFrota(props.item.tipo_ambulancia.id);
  let permitido = disparoStore.statusPermitido.filter((item) => {
    return item == props.item.statusSolicitacao;
  });
  if (permitido) {
    console.log(props.item);
    disparoStore.equipe = { equipe: props.item.regulacao.disparo?.equipe };
    frotaAmbulancia.value = disparoStore.equipe.equipe?.ambulancia.id;
    disparoStore.equipe.empresa = disparoStore.equipe.equipe?.ambulancia.empresa;
  } else {
    frotaAmbulancia.value = 0;
  }
});

const buscaEquipe = async () => {
  disparoStore.getEquipe(frotaAmbulancia.value);
};

const setDisparo = async () => {
  baseStore.loading = true;
  baseStore.error = null;
  let dhLiberacao;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };
  if (dataLiberacao.value == null && horaLiberacao.value == null) {
    dhLiberacao = 0;
  } else {
    dhLiberacao = dataLiberacao.value + " " + horaLiberacao.value;
  }
  const dados = {
    idRegulacao: props.item.regulacao.id,
    idEquipe: frotaAmbulancia.value,
    tempoEstimado: tempoEstimado.value,
    dhLiberacao: dhLiberacao,
  };
  try {
    const resp = await axios.post("disparo/setDisparo", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      emit("close");
      baseStore.error = {
        status: true,
        msg: `Solicitação Disparada com sucesso!`,
      };
    } else {
      baseStore.error = { status: false, msg: resp.data.content };
    }
  } catch (e) {
    baseStore.loading = false;
    baseStore.error = {
      status: false,
      msg: `Ocorreu um erro ao realizar o disparo (${e.message})`,
    };
  }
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
    emit("close");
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
      disparoStore.getFrota(tipoAmbulanciaSelecionada.value.id);
      frotaAmbulancia.value = 0;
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

const openModal = () => {
  tipoAmbulancia.value.open();
};
const closeModalAltDhLiberacao = () => {
  dataLiberacao.value = "";
  horaLiberacao.value = "";
  // alterarDataHora.value.hide()
};
const openModalAlterarDataHora = () => {
  moment().locale("pt-br");
  dataLiberacao.value = moment().format("DD/MM/YYYY");
  horaLiberacao.value = moment().format("HH:mm:ss");
  alterarDataHora.value.open();
};

const openModalCancelar = () => {
  cancelarSol.value.open();
};

const formatPhoneNumber = (phoneNumber) => {
  return phoneNumber
    .replace(/\D/g, "")
    .replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
};

const formatCAP = (cap) => {
  return cap.replace(/\D/g, "").replace(/^(\d{1})(\d{1})$/, "$1.$2");
};

const formatCPF = (cpf) => {
  return cpf
    .replace(/\D/g, "")
    .replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
};
</script>

<style>
h2 {
  text-align: left;
  margin-bottom: 20px;
}

.box-hora {
  padding: 10px 0px 10px 15px;
  margin: 15px 0 25px 6px;
  border-radius: 5px;
}

.confirmado {
  -webkit-box-shadow: 0px 0px 10px 1px rgba(60, 134, 83, 1);
  -moz-box-shadow: 0px 0px 10px 1px rgba(60, 134, 83, 1);
  box-shadow: 0px 0px 10px 1px rgba(60, 134, 83, 1);
}

.nao-confirmado {
  -webkit-box-shadow: 0px 0px 10px 1px rgba(255, 0, 0, 1);
  -moz-box-shadow: 0px 0px 10px 1px rgba(255, 0, 0, 1);
  box-shadow: 0px 0px 10px 1px rgba(255, 0, 0, 1);
}

.input-tempo-estimado {
  width: 67%;
  left: -37px;
}

.cancelarSolicitacao .vue-modality-dialog {
  max-height: 30vh;
}
</style>
