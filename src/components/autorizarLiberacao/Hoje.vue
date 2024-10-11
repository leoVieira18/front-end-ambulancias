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
      <button class="btn btn-outline-secondary" :class="{ active: finalizadoActive }" style="margin-right: 5px"
        @click="toggleFilterFinalizados">
        Finalizados ({{ countFinalizados }})
      </button>
      <!-- <button class="btn btn-outline-secondary" :class="{ active: finalizadoActive }" style="margin-right: 5px"
        @click="toggleFilterFinalizados">
        Rio Saúde ({{ countFinalizados }})
      </button> -->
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
          <th style="width: 5%" scope="col" class="text-center">Data/hora Agendada</th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade Origem
          </th>
          <th scope="col" class="text-center">Tipo de transferência</th>
          <th style="width: 25%" scope="col" class="text-center">
            Nome paciente
          </th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th scope="col" class="text-center">
            Dados da Ambulancia
          </th>
          <th style="width: 15%" scope="col" class="text-center">Unidade de destino</th>
          <th scope="col" class="text-center">Status</th>
          <th style="width: 5%" scope="col" class="text-center">
            Cancelar
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in filteredDadosAgendamento" :key="index" :class="getStatusClass(item.idStatus)">
          <td class="text-center">

            <div v-if="item.idStatus === 1" class="acao-circulo" @click="openModalAutorizar(item)">
              A
            </div>

            <div v-if="item.idStatus === 2" class="acao-circulo" @click="openModalDisparo(item.id)">
              D
            </div>

          </td>
          <td class="text-center">{{ item.dhDestino }}</td>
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
          <td v-if="item.idStatus >= 2 && item.idStatus <= 7" class="text-center">
            <img class="iconeLiberar" @click="openModalDisparar(item.id)"
              src="/img/SistemaAmbulancias-Icones_icone01.svg" alt="" />
          </td>
          <td v-else class="text-center">
            <img class="iconeInativo" src="/img/icone_ambulancia_cinza.svg" alt="" />
          </td>
          <td v-if="item.destino" class="text-center">
            {{ item.destino.unidade?.NOME_FANTA }}
          </td>
          <td v-else class="text-center">
            -
          </td>

          <td class="text-center">
            {{ getStatusLabel(item.idStatus) }}
          </td>
          <td class="text-center">
            <img v-if="item.idStatus != 0 && item.idStatus != 7" class="iconeLiberar" @click="openModalCancelarTb(item)"
              src="/img/icone_cancelar_vermelho.svg" alt="Cancelar Solicitação" />
            <img v-else class="iconeInativo" src="/img/icone_cancelar_vermelho.svg" alt="Cancelar Solicitação" />
          </td>
        </tr>
      </tbody>
    </table>

    <vue-modality class="autorizar" ref="modalAutorizar" centered title="Autorizar Agendamento" cancel-title="Fechar"
      ok-title="Salvar" @ok="defineAutorizar()" @cancel="closeModalAutorizar">
      <div class="text-center mb-3">Deseja autorizar o agendamento?</div>
      <div class="text-center">
        <button type="button" class="btn me-2" :class="simSelecionado ? 'btn-success clicked' : 'btn-outline-success'"
          @click="selecionarSim">Sim</button>
        <button type="button" class="btn" :class="!simSelecionado ? 'btn-danger clicked' : 'btn-outline-danger'"
          @click="selecionarNao">Não</button>
      </div>

      <div v-if="simSelecionado" class="mt-3">
        <!-- <span>Informe o protocolo: </span> -->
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
        <i class="bi bi-exclamation-circle-fill"></i> Solicitação só pode ser disparada na DATA do Agendamento!
      </div>

    </vue-modality>

    <vue-modality class="disparar" ref="myModal" title="LIBERAÇÃO AMBULANCIA DA CENTRAL PARA A SOLICITANTE" centered
      width="55%" hide-footer @hide="refresh()">
      <DispararAgendamento :item="dados.value.ListaHoje.hoje.find((item) => item.id === itemSelecionadoId)"
        @close="closeModalDisparar" />
    </vue-modality>
    <p>Selected Item ID: {{ itemSelecionadoId }}</p>

  </div>
</template>



<script setup>
import { onMounted, nextTick, ref, computed } from "vue";
import axios from "@/axios/axios-api";
import DispararAgendamento from "./modais/DispararAgendamento.vue";
import DadosClinicos from "../regularSolicitacao/modais/DadosClinicos.vue";
// import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "@/stores/base";
import { useRegulacaoAgendamentoHojeStore } from "@/stores/agendamento/regulacaoHoje";
import moment from "moment";

const regulacoAgendamentoHojeStore = useRegulacaoAgendamentoHojeStore();
const baseStore = useBaseStore();



const modalAutorizar = ref(null);
const modalDisparo = ref(null);
const myModal = ref(null);
const cancelarSol = ref(null);
const itemSelecionado = ref(null);
const itemSelecionadoId = ref(null);
const protocolo = ref(null);
const motivoNaoAutorizar = ref(null);
const motivoCancelamento = ref(null);
const filterStatus = ref(null);
const filterFinalizados = ref(false);
const naoAutorizadoActive = ref(false);
const canceladoActive = ref(false);
const finalizadoActive = ref(false);
const searchQuery = ref("");

const dados = computed(() => regulacoAgendamentoHojeStore.selects)
const tipoAmbulancia = computed(() => baseStore.selects.TipoAmbulancia)
const tipoTransferencia = computed(() => regulacoAgendamentoHojeStore.selects.itemFormulario.tipoTransferencia)
const simSelecionado = ref(true);

const selecionarSim = () => {
  simSelecionado.value = true;
  protocolo.value = null;
};

const selecionarNao = () => {
  motivoNaoAutorizar.value = null;
  simSelecionado.value = false;
};

onMounted(() => {
  regulacoAgendamentoHojeStore.getLista("ListaHoje");
  regulacoAgendamentoHojeStore.getItemFormulario();
});

const openModalAutorizar = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  modalAutorizar.value.open();
};


const closeModalAutorizar = (() => {
  motivoNaoAutorizar.value = null;
  protocolo.value = null;
  regulacoAgendamentoHojeStore.getLista("Lista");
  modalAutorizar.value.hide()
})

// const openModalDisparo = (() => {
//   modalDisparo.value.open();
// })

const openModalDisparo = (id) => {
  itemSelecionadoId.value = id;
  console.log(itemSelecionadoId.value);

  myModal.value.open();
}

const openModalCancelarTb = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  cancelarSol.value.open();
  focusTextarea();
};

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

const filteredDadosAgendamento = computed(() => {
  let filteredData = dados.value?.ListaHoje?.hoje;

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

  // if (searchQuery.value) {
  //   const searchValue = searchQuery.value.toUpperCase();
  //   return filteredData.filter((item) => {
  //     const pacienteNome = item.paciente?.nome?.toUpperCase() || "";
  //     return pacienteNome.includes(searchValue);
  //   });
  // }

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
      protocolo: protocolo.value
    };
  } else {
    dados = {
      idSolicitacao: itemSelecionado.value.id,
      motivoNaoAutorizar: motivoNaoAutorizar.value
    }
  }

  try {
    let resp;

    if (simSelecionado.value) {
      resp = await axios.post("regulacao/agendamento/setRegulacao", dados, config);
    } else {
      resp = await axios.post("regulacao/agendamento/setNaoAutorizado", dados, config);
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
      modalAutorizar.value.hide()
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
    const resp = await axios.post("regulacao/agendamento/setCancelar", dados, config);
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

const toggleFilterFinalizados = () => {
  naoAutorizadoActive.value = false;
  canceladoActive.value = false;
  filterFinalizados.value = !filterFinalizados.value;
  finalizadoActive.value = !finalizadoActive.value;
  filterStatus.value = null;
};

const toggleFilterStatus = (status) => {
  filterStatus.value = filterStatus.value === status ? null : status;

  filterFinalizados.value = false;
  naoAutorizadoActive.value = false;
  canceladoActive.value = false;
  finalizadoActive.value = false;

  if (filterStatus.value === 3) {
    naoAutorizadoActive.value = true;
  } else if (filterStatus.value === 0) {
    canceladoActive.value = true;
  }
};

const countCancelados = computed(() => {
  const agendamentos = dados.value?.ListaHoje?.hoje || [];
  const cancelados = agendamentos.filter((item) => item.idStatus == "0");
  return cancelados.length || 0;
});

const countNaoAutorizado = computed(() => {
  const agendamentos = dados.value?.ListaHoje?.hoje || [];
  const naoAutorizados = agendamentos.filter((item) => item.idStatus == "3")
  return naoAutorizados.length || 0;
});

const countFinalizados = computed(
  () => {
    const agendamentos = dados.value?.ListaHoje?.hoje || [];
    const finalizados = agendamentos.filter((item) => item.idStatus == "7" || item.idStatus == "9")
    return finalizados.length || 0;
  });

// () =>
//     dados.value.ListaHoje.hoje?.filter(
//       (item) => item.idStatus == "7" || item.idStatus == "9"
//     ).length
// );

const getTipoAmbulancia = (id) => {
  return tipoAmbulancia.value.find((idTipoAmbulancia) => idTipoAmbulancia.id == id)?.tipo;
}

const getTipoTransferencia = (id) => {
  return tipoTransferencia?.value?.find((idTipoTransferencia) => idTipoTransferencia.id == id)?.tipo;
}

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

.btn {
  transition: transform 0.1s ease, background-color 0.3s ease;
}

.clicked {
  transform: scale(1.20);
}
</style>