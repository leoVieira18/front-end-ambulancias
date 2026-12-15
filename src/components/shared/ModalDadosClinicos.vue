<template>
  <div v-if="item">
    <Titulo v-if="item.iconeSelect == 1" nome="Dados da Solicitação" />
    <Titulo v-if="item.iconeSelect == 2" nome="Dados da Ambulância" />
    <Titulo v-if="item.iconeSelect == 3" nome="Timeline" />
  </div>
  <div v-if="item" class="row g-2">
    <div class="col-md-1 p-0 dados-clinicos-tabs">
      <div
        class="dados-clinicos-tab-btn"
        :class="{ 'is-selected': item.iconeSelect == 1 }"
        style="cursor: pointer"
      >
        <img src="/img/icone_dados_clinicos_user.svg" alt="Dados Clínicos" @click="item.iconeSelect = 1" />
        <div v-if="item.iconeSelect == 1" class="linha-azul-1"></div>
      </div>
      <div
        v-if="props.item.regulacao?.disparo"
        class="dados-clinicos-tab-btn"
        :class="{ 'is-selected': item.iconeSelect == 2 }"
        style="cursor: pointer"
      >
        <img src="/img/icone_ambulancia_vermelha.svg" alt="Dados da Ambulância" @click="item.iconeSelect = 2" />
        <div v-if="item.iconeSelect == 2" class="linha-azul-2"></div>
      </div>
      <div v-else class="dados-clinicos-tab-btn">
        <img src="/img/icone_ambulancia_cinza.svg" alt="Dados da Ambulância" />
      </div>
      <div
        class="dados-clinicos-tab-btn"
        :class="{ 'is-selected': item.iconeSelect == 3 }"
        style="cursor: pointer"
      >
        <img src="/img/icone_timeline.svg" alt="Timeline" @click="item.iconeSelect = 3" />
        <div v-if="item.iconeSelect == 3" class="linha-azul-3"></div>
      </div>
    </div>

    <template v-if="item.iconeSelect == 1">
      <div class="col-md-11 table-responsive">
        <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
          <tbody>
            <tr>
              <td class="text-start label">Nº da Solicitação</td>
              <td>{{ item.id }}</td>
            </tr>
            <tr>
              <td class="text-start label">Data/hora solicitação</td>
              <td>{{ item.dhSolicitacao }}</td>
            </tr>
            <tr>
              <td class="text-start label">Nome</td>
              <td>{{ item.paciente?.nome }}</td>
            </tr>
            <tr>
              <td class="text-start label">Classificação de Risco</td>
              <td>{{ item.classificacaoRisco }}</td>
            </tr>
            <tr>
              <td class="text-start label">Tipo de urgência</td>
              <td>{{ item.tipoUrgencia ?? item.tipo_urgencia?.descricao }}</td>
            </tr>
            <tr>
              <td class="text-start label">CPF / DNV</td>
              <td>{{ item.paciente?.cpfPaciente }}</td>
            </tr>
            <tr>
              <td class="text-start label">CID-10</td>
              <td>{{ item.cid10 }}</td>
            </tr>
            <tr>
              <td class="text-start label">Idade</td>
              <td v-if="item.paciente?.iddMeses">
                {{ item.paciente.iddMeses + " meses" }}
              </td>
              <td v-else>
                {{ item.paciente?.idade + " anos" }}
              </td>
            </tr>
            <tr>
              <td class="text-start label">Sexo</td>
              <td v-if="item.paciente?.sexo == '1'">Masculino</td>
              <td v-else>Feminino</td>
            </tr>
            <tr>
              <td class="text-start label">Nome do Médico</td>
              <td>{{ item.nomeProfissional }}</td>
            </tr>
            <tr>
              <td class="text-start label">Telefone do Médico</td>
              <td>{{ item.telefoneProfissional }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
        <Titulo nome="Dados Clinicos do Paciente" />
      </div>
      <div class="row g-2">
        <div class="col-md-1 p-0 d-none d-md-block"></div>
        <div class="col-md-11 table-responsive">
          <table class="table-dados-clinicos table table-vaga-zero text-start">
            <tbody>
              <tr>
                <td class="text-start label-clinico" colspan="1">PA</td>
                <td colspan="1">{{ item.pa }} mmHg</td>
                <td class="text-start label-clinico" colspan="1">FC</td>
                <td colspan="1">{{ item.fc }} bpm</td>
                <td class="text-start label-clinico" colspan="1">FR</td>
                <td colspan="1">{{ item.fr }} irpm</td>
              </tr>
              <tr>
                <td class="text-start label-clinico" colspan="1">Temperatura</td>
                <td>{{ item.temp }} ºC</td>
                <td class="text-start label-clinico" colspan="1">Glasgow</td>
                <td colspan="1">{{ item.glasgowValor }}</td>
                <td class="text-start label-clinico" colspan="1">Peso</td>
                <td>{{ item.peso }} Kg</td>
              </tr>
              <tr>
                <td class="text-start label" colspan="2">Telefone Unidade Solicitante</td>
                <td colspan="4">{{ item.unidade_solicitante?.TELEFONE }}</td>
              </tr>
              <tr>
                <td class="text-start label" colspan="2">
                  Definição da Regulação pelo Médico Regulador
                </td>
                <td v-if="item.regulacao?.definicaoRegulador" colspan="4">
                  {{ item.regulacao.definicaoRegulador }}
                </td>
                <td v-else colspan="4">-</td>
              </tr>
              <tr>
                <td class="text-start label" colspan="2">Hipótese diagnóstica</td>
                <td colspan="4" style="white-space: pre-line">
                  {{ item.hipoteseDiagnostica }}
                </td>
              </tr>
              <tr>
                <td class="text-start label" colspan="2">Histórico</td>
                <td colspan="4">{{ item.historico }}</td>
              </tr>
              <tr>
                <td class="text-start label" colspan="2">Observações</td>
                <td v-if="item.observações || item.observacao" colspan="4">
                  {{ item.observacao || item.observações }}
                </td>
                <td v-else colspan="4">Sem observações</td>
              </tr>
              <tr v-if="isCancelada">
                <td class="text-start label" colspan="2">Motivo do Cancelamento</td>
                <td colspan="4">
                  {{ motivoCancelamentoTexto || "Não informado" }}
                </td>
              </tr>
              <tr v-if="isCancelada && justificativaCancelamentoTexto">
                <td class="text-start label" colspan="2">
                  Justificativa do Cancelamento
                </td>
                <td colspan="4" style="white-space: pre-line">
                  {{ justificativaCancelamentoTexto }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>

    <template v-if="item.iconeSelect == 2">
      <div class="col-md-11 table-responsive">
        <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
          <tbody>
            <tr>
              <td class="text-start label">Frota</td>
              <td>{{ item.regulacao?.disparo?.equipe?.ambulancia?.frota }}</td>
            </tr>
            <tr>
              <td class="text-start label">Placa</td>
              <td>{{ item.regulacao?.disparo?.equipe?.ambulancia?.placa }}</td>
            </tr>
            <tr>
              <td class="text-start label">Tipo de Ambulância</td>
              <td>{{ item.regulacao?.disparo?.equipe?.ambulancia?.tipo }}</td>
            </tr>
            <tr>
              <td class="text-start label">Hora da Liberação</td>
              <td>{{ item.regulacao?.disparo?.tempos_disparo?.[0]?.dataHora }}</td>
            </tr>
            <tr>
              <td class="text-start label">Classificação de Risco</td>
              <td>{{ item.classificacaoRisco }}</td>
            </tr>
            <tr>
              <td class="text-start label">Motorista</td>
              <td>{{ getDetailsByOpcaoCargo(item, 1)[0]?.nome }}</td>
            </tr>
            <tr>
              <td class="text-start label">Telefone Motorista</td>
              <td>{{ getDetailsByOpcaoCargo(item, 1)[0]?.telefone }}</td>
            </tr>
            <tr v-if="getDetailsByOpcaoCargo(item, 2)[0]?.nome">
              <td class="text-start label">Médico</td>
              <td>{{ getDetailsByOpcaoCargo(item, 2)[0].nome }}</td>
            </tr>
            <tr v-if="getDetailsByOpcaoCargo(item, 3)[0]?.nome">
              <td class="text-start label">Enfermeiro</td>
              <td>{{ getDetailsByOpcaoCargo(item, 3)[0].nome }}</td>
            </tr>
            <tr v-if="getDetailsByOpcaoCargo(item, 4)[0]?.nome">
              <td class="text-start label">Técnico de Enfermagem</td>
              <td>{{ getDetailsByOpcaoCargo(item, 4)[0].nome }}</td>
            </tr>
            <tr>
              <td class="text-start label">Telefone Técnico(a)</td>
              <td>{{ getDetailsByOpcaoCargo(item, 4)[0]?.telefone }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-if="item.iconeSelect == 3">
      <ModalTimeline :itemTimeline="props.item" />
    </template>
  </div>
</template>

<script setup>
import { computed } from "vue";
import Titulo from "@/components/layout/Titulo.vue";
import ModalTimeline from "@/components/shared/ModalTimeline.vue";
import { useBaseStore } from "@/stores/base";
import { getDetailsByOpcaoCargo } from "@/utils/formatters";

const props = defineProps(["item"]);
const baseStore = useBaseStore();

const isCancelada = computed(() => {
  const status = props.item?.status_sol?.cod ?? props.item?.statusSolicitacao;
  return (
    (status !== undefined && status !== null && status !== "" && Number(status) === 0) ||
    Boolean(props.item?.dadosCancelamento)
  );
});

const motivoCancelamentoTexto = computed(() => {
  const dc = props.item?.dadosCancelamento;
  const descricaoDireta =
    dc?.motivo_cancelamento?.descricao ??
    dc?.motivoCancelamento?.descricao ??
    (typeof dc?.motivoCancelamento === "string" ? dc.motivoCancelamento : null) ??
    dc?.descricaoMotivoCancelamento ??
    null;

  if (descricaoDireta && String(descricaoDireta).trim()) {
    return String(descricaoDireta).trim();
  }

  const idMotivo = dc?.idMotivoCancelamento ?? props.item?.idMotivoCancelamento;
  if (idMotivo !== undefined && idMotivo !== null && idMotivo !== "") {
    const lista = baseStore.selects.MotivoCancelamento || [];
    const opcao = lista.find((m) => String(m.id) === String(idMotivo));
    const labelOpcao = opcao?.descricao ?? opcao?.motivo ?? opcao?.nome;
    if (labelOpcao && String(labelOpcao).trim()) {
      return String(labelOpcao).trim();
    }
  }

  const fallback =
    dc?.motivo ?? props.item?.motivoCancelamento ?? dc?.justificativa ?? "";
  return String(fallback).trim();
});

const justificativaCancelamentoTexto = computed(() => {
  const dc = props.item?.dadosCancelamento;
  const justificativa = String(dc?.justificativa ?? "").trim();
  if (!justificativa) return "";
  if (justificativa === motivoCancelamentoTexto.value) return "";
  return justificativa;
});
</script>

<style>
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
  top: 128px;
  left: 53px;
  width: 38px;
  height: 20px;
  background-color: #004980;
}

.linha-azul-2 {
  position: absolute;
  top: 200px;
  left: 58px;
  width: 35px;
  height: 20px;
  background-color: #004980;
}

.linha-azul-3 {
  position: absolute;
  top: 275px;
  left: 58px;
  width: 35px;
  height: 20px;
  background-color: #004980;
}

@media (max-width: 992px) {
  .linha-azul-1,
  .linha-azul-2,
  .linha-azul-3 {
    display: none;
  }
}

@media (max-width: 767.98px) {
  .dados-clinicos-tabs {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 16px;
    padding: 6px 0 10px !important;
    border-bottom: 1px solid rgba(2, 6, 24, 0.08);
    margin-bottom: 8px;
  }

  .dados-clinicos-tab-btn {
    padding: 4px 8px;
    border-radius: 8px;
    border: 2px solid transparent;
  }

  .dados-clinicos-tab-btn.is-selected {
    border-color: #004980;
    background-color: rgba(0, 73, 128, 0.08);
  }

  .dados-clinicos-tab-btn img {
    height: 36px;
  }
}
</style>
