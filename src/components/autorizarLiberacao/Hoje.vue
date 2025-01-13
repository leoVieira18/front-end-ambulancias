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
          <th style="width: 15%" scope="col" class="text-center">
            Unidade Origem
          </th>
          <th scope="col" class="text-center">Tipo de transferência</th>
          <th style="width: 25%" scope="col" class="text-center">
            Nome paciente
          </th>
          <th scope="col" class="text-center">Tipo de ambulância</th>
          <th scope="col" class="text-center">Dados da Ambulancia</th>
          <th style="width: 15%" scope="col" class="text-center">
            Unidade de destino
          </th>
          <th scope="col" class="text-center">Status</th>
          <th style="width: 5%" scope="col" class="text-center">Cancelar</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, index) in filteredDadosAgendamento" :key="index" :class="getStatusClass(item.idStatus)">
          <td class="text-center">
            <div class="acao-circulo" :class="getStatusIconeClass(item.idStatus)" @click="handleClick(item)">
              {{ getInitials(getStatusLabel(item.idStatus)) }}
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
          <td v-if="item.idStatus > 3 && item.idStatus <= 7" class="text-center">
            <img class="iconeLiberar" @click="openModalDadosAmbulancia(item)"
              src="/img/SistemaAmbulancias-Icones_icone01.svg" alt="" />
          </td>
          <td v-else class="text-center">
            <img class="iconeInativo" src="/img/icone_ambulancia_cinza.svg" alt="" />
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
          <!-- <td class="text-center">
            <img v-if="
              item.idStatus != 0 && item.idStatus != 7 && item.idStatus != 3
            " class="iconeLiberar" @click="openModalCancelarTb(item)" src="/img/icone_cancelar_vermelho.svg"
              alt="Cancelar Solicitação" />
            <img v-else class="iconeInativo" src="/img/icone_cancelar_vermelho.svg" alt="Cancelar Solicitação" />
          </td> -->
        </tr>
      </tbody>
    </table>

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

    <vue-modality class="disparar" ref="modalDisparoAgendamento"
      title="LIBERAÇÃO AMBULANCIA DA CENTRAL PARA A SOLICITANTE" centered width="55%" hide-footer @hide="refresh()">
      <DispararAgendamento
      :item="selectedItem"
      :tipoAmbulancia="getTipoAmbulancia(selectedItem?.idTipoAmbulancia)"
      @close="closeModalDisparar"
    />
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

    <vue-modality ref="modalDadosAmbulancia" title="Dados da Ambulancia" hide-cancel centered width="38%"
      ok-title="Fechar" @ok="$refs.modalDadosAmbulancia.hide()">
      <div class="mb-3">
        <span><strong>Hora do Disparo: </strong>{{
          itemSelecionado.regulacao?.disparo?.timestamp.split(" ")[1]
        }}</span>
      </div>
      <div class="mb-3">
        <span><strong>Responsável pelo Disparo: </strong>{{ itemSelecionado.regulacao.nomeProfissional }}</span>
      </div>
      <div class="row">
        <div class="col">
          <span><strong>Tipo de Ambulância: </strong></span>
          {{ getTipoAmbulancia(itemSelecionado.idTipoAmbulancia) }}
        </div>
        <div class="col">
          <span><strong>Identificação da Frota: </strong></span>
          {{ itemSelecionado.regulacao?.disparo?.dadosEquipe?.frota }}
        </div>
      </div>

      <hr />

      <h5 class="mb-3"><strong>Dados da Equipe</strong></h5>

      <div class="row mb-2"
        v-if="itemSelecionado.regulacao.disparo.dadosEquipe.profissional.some(p => p.idOpcaoCargo === 1)">
        <div class="col">
          <span><strong>Motorista: </strong></span>

          {{ itemSelecionado.regulacao.disparo.dadosEquipe.profissional.find(p => p.idOpcaoCargo === 1).nome }}

        </div>

        <div class="col">
          <span><strong>Telefone do Motorista: </strong></span>
          {{ itemSelecionado.regulacao.disparo.dadosEquipe.profissional.find(p => p.idOpcaoCargo === 1).telefone }}
        </div>
      </div>

      <div class="mb-2"
        v-if="itemSelecionado.regulacao.disparo.dadosEquipe.profissional.some(p => p.idOpcaoCargo === 2)">
        <span><strong>Médico(a):</strong></span>
        {{ itemSelecionado.regulacao.disparo.dadosEquipe.profissional.find(p => p.idOpcaoCargo === 2).nome }}
      </div>
      <div class="mb-2"
        v-if="itemSelecionado.regulacao.disparo.dadosEquipe.profissional.some(p => p.idOpcaoCargo === 3)">
        <span><strong>Enfermeiro(a):</strong></span>
        {{ itemSelecionado.regulacao.disparo.dadosEquipe.profissional.find(p => p.idOpcaoCargo === 3).nome }}
      </div>
      <div class="mb-2"
        v-if="itemSelecionado.regulacao.disparo.dadosEquipe.profissional.some(p => p.idOpcaoCargo === 4)">
        <span><strong>Técnico(a) de Enfermagem:</strong></span>
        {{ itemSelecionado.regulacao.disparo.dadosEquipe.profissional.find(p => p.idOpcaoCargo === 4).nome }}
      </div>

      <hr />

      <h5 class="mb-3"><strong>Observações</strong></h5>
      <div>{{ itemSelecionado.observacoes }}</div>
    </vue-modality>

    <vue-modality class="dadosClinicos" ref="myRef" centered width="890px" title="" hide-cancel ok-title="Fechar"
      @ok="myRef.hide()">
      <DadosClinicos :item="itemSelecionado" :tipoAmbulancia="getTipoAmbulancia(itemSelecionado.idTipoAmbulancia)"
        :tipoTransferencia="getTipoTransferencia(itemSelecionado.idTipoTransferencia)"  
        :tipoProcedimento="getTipoProcedimento(itemSelecionado.transf_proced_hospitalar.idProcedimento)"
        :opcaoVentilacao="getOpcaoVentilacao(itemSelecionado.idVentilacao)"
        :tipoUnidadeOrigem="getTipoUnidade(itemSelecionado.origem.idTipoUnidade)"
        :tipoUnidadeDestino="getTipoUnidade(itemSelecionado.destino.idTipoUnidade)" />
    </vue-modality>
    
  </div>
</template>



<script setup>
import { onMounted, nextTick, ref, computed } from "vue";
import axios from "@/axios/axios-api";
import DispararAgendamento from "./modais/DispararAgendamento.vue";
import DadosClinicos from "./modais/DadosClinicos.vue";
import { useBaseStore } from "@/stores/base";
import { useRegulacaoAgendamentoHojeStore } from "@/stores/agendamento/regulacaoHoje";

const regulacoAgendamentoHojeStore = useRegulacaoAgendamentoHojeStore();
const baseStore = useBaseStore();

const modalAutorizar = ref(null);
const modalDisparo = ref(null);
const modalDisparoAgendamento = ref(null);
const cancelarSol = ref(null);
const modalCanceladoNA = ref(null);
const modalDadosAmbulancia = ref(null);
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
const myRef = ref(null)
const searchQuery = ref("");

const dados = computed(() => regulacoAgendamentoHojeStore.selects);
const opcaoVentilacao = computed(() => baseStore.selects.OpcaoVentilacao); 
const tipoAmbulancia = computed(() => baseStore.selects.TipoAmbulancia);
const tipoTransferencia = computed(
  () => regulacoAgendamentoHojeStore.selects.itemFormulario.tipoTransferencia
);
const tipoProcedimento = computed(
  () => regulacoAgendamentoHojeStore.selects.itemFormulario.tipoProcedimento
);

const tipoUnidade = computed(
  () => regulacoAgendamentoHojeStore.selects.itemFormulario.tipoUnidade
);

// const dados = computed(() => regulacoAgendamentoHojeStore.selects);
// const tipoAmbulancia = computed(() => baseStore.selects.TipoAmbulancia);
// const tipoTransferencia = computed(
//   () => regulacoAgendamentoHojeStore.selects.itemFormulario.tipoTransferencia
// );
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

const openModalCanceladoNA = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  modalCanceladoNA.value.open();
};

const openModalDadosAmbulancia = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  modalDadosAmbulancia.value.open();
};

const openModalAutorizar = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  modalAutorizar.value.open();
};

const closeModalAutorizar = () => {
  motivoNaoAutorizar.value = null;
  protocolo.value = null;
  regulacoAgendamentoHojeStore.getLista("ListaHoje");
  modalAutorizar.value.hide();
};

const openModalDisparo = (id) => {
  itemSelecionadoId.value = id;
  modalDisparoAgendamento.value.open();
};

const selectedItem = computed(() => {
  return dados.value.ListaHoje.hoje.find((item) => item.id === itemSelecionadoId.value.id);
});

const closeModalDisparar = () => {
  regulacoAgendamentoHojeStore.getLista("ListaHoje");
  modalDisparoAgendamento.value.hide();
};

const refresh = () => {
  regulacoAgendamentoHojeStore.getLista("ListaHoje");
  regulacoAgendamentoHojeStore.equipe = [];
};

const openModalCancelarTb = (item) => {
  itemSelecionado.value = null;
  itemSelecionado.value = item;
  cancelarSol.value.open();
  focusTextarea();
};

const closeModalCancelarSol = () => {
  regulacoAgendamentoHojeStore.getLista("ListaHoje");
  cancelarSol.value.hide();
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

const getStatusIconeClass = (idStatus) => {
  switch (idStatus) {
    case 0:
      return "status-cancelado";
    case 1:
      return "status-autorizacao";
    case 2:
      return "status-disparo";
    case 3:
      return "status-nao-autorizado";
    case 4:
      return "status-chegou-solicitante";
    case 5:
      return "status-saiu-solicitante";
    case 6:
      return "status-chegou-destino";
    case 7:
      return "status-finalizado";
    default:
      return "status-default";
  }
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
      regulacoAgendamentoHojeStore.getLista("ListaHoje");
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

const openMyModal = (id, iconNumber) => {
  if (dados.value && dados.value.ListaHoje.hoje) {

    itemSelecionado.value = null;
    const item = dados.value.ListaHoje.hoje.find((item) => item.id === id);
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

const handleClick = (item) => {
  switch (item.idStatus) {
    case 0:
      openModalCanceladoNA(item);
      break;
    case 1:
      openModalAutorizar(item);
      break;
    case 2:
      openModalDisparo(item);
      break;
    case 3:
      openModalCanceladoNA(item);
      break;
    case 4:
      openModalDisparo(item);
      break;
    case 5:
      openModalDisparo(item);
      break;
    case 6:
      openModalDisparo(item);
      break;
    case 7:
      openModalDisparo(item);
      break;
    default:
      console.log("Item desconhecido");
  }
};

const getInitials = (status, cod) => {
  const smallWords = ["para", "na", "da", "no"];
  const words = status
    .split(" ")
    .filter((word) => !smallWords.includes(word.toLowerCase()));

  const twoInitialsStatuses = [
    "Saiu da Solicitante",
    "Chegou na Solicitante",
    "Chegou no Destino",
    "Não Autorizado",
  ];

  if (twoInitialsStatuses.includes(status)) {
    return words.map((word) => word[0].toUpperCase()).join("");
  }

  return words[0][0].toUpperCase();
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
  const naoAutorizados = agendamentos.filter((item) => item.idStatus == "3");
  return naoAutorizados.length || 0;
});

const countFinalizados = computed(() => {
  const agendamentos = dados.value?.ListaHoje?.hoje || [];
  const finalizados = agendamentos.filter(
    (item) => item.idStatus == "7" || item.idStatus == "9"
  );
  return finalizados.length || 0;
});

const getTipoAmbulancia = (id) => {
  return tipoAmbulancia.value.find(
    (idTipoAmbulancia) => idTipoAmbulancia.id == id
  )?.tipo;
};

const getTipoTransferencia = (id) => {
  return tipoTransferencia?.value?.find(
    (idTipoTransferencia) => idTipoTransferencia.id == id
  )?.tipo;
};

const getTipoProcedimento = (id) => {
  return tipoProcedimento?.value?.find((idTipoProcedimento) => idTipoProcedimento.id == id
  )?.tipo;
};

const getOpcaoVentilacao = (id) => {
  return opcaoVentilacao.value.find(
    (opcao) => opcao.id === id
  )?.descricao || "Descrição não encontrada";
};

const getTipoUnidade = (id) => {
  return tipoUnidade?.value?.find(
    (idTipoUnidade) => idTipoUnidade.id == id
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
  opacity: 0.5;
  pointer-events: none;
  filter: grayscale(100%);
  cursor: not-allowed;
  transition: opacity 0.3s ease, filter 0.3s ease;
}

.acao-circulo {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  /* background-color: #a5cce6 !important; */
  color: white;
  text-decoration: none;
  font-size: 18px;
  font-weight: bold;
  border-radius: 50%;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

/* .acao-circulo:hover {
  background-color: #2980b9 !important;
} */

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
  background-color: #1890ff;
}

.status-nao-autorizado:hover {
  background-color: #1890ff;
}

.status-chegou-solicitante {
  background-color: #67a767 !important;
}

.status-chegou-solicitante:hover {
  background-color: #2b6b2b !important;
}

.status-saiu-solicitante {
  background-color: #67a767 !important;
}

.status-saiu-solicitante:hover {
  background-color: #2b6b2b !important;
}

.status-chegou-destino {
  background-color: #67a767 !important;
}

.status-chegou-destino:hover {
  background-color: #2b6b2b !important;
}

.status-finalizado {
  background-color: #3896bd !important;
}

.status-finalizado:hover {
  background-color: #2980b9;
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