<template>
  <div id="modalContent" class="col-md-11 col-12">
    <div class="box-timeline">
      <div class="timeline-title text-center mb-2">
        Solicitação de Ambulância
      </div>
      <div class="item-timeline">
        <div>
          <span><strong> Data e Hora: </strong></span>{{ formattedDate(itemTimeline.dhSolicitacao) }}
        </div>
        <div>
          <span><strong> Nome Paciente: </strong></span>{{ itemTimeline.paciente?.nome }}
        </div>
        <div>
          <span><strong> Unidade Solicitante: </strong></span>{{ itemTimeline.unidade_solicitante?.NOME_FANTA }}
        </div>
        <div v-if="itemTimeline.regulacao?.unidade_executante">
          <span><strong> Unidade Destino: </strong></span>{{ itemTimeline.regulacao.unidade_executante.NOME_FANTA }}
        </div>
        <div v-else>Sem Unidade de Destino</div>
        <div>
          <span><strong> Médico Solicitante: </strong></span>{{ itemTimeline.nomeProfissional }} -
          <span><strong> CRM: </strong></span>{{ itemTimeline.conselhoProfissional }}
        </div>
        <div>
          <span><strong> Tipo de urgência: </strong></span>{{ itemTimeline.tipo_urgencia?.descricao ?? itemTimeline.tipo_urgencia ?? itemTimeline.tipoUrgencia }}
        </div>
        <div>
          <span><strong> Prioridade: </strong></span>{{ itemTimeline.classificacaoRisco }}
        </div>
        <div>
          <span><strong> Tipo de Ambulância: </strong></span>{{ itemTimeline.tipo_ambulancia?.tipo ?? itemTimeline.tipoAmbulancia }}
        </div>
      </div>
    </div>

    <div v-if="itemTimeline.regulacao && itemTimeline.statusSolicitacao > 1 && itemTimeline.statusSolicitacao != 8">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">
          Regulação da Ambulância
        </div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong></span>{{ formattedDate(itemTimeline.regulacao.dhRegulacao) }}
          </div>
          <div>
            <span><strong> Médico Regulador: </strong></span>{{ itemTimeline.regulacao.medicoRegulador }}
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="itemTimeline.statusSolicitacao == 0">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">
          Solicitação Cancelada
        </div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong></span>{{ formattedDate(itemTimeline.dadosCancelamento?.timestamp) }}
          </div>
          <div>
            <span><strong> Médico Regulador: </strong></span>{{ itemTimeline.dadosCancelamento?.profissional }}
          </div>
        </div>
      </div>
    </div>

    <div v-if="itemTimeline.statusSolicitacao > 2 && itemTimeline.statusSolicitacao != 8">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">
          Liberação pela Central
        </div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong></span>{{
              formattedDate(itemTimeline.regulacao?.disparo?.tempos_disparo?.[0]?.dataHora)
            }}
          </div>
          <div>
            <span><strong> Tipo da ambulância liberada: </strong></span>{{
              itemTimeline.regulacao?.disparo?.equipe?.ambulancia?.tipo
            }}
          </div>
          <div>
            <span><strong> Motorista: </strong></span>
            <span v-if="itemTimeline.regulacao?.disparo?.equipe?.profissional?.[0]?.idOpcaoCargo == '1'">
              {{ itemTimeline.regulacao.disparo.equipe.profissional[0].nome }}
            </span>
          </div>
          <div>
            <span><strong> Telefone: </strong></span>
            <span v-if="itemTimeline.regulacao?.disparo?.equipe?.profissional?.[0]?.idOpcaoCargo == '1'">
              {{ itemTimeline.regulacao.disparo.equipe.profissional[0].telefone }}
            </span>
          </div>
          <div>
            <span><strong> Frota: </strong></span>
            {{ itemTimeline.regulacao?.disparo?.equipe?.ambulancia?.frota }}
          </div>
          <div>
            <span><strong> Unidade de Destino liberada: </strong></span>
            {{ itemTimeline.regulacao?.unidade_executante?.NOME_FANTA }}
          </div>
          <div>
            <span><strong> Nome do disparador: </strong></span>
            {{ itemTimeline.regulacao?.disparo?.tempos_disparo?.[0]?.cpfProfissional }}
          </div>
          <div>
            <span><strong> Previsão de chegada: </strong></span>
            {{
              calculaHoraEstimada(
                itemTimeline.regulacao?.disparo?.tempos_disparo?.[0]?.dataHora,
                itemTimeline.regulacao?.disparo?.tempoEstimado
              )
            }}
          </div>
        </div>
      </div>
    </div>

    <div v-if="itemTimeline.statusSolicitacao > 3 && itemTimeline.statusSolicitacao != 8">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">Saída da Solicitante</div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong></span>
            <span v-if="itemTimeline.regulacao?.disparo?.tempos_disparo?.[1]?.dataHora">
              {{ formattedDate(itemTimeline.regulacao.disparo.tempos_disparo[1].dataHora) }}
            </span>
          </div>
          <div>
            <span><strong> HEC: </strong></span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="itemTimeline.statusSolicitacao > 4 && itemTimeline.statusSolicitacao != 8">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">Chegada ao Destino</div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong></span>
            <span v-if="itemTimeline.regulacao?.disparo?.tempos_disparo?.[2]?.dataHora">
              {{ formattedDate(itemTimeline.regulacao.disparo.tempos_disparo[2].dataHora) }}
            </span>
          </div>
          <div>
            <span><strong> Atraso: </strong></span> Como fazer?
          </div>
          <div>
            <span><strong> Tempo de Permanência no Destino: </strong></span> Como fazer?
          </div>
        </div>
      </div>
    </div>

    <div v-if="itemTimeline.statusSolicitacao > 5 && itemTimeline.statusSolicitacao != 8">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">Saída do Destino</div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong></span>
            <span v-if="itemTimeline.regulacao?.disparo?.tempos_disparo?.[3]?.dataHora">
              {{ formattedDate(itemTimeline.regulacao.disparo.tempos_disparo[3].dataHora) }}
            </span>
          </div>
          <div>
            <span><strong> Atraso: </strong></span> Como fazer?
          </div>
          <div>
            <span><strong> Retorno à Central: </strong></span> Como fazer?
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="row">
    <div class="col-md-1 d-none d-md-block"></div>
    <div class="col-md-11 col-12">
      <button class="btn btn-danger mt-3" @click="exportToPDF">
        <i class="bi bi-file-pdf"></i> Exportar
      </button>
    </div>
  </div>
</template>

<script setup>
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { formattedDate, calculaHoraEstimada } from "@/utils/formatters";

const props = defineProps(["itemTimeline"]);

const exportToPDF = async () => {
  const modalContent = document.getElementById("modalContent");
  if (modalContent) {
    const canvas = await html2canvas(modalContent);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();

    const margin = 15;
    const contentWidth = pageWidth - margin * 2;
    const contentHeight = (canvas.height * contentWidth) / canvas.width;

    pdf.setTextColor(0, 73, 128);
    pdf.setFontSize(20);
    pdf.text("Timeline", pageWidth / 2, margin, { align: "center" });

    pdf.setDrawColor(0, 73, 128);
    pdf.setLineWidth(0.7);
    pdf.line(margin, margin + 5, pageWidth - margin, margin + 5);

    pdf.addImage(imgData, "PNG", margin, margin + 10, contentWidth, contentHeight);

    const fileName = `Histórico - ${props.itemTimeline?.paciente?.nome || "Paciente"}.pdf`;
    pdf.save(fileName);
  }
};
</script>

<style>
.box-timeline {
  background-color: whitesmoke;
  border-radius: 20px;
  min-height: 150px;
  padding: 14px;
  position: relative;
  box-sizing: border-box;
  border: 3px solid #004980;
}

.timeline-title {
  background-color: #004980;
  border-radius: 20px;
  color: #fff;
  padding: 7px;
}

.item-timeline {
  color: #004980;
}

.item-timeline div {
  margin-bottom: 7px;
}

.linha-azul-vertical {
  position: relative;
  margin: 0 auto;
  width: 20px;
  height: 38px;
  background-color: #004980;
}

@media (max-width: 768px) {
  .box-timeline {
    border-radius: 14px;
    min-height: auto;
    padding: 10px;
    font-size: 0.85rem;
  }

  .linha-azul-vertical {
    width: 14px;
    height: 24px;
  }
}
</style>
