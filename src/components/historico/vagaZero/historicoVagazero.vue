<template>

  <div class="conteudo-maior-extra">
    <div class="historico-filtros-card mb-4">
      <div class="row align-items-end g-3">
        <div class="col-12 col-sm-6 col-lg-2">
          <label for="de" class="form-label fw-semibold mb-1">Data inicial</label>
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
        <div class="col-12 col-sm-6 col-lg-2">
          <label for="para" class="form-label fw-semibold mb-1">Data final</label>
          <VueDatePicker
            v-model="dFinal"
            :formats="{ input: 'dd/MM/yyyy' }"
            :locale="ptBR"
            :time-config="{ enableTimePicker: false }"
            :auto-apply="true"
            :max-date="hoje"
          />
        </div>
        <div class="col-12 col-sm-6 col-lg-2">
          <label for="totalPorPagina" class="form-label fw-semibold mb-1">
            Itens por página
          </label>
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
        <div class="col-6 col-sm-6 col-lg-2">
          <button
            class="btn btn-primary w-100"
            :disabled="intervaloInvalido"
            @click="filtrar"
          >
            <i class="fas fa-search"></i> Filtrar
          </button>
        </div>
        <div class="col-6 col-sm-6 col-lg-2">
          <button
            class="btn btn-success w-100"
            :disabled="exportandoExcel || intervaloInvalido"
            @click="exportarExcel"
          >
            <i class="fas fa-file-excel"></i>
            {{ exportandoExcel ? "Exportando..." : "Exportar Excel" }}
          </button>
        </div>
        <div v-if="possuiFiltroColuna" class="col-12 col-sm-6 col-lg-2">
          <button
            class="btn btn-outline-secondary w-100"
            @click="limparFiltrosColuna"
          >
            <i class="fas fa-times"></i> Limpar busca
          </button>
        </div>
      </div>

      <div
        class="historico-regra-nota mt-3"
        :class="{ 'is-error': intervaloInvalido }"
        role="note"
      >
        <i
          class="bi"
          :class="intervaloInvalido ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill'"
        ></i>
        <span>
          <strong>Regra para extração:</strong> o intervalo entre a
          <strong>data inicial</strong> e a <strong>data final</strong> deve ser
          de no máximo <strong>{{ LIMITE_DIAS_PERIODO }} dias</strong> para não
          sobrecarregar a extração dos dados.
        </span>
        <span class="historico-dias-badge" :class="{ 'is-error': intervaloInvalido }">
          {{
            diasSelecionados >= 0
              ? `${diasSelecionados} / ${LIMITE_DIAS_PERIODO} dias`
              : "Intervalo inválido"
          }}
        </span>
      </div>
    </div>

    <div class="sms-table-card table-responsive">
      <table class="table table-vaga-zero table-hover">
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
    </div>

    <div class="mt-3">
      <Paginate
        :pagination="solicitacaoStore.historico"
        :fetch-action="solicitacaoStore.getHistorico"
        :param-filter="filtrosAtivos"
      />
    </div>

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

import {
  differenceInCalendarDays,
  format,
  startOfDay,
  startOfMonth,
  subDays,
} from "date-fns";
import { ptBR } from "date-fns/locale";

const LIMITE_DIAS_PERIODO = 90;
const hoje = startOfDay(new Date());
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
  return dFinal.value
    ? subDays(startOfDay(dFinal.value), LIMITE_DIAS_PERIODO)
    : subDays(hoje, LIMITE_DIAS_PERIODO);
});

const dataMaximaDe = computed(() => {
  return dFinal.value ? startOfDay(dFinal.value) : hoje;
});

const diasSelecionados = computed(() => {
  if (!dInicial.value || !dFinal.value) return -1;
  return differenceInCalendarDays(
    startOfDay(dFinal.value),
    startOfDay(dInicial.value)
  );
});

const intervaloInvalido = computed(
  () =>
    diasSelecionados.value < 0 || diasSelecionados.value > LIMITE_DIAS_PERIODO
);

const validarIntervaloDatas = () => {
  if (!dInicial.value || !dFinal.value) {
    baseStore.error = {
      status: false,
      msg: "Informe a data inicial e a data final.",
    };
    return false;
  }

  if (diasSelecionados.value < 0) {
    baseStore.error = {
      status: false,
      msg: "A data inicial não pode ser maior que a data final.",
    };
    return false;
  }

  if (diasSelecionados.value > LIMITE_DIAS_PERIODO) {
    baseStore.error = {
      status: false,
      msg: `O intervalo entre a data inicial e a data final deve ser de no máximo ${LIMITE_DIAS_PERIODO} dias.`,
    };
    return false;
  }

  return true;
};

watch(dFinal, (novaDataPara) => {
  if (!novaDataPara) {
    dFinal.value = hoje;
    return;
  }

  const dataParaNormalizada = startOfDay(novaDataPara);
  const limiteMinimo = subDays(dataParaNormalizada, LIMITE_DIAS_PERIODO);

  if (!dInicial.value || startOfDay(dInicial.value) > dataParaNormalizada) {
    dInicial.value = startOfMonth(dataParaNormalizada);
  } else if (startOfDay(dInicial.value) < limiteMinimo) {
    dInicial.value = limiteMinimo;
  }
});

watch(dInicial, (novaDataDe) => {
  if (!novaDataDe || !dFinal.value) return;

  const dataDeNormalizada = startOfDay(novaDataDe);
  const dataParaNormalizada = startOfDay(dFinal.value);
  const limiteMinimo = subDays(dataParaNormalizada, LIMITE_DIAS_PERIODO);

  if (dataDeNormalizada > dataParaNormalizada) {
    dInicial.value = dataParaNormalizada;
  } else if (dataDeNormalizada < limiteMinimo) {
    dInicial.value = limiteMinimo;
  }
});

const filtrar = () => {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  if (!validarIntervaloDatas()) return;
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
  if (!validarIntervaloDatas()) return;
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
        [
          item.dadosCancelamento?.motivoCancelamento ??
            item.dadosCancelamento?.motivo ??
            item.motivoCancelamento,
          item.dadosCancelamento?.justificativa,
        ]
          .filter((v, idx, arr) => v && arr.indexOf(v) === idx)
          .join(" - "),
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

.historico-filtros-card {
  background-color: var(--background, #ffffff);
  border: 1px solid rgba(2, 6, 24, 0.08);
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 74, 128, 0.04);
}

.historico-regra-nota {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  background-color: #eff6ff;
  border: 1px solid rgba(0, 74, 128, 0.18);
  border-left: 4px solid #004a80;
  color: #14344c;
  font-size: 0.85rem;
  line-height: 1.35;
}

.historico-regra-nota.is-error {
  background-color: #fef2f2;
  border-color: rgba(220, 38, 38, 0.25);
  border-left-color: #dc2626;
  color: #991b1b;
}

.historico-dias-badge {
  margin-left: auto;
  padding: 3px 10px;
  border-radius: 9999px;
  background-color: rgba(0, 74, 128, 0.1);
  color: #004a80;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}

.historico-dias-badge.is-error {
  background-color: rgba(220, 38, 38, 0.14);
  color: #b91c1c;
}

.dark .historico-filtros-card {
  background-color: #1f2326;
  border-color: rgba(255, 255, 255, 0.1);
}

.dark .historico-regra-nota {
  background-color: rgba(1, 154, 194, 0.14);
  border-color: rgba(82, 219, 255, 0.22);
  border-left-color: #52dbff;
  color: #e2e8f0;
}

.dark .historico-regra-nota.is-error {
  background-color: rgba(220, 38, 38, 0.18);
  border-color: rgba(248, 113, 113, 0.3);
  border-left-color: #f87171;
  color: #fecaca;
}

.dark .historico-dias-badge {
  background-color: rgba(82, 219, 255, 0.16);
  color: #52dbff;
}

.dark .historico-dias-badge.is-error {
  background-color: rgba(248, 113, 113, 0.2);
  color: #fca5a5;
}

@media (max-width: 768px) {
  .historico-filtros-card {
    padding: 14px 12px;
  }

  .historico-dias-badge {
    margin-left: 0;
  }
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