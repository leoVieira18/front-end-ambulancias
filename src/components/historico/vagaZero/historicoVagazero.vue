<template>

  <div class="conteudo-maior-extra">
    <div class="row align-items-end mb-3 g-2">
      <div class="col-md-2">
        <label for="de">De</label>
        <VueDatePicker 
          v-model="dInicial" 
         :formats="{ input: 'dd/MM/yyyy' }"
         :locale="ptBR"
         :time-config="{ enableTimePicker: false }"
         :auto-apply="true"
        :min-date="dataMinimaDe"
        :max-date="dataMaximaDe"
        />
      </div>
      <div class="col-md-2">  
        <label for="para">Para</label>
        <VueDatePicker 
          v-model="dFinal" 
         :formats="{ input: 'dd/MM/yyyy' }"
         :locale="ptBR"
         :time-config="{ enableTimePicker: false }"
          :auto-apply="true"
         :max-date="hoje" 
        />
      </div>
      <div class="col-md-2">
        <label for="totalPorPagina">Itens por página</label>
        <select
          id="totalPorPagina"
          v-model.number="totalPorPagina"
          class="form-select"
          @change="filtrar"
        >
          <option :value="10">10</option>
          <option :value="20">20</option>
          <option :value="50">50</option>
          <option :value="100">100</option>
        </select>
      </div>
      <div class="col-md-2">
        <button class="btn btn-primary btn-sm w-100" @click="filtrar">
          <i class="fas fa-search"></i> Filtrar
        </button>
      </div>
      <div class="col-md-2">
        <button
          class="btn btn-success btn-sm w-100"
          :disabled="exportandoExcel"
          @click="exportarExcel"
        >
          <i class="fas fa-file-excel"></i>
          {{ exportandoExcel ? "Exportando..." : "Exportar Excel" }}
        </button>
      </div>
      <div v-if="possuiFiltroColuna" class="col-md-2">
        <button
          class="btn btn-outline-secondary btn-sm w-100"
          @click="limparFiltrosColuna"
        >
          <i class="fas fa-times"></i> Limpar busca
        </button>
      </div>
    </div>
    <div class="card p-4 shadow-sm table-responsive">
      <table class="table table-vaga-zero table-hover ">
        <thead>
          <tr>
            <th scope="col">Exportar</th>
            <th scope="col">Nome do Paciente</th>
            <th scope="col">Dados clínicos</th>
            <th scope="col">Tipo de Ambulancia</th>
            <th scope="col">Tipo de Urgência</th>
            <th scope="col">AP Solicitante</th>
            <th scope="col">Unidade Solicitante</th>
            <th scope="col">AP Destino</th>
            <th scope="col">Unidade Destino</th>
            <th scope="col">Data de Solicitação</th>
            <th scope="col">Status</th>
          </tr>
          <tr class="linha-filtros-coluna">
            <th></th>
            <th>
              <input
                v-model="filtrosColuna.paciente"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="Buscar paciente..."
                @keyup.enter="filtrar"
              />
            </th>
            <th></th>
            <th>
              <input
                v-model="filtrosColuna.tipoAmbulancia"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="Buscar tipo..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.tipoUrgencia"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="Buscar urgência..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.apSolicitante"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="AP..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.unidadeSolicitante"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="Buscar unidade..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.apDestino"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="AP..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.unidadeDestino"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="Buscar destino..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.dataSolicitacao"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="dd/mm/aaaa..."
                @keyup.enter="filtrar"
              />
            </th>
            <th>
              <input
                v-model="filtrosColuna.status"
                type="text"
                class="form-control form-control-sm filtro-coluna"
                placeholder="Buscar status..."
                @keyup.enter="filtrar"
              />
            </th>
          </tr>
        </thead>
        <tbody>
          <template v-if="solicitacaoStore.historico?.data?.length > 0">
            <tr v-for="item in solicitacaoStore.historico.data" :key="item.id">
              <td><img class="iconeLiberar" src="/img/ico-pdf.png" alt="PDF" /></td>
              <td>{{ item.paciente?.nome }}</td>
              <td>
                <img class="iconeLiberar" @click="openMyModal(item.id, '1')" src="/img/icone_dados_clinicos_user.svg" alt="Dados Clinicos" />
              </td>
              <td>{{ item.tipo_ambulancia?.tipo ?? item.tipoAmbulancia }}</td>
              <td>{{ item.tipoUrgencia ?? item.tipo_urgencia?.descricao }}</td>
              <td>{{ item.unidade_solicitante?.DIST_SANIT }}</td>
              <td>{{ item.unidade_solicitante?.NOME_FANTA }}</td>
              <td>{{ item.regulacao?.unidade_executante?.DIST_SANIT }}</td>
              <td>{{ item.regulacao?.unidade_executante?.NOME_FANTA }}</td>
              <td>{{ formattedDate(item.dhSolicitacao) }}</td>
              <td>{{ item.status_sol?.descricao }}</td>
            </tr>
          </template>
          <tr v-else>
            <td colspan="11" class="text-center">Nenhuma solicitação encontrada para os filtros aplicados.</td>
          </tr>
        </tbody>
      </table>

      <Paginate
        :pagination="solicitacaoStore.historico"
        :fetch-action="solicitacaoStore.getHistorico"
        :param-filter="filtrosAtivos"
      />

      <vue-modality
      class="dadosClinicos"
      ref="modalDadosClinicos"
      centered
      width="890px"
      title=""
      hide-cancel
      ok-title="Fechar"
      @ok="modalDadosClinicos?.hide()"
    >
      <DadosClinicos :item="itemSelecionado" />
    </vue-modality>
    
    </div>
  </div>
</template>
<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import axios from "@/axios/axios-api";
import { useBaseStore } from "@/stores/base";
import { useSolicitacaoStore } from "@/stores/solicitacao";
import DadosClinicos from "../../regularSolicitacao/modais/DadosClinicos.vue";
import Paginate from "@/components/shared/Paginate.vue";
import { formattedDate, getDetailsByOpcaoCargo } from "@/utils/formatters";
import { exportToXlsx } from "@/utils/exportXlsx";

import { format, startOfMonth, subMonths } from "date-fns";
import { ptBR } from "date-fns/locale";

const hoje = new Date();
const dFinal = ref(hoje);
const dInicial = ref(startOfMonth(hoje));
const totalPorPagina = ref(20);
const exportandoExcel = ref(false);
let debounceTimer = null;

const baseStore = useBaseStore();
const solicitacaoStore = useSolicitacaoStore();
const modalDadosClinicos = ref(null);
const itemSelecionado = ref(null);

const filtrosColuna = reactive({
  paciente: "",
  tipoAmbulancia: "",
  tipoUrgencia: "",
  apSolicitante: "",
  unidadeSolicitante: "",
  apDestino: "",
  unidadeDestino: "",
  dataSolicitacao: "",
  status: "",
});

const possuiFiltroColuna = computed(() =>
  Object.values(filtrosColuna).some((v) => String(v || "").trim() !== "")
);

const limparFiltrosColuna = () => {
  Object.keys(filtrosColuna).forEach((chave) => {
    filtrosColuna[chave] = "";
  });
  filtrar();
};

const montarFiltros = () => {
  const filtros = {
    dataInicio: format(dInicial.value || startOfMonth(hoje), "yyyy-MM-dd"),
    dataFim: format(dFinal.value || hoje, "yyyy-MM-dd"),
    totalPorPagina: totalPorPagina.value,
  };

  Object.entries(filtrosColuna).forEach(([chave, valor]) => {
    const texto = String(valor ?? "").trim();
    if (texto !== "") {
      filtros[chave] = texto;
    }
  });

  return filtros;
};

const filtrosAtivos = ref(montarFiltros());

const dataMinimaDe = computed(() => {
  return dFinal.value ? subMonths(dFinal.value, 3) : subMonths(hoje, 3);
});

const dataMaximaDe = computed(() => {
  return dFinal.value ? dFinal.value : hoje;
});

watch(dFinal, (novaDataPara) => {
  if (!novaDataPara) {
    dFinal.value = hoje;
    return;
  }

  const limiteMinimo = subMonths(novaDataPara, 3);

  if (!dInicial.value || dInicial.value > novaDataPara) {
    dInicial.value = startOfMonth(novaDataPara);
  } else if (dInicial.value < limiteMinimo) {
    dInicial.value = limiteMinimo;
  }
});

const filtrar = () => {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  filtrosAtivos.value = montarFiltros();
  solicitacaoStore.getHistorico({
    ...filtrosAtivos.value,
    page: 1,
  });
};

watch(
  filtrosColuna,
  () => {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      filtrar();
    }, 500);
  },
  { deep: true }
);

onBeforeUnmount(() => {
  if (debounceTimer) clearTimeout(debounceTimer);
});

const formatarDataExcel = (valor) => {
  if (!valor) return "";
  const formatted = formattedDate(valor);
  return formatted === " - " ? "" : formatted;
};

const formatarSexo = (sexo) => {
  if (String(sexo) === "1") return "Masculino";
  if (String(sexo) === "2") return "Feminino";
  return sexo ? String(sexo) : "";
};

const formatarIdade = (paciente) => {
  if (!paciente) return "";
  if (paciente.iddMeses) return `${paciente.iddMeses} meses`;
  if (paciente.idade !== null && paciente.idade !== undefined && paciente.idade !== "") {
    return `${paciente.idade} anos`;
  }
  return "";
};

const formatarTesteAntigeno = (valor) => {
  if (valor == 1) return "Sem Informação";
  if (valor == 2) return "Positivo";
  if (valor == 3) return "Negativo";
  return valor ?? "";
};

const buscarTodosRegistrosParaExportacao = async (filtrosExportacao) => {
  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const perPage = 500;
  const primeiraResp = await axios.post(
    `/solicitacao/getHistoricoGeral`,
    {
      ...filtrosExportacao,
      exportar: true,
      totalPorPagina: perPage,
      page: 1,
    },
    config
  );

  if (!primeiraResp.data?.success) {
    throw new Error(primeiraResp.data?.content || "Não foi possível obter os dados.");
  }

  const content = primeiraResp.data.content || {};
  const acumulados = Array.isArray(content.data) ? [...content.data] : [];
  const totalPaginas = Number(content.last_page) || 1;

  for (let pagina = 2; pagina <= totalPaginas; pagina++) {
    const resp = await axios.post(
      `/solicitacao/getHistoricoGeral`,
      {
        ...filtrosExportacao,
        exportar: true,
        totalPorPagina: content.per_page || perPage,
        page: pagina,
      },
      config
    );
    if (resp.data?.success && Array.isArray(resp.data.content?.data)) {
      acumulados.push(...resp.data.content.data);
    }
  }

  return acumulados;
};

const exportarExcel = async () => {
  if (exportandoExcel.value) return;
  exportandoExcel.value = true;
  baseStore.loading = true;

  try {
    const filtrosExportacao = montarFiltros();
    const registrosFiltrados = await buscarTodosRegistrosParaExportacao(filtrosExportacao);

    if (registrosFiltrados.length === 0) {
      baseStore.error = {
        status: false,
        msg: "Nenhuma solicitação encontrada para exportar com os filtros aplicados.",
      };
      return;
    }

    const headers = [
      "Nº da Solicitação",
      "Data/Hora Solicitação",
      "Status",
      "Classificação de Risco",
      "Tipo de Ambulância",
      "Tipo de Urgência",
      "Nome do Paciente",
      "CPF / DNV",
      "Justificativa Ausência CPF",
      "Idade",
      "Sexo",
      "CID-10",
      "PA (mmHg)",
      "FC (bpm)",
      "FR (irpm)",
      "Temperatura (ºC)",
      "Glasgow",
      "Peso (Kg)",
      "Ventilação",
      "Teste Antígeno COVID",
      "Hipótese Diagnóstica",
      "Histórico",
      "Observações",
      "AP Solicitante",
      "CNES Solicitante",
      "Unidade Solicitante",
      "Telefone Unidade Solicitante",
      "Médico Solicitante",
      "Conselho / CRM",
      "Telefone do Médico",
      "AP Destino",
      "CNES Destino",
      "Unidade Destino",
      "Telefone Unidade Destino",
      "Data/Hora Regulação",
      "Médico Regulador",
      "Definição do Regulador",
      "Data/Hora Definição",
      "Frota",
      "Placa",
      "Tipo Ambulância Liberada",
      "Tempo Estimado (min)",
      "Motorista",
      "Telefone Motorista",
      "Médico da Equipe",
      "Enfermeiro da Equipe",
      "Técnico de Enfermagem",
      "Telefone Técnico(a)",
      "Hora Liberação",
      "Chegada à Solicitante",
      "Saída da Solicitante",
      "Chegada ao Destino",
      "Saída do Destino / Finalização",
      "Data/Hora Cancelamento",
      "Profissional Cancelamento",
      "Motivo Cancelamento",
    ];

    const rows = registrosFiltrados.map((item) => {
      const motorista = getDetailsByOpcaoCargo(item, 1)[0];
      const medicoEquipe = getDetailsByOpcaoCargo(item, 2)[0];
      const enfermeiro = getDetailsByOpcaoCargo(item, 3)[0];
      const tecnico = getDetailsByOpcaoCargo(item, 4)[0];
      const tempos = item.regulacao?.disparo?.tempos_disparo || [];

      return [
        item.id ?? "",
        formatarDataExcel(item.dhSolicitacao),
        item.status_sol?.descricao ?? "",
        item.classificacaoRisco ?? "",
        item.tipo_ambulancia?.tipo ?? item.tipoAmbulancia ?? "",
        item.tipoUrgencia ?? item.tipo_urgencia?.descricao ?? "",
        item.paciente?.nome ?? "",
        item.paciente?.cpfPaciente ?? "",
        item.paciente?.justificativa ?? "",
        formatarIdade(item.paciente),
        formatarSexo(item.paciente?.sexo),
        item.cid10 ?? "",
        item.pa ?? "",
        item.fc ?? "",
        item.fr ?? "",
        item.temp ?? "",
        item.glasgowValor ?? "",
        item.peso ?? "",
        item.ventilacao ?? "",
        formatarTesteAntigeno(item.testeAntigeno),
        item.hipoteseDiagnostica ?? "",
        item.historico ?? "",
        item.observacao ?? item.observações ?? "",
        item.unidade_solicitante?.DIST_SANIT ?? "",
        item.cnesSolicitante ?? item.unidade_solicitante?.COD_UB ?? "",
        item.unidade_solicitante?.NOME_FANTA ?? "",
        item.unidade_solicitante?.TELEFONE ?? "",
        item.nomeProfissional ?? "",
        item.conselhoProfissional ?? "",
        item.telefoneProfissional ?? "",
        item.regulacao?.unidade_executante?.DIST_SANIT ?? "",
        item.regulacao?.unidade_executante?.COD_UB ?? item.regulacao?.cnesExecutante ?? "",
        item.regulacao?.unidade_executante?.NOME_FANTA ?? "",
        item.regulacao?.unidade_executante?.TELEFONE ?? "",
        formatarDataExcel(item.regulacao?.dhRegulacao),
        item.regulacao?.medicoRegulador ?? "",
        item.regulacao?.definicaoRegulador ?? "",
        formatarDataExcel(item.regulacao?.dhDefinicao),
        item.regulacao?.disparo?.equipe?.ambulancia?.frota ?? "",
        item.regulacao?.disparo?.equipe?.ambulancia?.placa ?? "",
        item.regulacao?.disparo?.equipe?.ambulancia?.tipo ?? "",
        item.regulacao?.disparo?.tempoEstimado ?? "",
        motorista?.nome ?? "",
        motorista?.telefone ?? "",
        medicoEquipe?.nome ?? "",
        enfermeiro?.nome ?? "",
        tecnico?.nome ?? "",
        tecnico?.telefone ?? "",
        formatarDataExcel(tempos[0]?.dataHora),
        formatarDataExcel(tempos[1]?.dataHora),
        formatarDataExcel(tempos[2]?.dataHora),
        formatarDataExcel(tempos[3]?.dataHora),
        formatarDataExcel(tempos[4]?.dataHora),
        formatarDataExcel(item.dadosCancelamento?.timestamp),
        item.dadosCancelamento?.profissional ?? "",
        item.dadosCancelamento?.motivo ?? item.motivoCancelamento ?? "",
      ];
    });

    exportToXlsx({
      headers,
      rows,
      fileName: `historico_vaga_zero_${filtrosExportacao.dataInicio}_a_${filtrosExportacao.dataFim}.xlsx`,
      sheetName: "Historico Vaga Zero",
    });
  } catch (e) {
    baseStore.error = {
      status: false,
      msg: `Erro ao exportar Excel (${e.message})`,
    };
  } finally {
    exportandoExcel.value = false;
    baseStore.loading = false;
  }
};

onMounted(() => {
  filtrar();
});

const openMyModal = (id, iconNumber) => {
  const lista = solicitacaoStore.historico?.data || [];
  const solicitacao = lista.find((item) => item.id === id);

  itemSelecionado.value = null;
  if (solicitacao) {
    itemSelecionado.value = { ...solicitacao, iconeSelect: iconNumber };
    modalDadosClinicos.value?.open();
  }
};
</script>
<style>
.regular .vue-modality-dialog {
  height: 85vh;
  overflow: hidden !important;
}

.regular .vm-body {
  display: flex;
  flex-direction: column;
  max-height: 100%;
}

.regular .modal-regular-container {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  margin-bottom: 20px;
}

.dadosClinicos .vue-modality-dialog {
  max-height: 85vh;
}

.trCancelado {
  --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
  --bs-table-bg: #99ff99 !important;
}

.trLiberar {
  --bs-table-bg: #a9d3ff !important;
}

.trEmRegula {
  --bs-table-bg: #fdfd9f !important;
}

.trAguardando {
  --bs-table-bg: #a9d3ff !important;
}

.trAguardandoLiberacao {
  --bs-table-bg: #a9d3ff !important;
}

.trNormal {
  --bs-table-bg: #f2f1f3 !important;
}

.repetido {
  color: red;
}

.table-vaga-zero {
  border-collapse: separate;
  border-spacing: 4px;
}

.table-vaga-zero th,
td {
  padding: 0.75rem;
  vertical-align: middle;
  border-top: 0 !important;
  border-collapse: separate;
  border-spacing: 4px;
  /* background-color: #aeaeae; */
  /* cursor: pointer; */
}

.bg-transparent {
  background-color: transparent !important;
}

.table-vaga-zero thead th {
  border: 0 !important;
  background-color: #013a80;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  color: #fff;
  font-weight: 500;
  padding: 6px !important;
  /* cursor: default; */
}

.table-vaga-zero thead tr.linha-filtros-coluna th {
  background-color: #e9eef5;
  border-radius: 0;
  padding: 4px !important;
}

.filtro-coluna {
  min-width: 90px;
  font-size: 0.8rem;
}

.unidade {
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
}

.table-vaga-zero tbody td {
  border: 0 !important;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
}

.cancelarSolicitacao .vue-modality-dialog {
  max-height: 35vh;
}

.iconeLiberar {
  height: 40px;
  cursor: pointer;
}

.iconeInativo {
  height: 40px;
  cursor: default;
}

.chat-container {
  max-height: 400px;
  overflow-y: auto;
  padding: 0;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f5f5f5;
}

.chat-message {
  max-width: 70%;
  margin: 10px 5px;
  padding: 10px;
  border-radius: 10px;
  word-wrap: break-word;
  position: relative;
}

.message-left {
  background-color: #e0e0e0;
  text-align: left;
  border-bottom-left-radius: 0;
  margin-right: auto;
}

.message-right {
  background-color: #d1f7c4;
  text-align: right;
  border-bottom-right-radius: 0;
  margin-left: auto;
}

.timestamp {
  font-size: 0.8em;
  color: #888;
  position: absolute;
  bottom: 5px;
  right: 10px;
  padding: 0;
}

.no-messages {
  text-align: center;
  color: gray;
  padding: 20px;
  font-style: italic;
}
</style>