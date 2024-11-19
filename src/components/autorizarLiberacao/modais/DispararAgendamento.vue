<template>
  <div>
    <div class="container">
      <h5 class="mb-3"><strong>Dados do Paciente</strong></h5>
      <div class="row mb-3">
        <div class="col-md-6">
          <strong>Nome do Paciente:</strong> {{ item.paciente.nome }}
        </div>
        <div v-if="item.paciente.cpfPaciente != ''" class="col">
          <strong>CPF:</strong>
          <span> {{ formatCPF(item.paciente.cpfPaciente) }}aaaa </span>
        </div>
        <div v-else class="col">
          <strong>Justificava CPF: </strong>
          <span>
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

      <template v-if="props.item.idStatus == '2'">
        <div class="row mb-3">
          <div class="col-md-3">
            <strong>Tipo de Ambulância: </strong>{{ item.tipoAmbulancia.tipo }}
          </div>
          <div class="col-md-3">
            <button class="btn btn-primary me-md-1" @click="openModal">
              Alterar
            </button>
          </div>
          <div class="col-md-2">
            <strong>Número da Frota: </strong>
          </div>
          <div class="col-md-3">
            <select
              class="form-select"
              id="slcFrota"
              v-model="frotaAmbulancia"
              @change="buscaEquipe"
              :class="
                vForm.frotaAmbulancia.$error
                  ? 'form-select is-invalid'
                  : 'form-select'
              "
            >
              <option value="0" disabled selected>
                Selecione o número da Frota
              </option>
              <option
                v-for="item in disparoStore.selects['frota']"
                :key="item.id"
                :value="item.id"
              >
                {{ item.frota }}
              </option>
            </select>
          </div>
          <div class="col-md-1" v-if="disparoStore.loadingFrota">
            <div class="spinner-border text-secondary" role="status"></div>
          </div>
        </div>

        <div class="row mb-3"></div>

        <div
          class="row"
          v-if="
            disparoStore.equipe.length > 0 ||
            disparoStore.equipe.equipe?.profissional.length > 0
          "
        >
          <div class="col">
            <table class="table table-autorizar-modal">
              <thead>
                <tr>
                  <th colspan="2">
                    <h3>Dados da Ambulancia</h3>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Telefone</strong></td>
                  <td>{{ disparoStore.equipe.equipe?.telefone }}</td>
                </tr>
                <tr>
                  <td><strong>Empresa</strong></td>
                  <td>{{ disparoStore.equipe.empresa }}</td>
                </tr>
                <tr>
                  <td><strong>Base</strong></td>
                  <td>{{ disparoStore.equipe.equipe?.base.sigla }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="col">
            <table class="table table-autorizar-modal">
              <thead>
                <tr>
                  <th colspan="2">
                    <h3>Dados da Equipe</h3>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in disparoStore.equipe.equipe
                    ?.profissional"
                  :key="index"
                >
                  <td>
                    <strong>{{ item.cargo }}</strong>
                  </td>
                  <td>
                    {{ item.nome }}<br /><small
                      >Telefone: {{ item.telefone }}</small
                    >
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>

      <hr class="mb-4" />

      <h5 class="mb-4"><strong>Informações da Solicitante</strong></h5>

      <div class="row mb-3">
        <div class="col-md">
          <strong>Unidade Solicitante: </strong>
          {{ item.origem.unidade.NOME_FANTA }}
        </div>
      </div>

      <hr class="mb-4" />

      <h5 class="mb-4"><strong>Informações da Origem</strong></h5>

      <div class="row mb-3">
        <div class="col-md-7">
          <strong>Unidade de Origem:</strong>
          {{ item.origem.unidade.NOME_FANTA }}
        </div>
        <div class="col-md-3">
          <strong>Nome do Contato:</strong>
          {{ item.transf_proced_hospitalar.nomeContatoOrigem }}
        </div>
        <div class="col-md-2">
          <strong>Tel:</strong>
          {{ item.transf_proced_hospitalar.telContatoOrigem }}
        </div>
      </div>

      <div class="row mb-4">
        <div class="col-md-7">
          <strong>Nome do Contato:</strong>
          {{ item.transf_proced_hospitalar.medicoAssistenteOrigem }}
        </div>
        <div class="col-md-2">
          <strong>CRM:</strong>
          {{ item.transf_proced_hospitalar.crmMedicoAsstOrigem }}
        </div>
      </div>

      <div class="row mb-4">
        <div class="col-md-7">
          <strong>Enfermaria: </strong>
          {{ item.transf_proced_hospitalar.enfermariaOrigem }}
        </div>
        <div class="col-md-2">
          <strong>Leito:</strong>
          {{ item.transf_proced_hospitalar.leitoOrigem }}
        </div>
      </div>

      <hr />

      <h5 class="mb-4"><strong>Informações do Destino</strong></h5>

      <div class="row mb-3">
        <div class="col-md-7">
          <strong>Unidade de Destino:</strong>
          {{ item.destino.unidade.NOME_FANTA }}
        </div>

        <div v-if="item.destino.numeroLaudoSisreg" class="col-md">
          <strong>Nº da Solicitação SISREG</strong>
          {{ item.destino.numeroLaudoSisreg }}
        </div>

        <template v-if="item.destino.nomeContato">
          <div class="col-md-7">
            <strong>Nome do Contato:</strong>
            {{ item.destino.nomeContato }}
          </div>
          <div class="col-md-2">
            <strong>Tel:</strong>
            {{ item.destino.telContato }}
          </div>
        </template>

        <div v-if="item.destino.numeroLaudoSer" class="col-md">
          <strong>Nº da Solicitação SER</strong>
          {{ item.destino.numeroLaudoSer }}
        </div>
      </div>

      <hr />

      <template v-if="props.item.idStatus > '3'">
        <h5 class="mb-4"><strong>Dadis da Liberação</strong></h5>
        <div class="row mb-3">
          <div class="col-md-3">
            <strong>Data da Liberação:</strong> {{ formatDateLib }}
          </div>
          <div class="col-md-3">
            <strong>Hora da Liberação:</strong>
            {{ formatTimeLib }}
          </div>
        </div>
        <div class="row mb-3">
          <div class="col-md-3">
            <span>
              <strong>Ambulância: </strong>
            </span>
            {{ props.item.tipoAmbulancia.tipo }}
          </div>
          <div class="col-md-4">
            <span>
              <strong>Motorista: </strong>
            </span>
            <span v-if="props.item.regulacao.disparo.dadosEquipe.profissional">
              {{
                props.item.regulacao.disparo.dadosEquipe.profissional[0].nome
              }}
            </span>
          </div>
          <div class="col-md-3">
            <strong>Telefone Motorista: </strong>
            <span v-if="props.item.regulacao.disparo.dadosEquipe.profissional">
              {{
                props.item.regulacao.disparo.dadosEquipe.profissional[0]
                  .telefone
              }}
            </span>
          </div>
        </div>

        <TemposAgendamento :itemTempos="item" />
      </template>

      <div class="d-flex justify-content-between">
        <button
          v-if="!props.item.idStatus == 0 || !props.item.idStatus == 7"
          class="btn btn-danger"
          @click="openModalCancelar"
        >
          Cancelar Solicitação
        </button>
        <button
          v-if="props.item.idStatus == 2"
          class="btn btn-primary"
          @click="setDisparo"
        >
          Autorizar Liberação
        </button>
        <button v-else class="btn btn-primary" @click="closeModalDisparar()">
          Fechar
        </button>
      </div>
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

  <vue-modality
    ref="alterarDataHora"
    title="Alterar Data e Hora de liberação?"
    centered
    width="28%"
    ok-title="Salvar"
    hide-cancel
    @ok="closeModalAltDhLiberacao()"
  >
    <div class="row">
      <div class="col-auto">
        <strong>Data:</strong>
      </div>
      <div class="col-4">
        <input
          type="date"
          class="form-control"
          :class="{ 'is-invalid': timeIsInvalid }"
          v-model="dataLiberacao"
        />
      </div>
      <div class="col-auto">
        <strong>Hora:</strong>
      </div>
      <div class="col-3">
        <input
          type="time"
          class="form-control"
          :class="{ 'is-invalid': timeIsInvalid }"
          v-model="horaLiberacao"
        />
      </div>
      <div v-if="timeIsInvalid" class="text-center text-danger mt-3">
        Data/Hora não pode ser anterior há regulação
      </div>
    </div>
    <div class="text-center"></div>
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
</template>

<script setup>
import { ref, computed } from "vue";
import { useBaseStore } from "@/stores/base";
import { useDisparoStore } from "@/stores/disparo";
import axios from "@/axios/axios-api";
import { onMounted } from "vue";
import moment from "moment/moment";
import TemposAgendamento from "@/components/autorizarLiberacao/TemposAgendamento.vue";
import { useVuelidate } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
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
const dataLiberacao = ref("");
const horaLiberacao = ref("");

const dhLiberacao = ref(null);
const dateIsInvalid = ref(false);
const timeIsInvalid = ref(false);

const tipoAmbulanciaSelecionada = ref(props.item.tipoAmbulancia);

const formatTimeSol = computed(() => {
  // const time = new Date(props.item.dhSolicitacao);
  const time = new Date();
  return time.toLocaleTimeString().slice(0, 5);
});

const formatDateSol = computed(() => {
  const date = new Date();
  // const date = new Date(props.item.dhSolicitacao);
  return date.toLocaleDateString();
});

const formatTimeLib = computed(() => {
  const time = props.item.regulacao.disparo.timestamp;
  return time.split(" ")[1];
});

const formatDateLib = computed(() => {
  const date = props.item.regulacao.disparo.timestamp;
  return date.substr(0, 10).split("-").reverse().join("/");
});

const formDataHora = {
  dataLiberacao,
  horaLiberacao,
};

const form = {
  frotaAmbulancia,
};

const rules = {
  frotaAmbulancia: { required },
};

const rulesDataHora = {
  dataLiberacao: { required },
  horaLiberacao: { required },
};

const vForm = useVuelidate(rules, form);
const vFormDataHora = useVuelidate(rulesDataHora, formDataHora);

onMounted(() => {
  disparoStore.getFrota(props.item.idTipoAmbulancia);
  let permitido = disparoStore.statusPermitido.filter((item) => {
    return item == props.item.statusSolicitacao;
  });
  if (permitido) {
    disparoStore.equipe = { equipe: props.item.regulacao.disparo?.equipe };
    frotaAmbulancia.value = disparoStore.equipe.equipe?.ambulancia.id;
    disparoStore.equipe.empresa =
      disparoStore.equipe.equipe?.ambulancia.empresa;
  } else {
    frotaAmbulancia.value = 0;
  }
});

const buscaEquipe = async () => {
  disparoStore.getEquipe(frotaAmbulancia.value);
};

const setDisparo = async () => {
  vForm.value.$touch();
  if (vForm.value.$invalid) {
    console.log("teste");

    return;
  } else {
    baseStore.loading = true;
    baseStore.error = null;

    const config = {
      headers: {
        Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
      },
    };

    const dados = {
      idSolicitacao: props.item.regulacao.idAgSolicitacao,
      idEquipe: disparoStore.equipe.equipe.id,
      idTipoAmbulancia: tipoAmbulanciaSelecionada.value.id,
    };

    try {
      const resp = await axios.post(
        "disparo/agendamento/setDisparo",
        dados,
        config
      );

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
      disparoStore.equipe = [];
      // props.item.tipo_ambulancia = {
      //   id: tipoAmbulanciaSelecionada.value.id,
      //   tipo: tipoAmbulanciaSelecionada.value.tipo,
      // };
      // disparoStore.getFrota(tipoAmbulanciaSelecionada.value.id);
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

const closeModalDisparar = () => {
  emit("close");
};

const closeModalAltDhLiberacao = () => {
  vFormDataHora.value.$touch();
  if (vFormDataHora.value.$invalid) {
    dateIsInvalid.value = true;
    timeIsInvalid.value = true;
    return;
  }

  const regulacaoDateTime = moment(
    props.item.regulacao?.dhRegulacao,
    "YYYY-MM-DD HH:mm:ss"
  );

  const inputDateTime = moment(
    `${dataLiberacao.value} ${horaLiberacao.value}`,
    "YYYY-MM-DD HH:mm"
  );

  if (inputDateTime.isBefore(regulacaoDateTime)) {
    dateIsInvalid.value = true;
    timeIsInvalid.value = true;
    return;
  }

  dhLiberacao.value = `${dataLiberacao.value} ${horaLiberacao.value}`;
  dateIsInvalid.value = false;
  timeIsInvalid.value = false;
  alterarDataHora.value.hide(); // Close modal if valid
};

// const closeModalAltDhLiberacao = () => {
//   dhLiberacao.value = `${dataLiberacao.value} ${horaLiberacao.value}`
//   alterarDataHora.value.hide()
// };

const openModalAlterarDataHora = () => {
  dataLiberacao.value = moment().format("YYYY-MM-DD");
  horaLiberacao.value = moment().format("HH:mm");
  dateIsInvalid.value = false;
  timeIsInvalid.value = false;
  alterarDataHora.value.open();
};

const openModalCancelar = () => {
  cancelarSol.value.open();
};

// const formatPhoneNumber = (phoneNumber) => {
//   return phoneNumber
//     .replace(/\D/g, "")
//     .replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
// };

// const formatCAP = (cap) => {
//   return cap.replace(/\D/g, "").replace(/^(\d{1})(\d{1})$/, "$1.$2");
// };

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

.input-tempo-estimado {
  width: 80%;
  left: -37px;
}

.cancelarSolicitacao .vue-modality-dialog {
  max-height: 35vh;
}

.table-autorizar-modal {
  width: 100%;
  border-collapse: collapse;
}

.table-autorizar-modal thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  cursor: default;
  text-align: center;
}

.table-autorizar-modal tbody td {
  background-color: #aad4f5;
  padding: 10px;
  color: #000;
}

.table-autorizar-modal tbody tr {
  border-bottom: 2px solid #fff;
}

.table-autorizar-modal tbody tr:last-child {
  border-bottom: none;
}

.table-autorizar-modal tbody td strong {
  color: #013a80;
}

.table-autorizar-modal tbody td small {
  color: #555;
}

.table-autorizar-modal thead h3 {
  margin: 0;
  font-size: 1.2rem;
}

.table-autorizar-modal tbody td {
  vertical-align: middle;
  text-align: center;
}

.table-autorizar-modal td:first-child {
  text-align: left;
}

.table-autorizar-modal {
  border-radius: 10px;
  overflow: hidden;
}
</style>
