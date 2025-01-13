<template>
  <div class="row my-4 p-2">
    <div class="col-md-10">
      <button class="btn btn-outline-secondary" :class="{ active: canceladoActive }" style="margin-right: 5px"
        @click="toggleFilterStatus(0)">
        Cancelados ({{ countCancelados }} )
      </button>
      <button class="btn btn-outline-secondary" :class="{ active: naoAutorizadoActive }" style="margin-right: 5px"
        @click="toggleFilterStatus(3)">
        Não Autorizado ( {{ countNaoAutorizado }})
      </button>
    </div>

    <div class="col-md-2">
      <div class="input-group mb-3">
        <input type="text" class="form-control" placeholder="Filtro" aria-label="Recipient's username"
          aria-describedby="basic-addon2" />
        <span class="input-group-text" id="basic-addon2"><i class="bi bi-search"></i></span>
      </div>
    </div>

    <table class="table table-autorizar">
      <thead>
        <tr>
          <th style="width: 3%" scope="col" class="text-center"></th>
          <th style="width: 5%" scope="col" class="text-center">
            Data/hora Agendada
          </th>
          <th style="width: 5%" scope="col" class="text-center">Protocolo</th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade Origem
          </th>
          <th scope="col" class="text-center">Tipo de transferência</th>
          <th style="width: 25%" scope="col" class="text-center">
            Nome paciente
          </th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade de destino
          </th>
          <th scope="col" class="text-center">Status</th>
          <th style="width: 5%" scope="col" class="text-center">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in filteredDados" :key="index" :class="getStatusClass(item.idStatus)">
          <td class="text-center">
            <div v-if="item.idStatus === 0" class="acao-circulo status-cancelado" @click="openModalCanceladoNA(item)">
              C
            </div>
            <div v-if="item.idStatus === 1" class="acao-circulo status-autorizacao" @click="openModalAutorizar(item)">
              A
            </div>

            <div v-if="item.idStatus === 2" class="acao-circulo status-disparo" @click="openModalDisparo()">
              D
            </div>

            <div v-if="item.idStatus === 3" class="acao-circulo status-nao-autorizado"
              @click="openModalCanceladoNA(item)">
              NA
            </div>
          </td>
          <td class="text-center">{{ item.dhDestino }}</td>
          <td class="text-center" v-if="item.regulacao">
            {{ item.regulacao.protocolo }}
          </td>
          <td class="text-center" v-else>
            VER <br />
            Modal
          </td>
          <td class="text-center">
            {{ item.origem?.unidade?.NOME_FANTA }}
          </td>
          <td class="text-center">
            {{ getTipoTransferencia(item.idTipoTransferencia) }}
          </td>
          <td class="text-center">
            {{ item.paciente.nome }}
          </td>
          <td class="text-center">
            {{ getTipoAmbulancia(item.idTipoAmbulancia) }}
          </td>
          <td v-if="item.destino" class="text-center">
            {{ item.destino.unidade?.NOME_FANTA }}
          </td>
          <td v-else class="text-center">-</td>

          <td class="text-center">
            {{ getStatusLabel(item.idStatus) }}
          </td>

          <td class="text-center d-flex justify-content-center align-items-center">
              <img class="iconeLiberar" @click="openMyModal(item.id, '1')" src="/img/icone_dados_clinicos_user.svg" alt="" />
              <img 
                v-if="item.idStatus != 0 && item.idStatus != 7 && item.idStatus != 3" 
                class="iconeLiberar" 
                @click="openModalCancelarTb(item)" 
                src="/img/icone_cancelar_vermelho.svg" 
                alt="Cancelar Solicitação" 
              />
              <img 
                v-else 
                class="iconeInativo" 
                src="/img/icone_cancelar_vermelho.svg" 
                alt="Cancelar Solicitação" 
              />
          </td>
          
        </tr>
      </tbody>
    </table>

    <vue-modality class="dadosClinicos" ref="myRef" centered width="890px" title="" hide-cancel ok-title="Fechar"
      @ok="myRef.hide()">
      <DadosClinicos :item="itemSelecionado" :tipoAmbulancia="getTipoAmbulancia(itemSelecionado.idTipoAmbulancia)"
        :tipoTransferencia="getTipoTransferencia(itemSelecionado.idTipoTransferencia)"  
        :tipoProcedimento="getTipoProcedimento(itemSelecionado.transf_proced_hospitalar.idProcedimento)"
        :opcaoVentilacao="getOpcaoVentilacao(itemSelecionado.idVentilacao)"
        :tipoUnidadeOrigem="getTipoUnidade(itemSelecionado.origem.idTipoUnidade)"
        :tipoUnidadeDestino="getTipoUnidade(itemSelecionado.destino.idTipoUnidade)" />
    </vue-modality>

    <vue-modality class="autorizar" ref="modalAutorizar" centered title="Autorizar Agendamento" cancel-title="Fechar"
      ok-title="Salvar" @ok="defineAutorizar()" @cancel="closeModalAutorizar">
      <div class="text-center mb-3">Deseja autorizar o agendamento?</div>
      <div class="text-center">
        <button type="button" class="btn me-2" :class="simSelecionado ? 'btn-success clicked' : 'btn-outline-success'
          " @click="selecionarSim">
          Sim
        </button>
        <button type="button" class="btn" :class="!simSelecionado ? 'btn-danger clicked' : 'btn-outline-danger'"
          @click="selecionarNao">
          Não
        </button>
      </div>

      <div v-if="simSelecionado" class="mt-3">
        <input type="text" class="form-control" v-model="protocolo" placeholder="Digite o número do protocolo" />
      </div>

      <div v-if="!simSelecionado" class="mt-3">
        <textarea class="form-control" rows="3" v-model="motivoNaoAutorizar"
          placeholder="Motivo para não autorizar"></textarea>
      </div>
    </vue-modality>

    <vue-modality class="cancelarSolicitacao" ref="cancelarSol" title="Cancelar Solicitação" hide-cancel centered
      width="38%" ok-title="Confirmar" @ok="setCancelarTb()">
      <div class="mb-2">
        <span>Motivo</span>
      </div>
      <div class="text-center">
        <textarea name="motivo" ref="motivoTextarea" class="cancelarSolicitacao form-control text-uppercase"
          v-model="motivoCancelamento" rows="5"></textarea>
      </div>
    </vue-modality>

    <vue-modality ref="modalDisparo" title="" centered hide-ok cancel-title="Fechar"
      @cancel="$refs.modalDisparo.hide()">
      <div class="alert alert-danger" role="alert">
        <i class="bi bi-exclamation-circle-fill"></i> Solicitação só pode ser
        disparada na DATA do Agendamento!
      </div>
    </vue-modality>

    <vue-modality ref="modalCanceladoNA" title="" hide-cancel centered width="38%" ok-title="Fechar"
      @ok="$refs.modalCanceladoNA.hide()">
      <div v-if="itemSelecionado.idStatus == '0'">
        <h4 class="mb-3">
          <strong>Cancelamento</strong>
        </h4>
        <div class="mb-3">
          <span><strong>Responsável pelo Cancelamento: </strong>{{ itemSelecionado.regulacao?.nomeProfissional }}</span>
        </div>
        <div class="mb-3">
          <span><strong>Justificativa do Cancelamento: </strong>{{ itemSelecionado.regulacao?.justificativa }}</span>
        </div>
      </div>

      <div v-if="itemSelecionado.idStatus == '3'">
        <h4 class="mb-3">
          <strong>Não Autorização</strong>
        </h4>
        <div class="mb-3">
          <span><strong>Responsável por Não Autorizar: </strong>{{ itemSelecionado.regulacao?.nomeProfissional }}</span>
        </div>
        <div class="mb-3">
          <span><strong>Justificativa: </strong>{{ itemSelecionado.regulacao?.justificativa }}</span>
        </div>
      </div>
    </vue-modality>
  </div>
</template>



<script setup>
import { onMounted, nextTick, ref, computed } from "vue";
import axios from "@/axios/axios-api";
import DadosClinicos from "./modais/DadosClinicos.vue";
import { useBaseStore } from "@/stores/base";
import { useRegulacaoAgendamentoStore } from "@/stores/agendamento/regulacao";

const regulacoAgendamentoStore = useRegulacaoAgendamentoStore();
const baseStore = useBaseStore();

const modalAutorizar = ref(null);
const modalDisparo = ref(null);
const cancelarSol = ref(null);
const modalCanceladoNA = ref(null);
const itemSelecionado = ref(null);
const protocolo = ref(null);
const motivoNaoAutorizar = ref(null);
const motivoCancelamento = ref(null);
const filterStatus = ref(null);
const filterFinalizados = ref(false);
const naoAutorizadoActive = ref(false);
const canceladoActive = ref(false);
const myRef = ref(null)
const searchQuery = ref("");

const dados = computed(() => regulacoAgendamentoStore.selects);
const opcaoVentilacao = computed(() => baseStore.selects.OpcaoVentilacao); 
const tipoAmbulancia = computed(() => baseStore.selects.TipoAmbulancia);
const tipoTransferencia = computed(
  () => regulacoAgendamentoStore.selects.itemFormulario.tipoTransferencia
);
const tipoProcedimento = computed(
  () => regulacoAgendamentoStore.selects.itemFormulario.tipoProcedimento
);

const tipoUnidade = computed(
  () => regulacoAgendamentoStore.selects.itemFormulario.tipoUnidade
);



const simSelecionado = ref(true);

const selecionarSim = () => {
  simSelecionado.value = true;
  protocolo.value = null;
};

const selecionarNao = () => {
  motivoNaoAutorizar.value = null;
  simSelecionado.value = false;
};

const openMyModal = (id, iconNumber) => {
  if (dados.value && dados.value.Lista.agendamento) {

    itemSelecionado.value = null;
    const item = dados.value.Lista.agendamento.find((item) => item.id === id);
    if (item) {
      itemSelecionado.value = { ...item, iconeSelect: iconNumber };
      
      myRef.value.open();
    } else {
      console.error(`Item with id ${id} not found`);
    }
  } else {
    console.error("dados or dados.Lista is undefined");
  }
};

onMounted(() => {
  regulacoAgendamentoStore.getLista("Lista");
  regulacoAgendamentoStore.getItemFormulario();
});

const openModalAutorizar = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  modalAutorizar.value.open();
};

const closeModalAutorizar = () => {
  motivoNaoAutorizar.value = null;
  protocolo.value = null;
  regulacoAgendamentoStore.getLista("Lista");
  modalAutorizar.value.hide();
};

const openModalDisparo = () => {
  modalDisparo.value.open();
};

const openModalCancelarTb = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  cancelarSol.value.open();
  focusTextarea();
};

const openModalCanceladoNA = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  modalCanceladoNA.value.open();
};

const closeModalCancelarSol = () => {
  regulacoAgendamentoStore.getLista("Lista");
  cancelarSol.value.hide();
}

const focusTextarea = () => {
  nextTick(() => {
    const textarea = document.querySelector(".cancelarSolicitacao textarea");
    if (textarea) {
      textarea.focus();
    }
  });
};

const getStatusClass = (statusCode) => {
  const statusStr = String(statusCode);
  return {
    trCancelado: statusStr === "0",
    trAguardandoLiberacao: statusStr === "2",
    trNormal: ["1", "3", "4", "5", "6"].includes(statusStr),
    trFinalizado: ["7", "9", "10"].includes(statusStr),
    trEmRegula: statusStr === "8",
  };
};

const filteredDados = computed(() => {
  let filteredData = dados.value.Lista.agendamento;

  if (filterStatus.value == "1") {
    filteredData = filteredData.filter((item) => item.idStatus == "1");
  } else if (filterStatus.value === 3) {
    filteredData = filteredData.filter((item) => item.idStatus == "3");
  } else if (filterStatus.value === 0) {
    filteredData = filteredData.filter((item) => item.idStatus == "0");
  } else if (filterFinalizados.value === true) {
    filteredData = filteredData.filter((item) =>
      [7, 9, 10].includes(item.idStatus)
    );
  } else {
    filteredData = filteredData?.filter(
      (item) => ![0, 3, 7, 8, 9, 10].includes(item.idStatus)
    );
  }

  return filteredData;
});

const defineAutorizar = async () => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  let dados;

  if (simSelecionado.value) {
    dados = {
      idSolicitacao: itemSelecionado.value.id,
      protocolo: protocolo.value,
    };
  } else {
    dados = {
      idSolicitacao: itemSelecionado.value.id,
      motivoNaoAutorizar: motivoNaoAutorizar.value,
    };
  }

  try {
    let resp;

    if (simSelecionado.value) {
      resp = await axios.post(
        "regulacao/agendamento/setRegulacao",
        dados,
        config
      );
    } else {
      resp = await axios.post(
        "regulacao/agendamento/setNaoAutorizado",
        dados,
        config
      );
    }

    baseStore.loading = false;

    if (resp.data.success) {
      closeModalAutorizar();
      baseStore.error = {
        status: true,
        msg: simSelecionado.value
          ? `Solicitação autorizada com sucesso!`
          : `Solicitação não autorizada com sucesso!`,
      };
      modalAutorizar.value.hide();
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
};

const setCancelarTb = async () => {
  baseStore.loading = true;
  baseStore.error = null;
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };
  const dados = {
    idSolicitacao: itemSelecionado.value.id,
    justificativa: motivoCancelamento.value,
  };
  try {
    const resp = await axios.post(
      "regulacao/agendamento/setCancelar",
      dados,
      config
    );
    baseStore.loading = false;
    if (resp.data.success) {
      closeModalCancelarSol();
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

const getStatusLabel = (cod) => {
  switch (cod) {
    case 0:
      return "Cancelado";
    case 1:
      return "Aguardando Autorização";
    case 2:
      return "Disponivel para Disparo";
    case 3:
      return "Não Autorizado";
    case 4:
      return "Chegou na Solicitante";
    case 5:
      return "Saiu da Solicitante";
    case 6:
      return "Chegou no Destino";
    case 7:
      return "Finalizado";
    default:
      return "Unknown";
  }
};

const toggleFilterStatus = (status) => {
  filterStatus.value = filterStatus.value === status ? null : status;

  naoAutorizadoActive.value = false;
  canceladoActive.value = false;

  if (filterStatus.value === 3) {
    naoAutorizadoActive.value = true;
  } else if (filterStatus.value === 0) {
    canceladoActive.value = true;
  }
};

const countCancelados = computed(
  () =>
    dados.value.Lista.agendamento?.filter((item) => item.idStatus == "0").length
);
const countNaoAutorizado = computed(
  () =>
    dados.value.Lista.agendamento?.filter((item) => item.idStatus == "3").length
);

const getTipoAmbulancia = (id) => {
  return tipoAmbulancia.value.find(
    (idTipoAmbulancia) => idTipoAmbulancia.id == id
  )?.tipo;
};

const getOpcaoVentilacao = (id) => {
  return opcaoVentilacao.value.find(
    (opcao) => opcao.id === id
  )?.descricao || "Descrição não encontrada";
};


const getTipoTransferencia = (id) => {
  return tipoTransferencia?.value?.find(
    (idTipoTransferencia) => idTipoTransferencia.id == id
  )?.tipo;
};

const getTipoUnidade = (id) => {
  return tipoUnidade?.value?.find(
    (idTipoUnidade) => idTipoUnidade.id == id
  )?.tipo;
};

const getTipoProcedimento = (id) => {
  return tipoProcedimento?.value?.find((idTipoProcedimento) => idTipoProcedimento.id == id
  )?.tipo;
};
</script>

<style>
.iconeLiberar {
  height: 40px;
  cursor: pointer;
}

.iconeInativo {
  height: 40px;
  cursor: default;
}

.acao-circulo {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background-color: #a5cce6 !important;
  color: white;
  text-decoration: none;
  font-size: 18px;
  font-weight: bold;
  border-radius: 50%;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.acao-circulo:hover {
  background-color: #2980b9;
}

.status-cancelado {
  background-color: #e07676 !important;
}

.status-cancelado:hover {
  background-color: #c03f3f !important;
}

.status-autorizacao {
  background-color: #de8d28 !important;
}

.status-autorizacao:hover {
  background-color: #a76d26 !important;
}

.status-disparo {
  background-color: #67a767 !important;
}

.status-disparo:hover {
  background-color: #2b6b2b !important;
}

.status-nao-autorizado {
  background-color: #a5cce6 !important;
}

.status-nao-autorizado:hover {
  background-color: #2980b9 !important;
}

.status-default {
  color: #1890ff;
}

.btn {
  transition: transform 0.1s ease, background-color 0.3s ease;
}

.clicked {
  transform: scale(1.2);
}
</style>