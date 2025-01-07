<template>
  <div id="modalContent" class="col-sm-11">
    <div class="box-timeline">
      <div class="timeline-title text-center mb-2">
        Solicitação de Ambulância
      </div>
      <div class="item-timeline">
        <div>
          <span><strong> Data e Hora: </strong></span>{{ formattedDate(itemTimeline.dhSolicitacao) }}
        </div>
        <div>
          <span><strong> Nome Paciente: </strong></span>{{ itemTimeline.paciente.nome }}
        </div>
        <div>
          <span><strong> Unidade Solicitante: </strong></span>{{ itemTimeline.unidade_solicitante.NOME_FANTA }}
        </div>
        <div v-if="itemTimeline.regulacao">
          <span><strong> Unidade Destino: </strong></span>{{ itemTimeline.regulacao.unidade_executante.NOME_FANTA }}
        </div>
        <div v-else>Sem Unidade de Destino</div>
        <div>
          <span><strong> Médico Solicitante: </strong></span>{{ itemTimeline.nomeProfissional }} - <span><strong> CRM:
            </strong></span>
          {{ itemTimeline.conselhoProfissional }}
        </div>
        <div>
          <span><strong> Tipo de urgência: </strong></span>{{ itemTimeline.tipo_urgencia.descricao }}
        </div>
        <div>
          <span><strong> Prioridade: </strong></span>{{ itemTimeline.classificacaoRisco }}
        </div>
        <div>
          <span><strong> Tipo de Ambulância: </strong></span>{{ itemTimeline.tipo_ambulancia.tipo }}
        </div>
      </div>
    </div>

    <div v-if="itemTimeline.regulacao && (itemTimeline.statusSolicitacao > 1 && itemTimeline.statusSolicitacao != 8)">
      <div class="linha-azul-vertical"></div>
      <div class="box-timeline">
        <div class="timeline-title text-center mb-2">
          Regulação da Ambulância
        </div>
        <div class="item-timeline">
          <div>
            <span><strong> Data e Hora: </strong> </span>{{ formattedDate(itemTimeline.regulacao.dhRegulacao) }}
          </div>
          <div>
            <span><strong> Médico Regulador: </strong> </span>{{ itemTimeline.regulacao.medicoRegulador }}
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
            <span><strong> Data e Hora: </strong> </span> {{ formattedDate(itemTimeline.dadosCancelamento.timestamp) }}
          </div>
          <div>
            <span><strong> Médico Regulador: </strong> </span> {{ itemTimeline.dadosCancelamento.profissional }}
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
            <span><strong> Data e Hora: </strong> </span>{{
              formattedDate(
                itemTimeline.regulacao.disparo.tempos_disparo[0].dataHora
              )
            }}
          </div>
          <div>
            <span><strong> Tipo da ambulância liberada: </strong> </span>{{
              itemTimeline.regulacao.disparo.equipe.ambulancia.tipo }}
          </div>
          <div>
            <span><strong> Motorista: </strong> </span>
            <span v-if="
              itemTimeline.regulacao.disparo.equipe.profissional[0].idOpcaoCargo == '1'
            ">
            {{
              itemTimeline.regulacao.disparo.equipe.profissional[0].nome
            }}
            </span>
          </div>
          <div>
            <span><strong> Telefone: </strong> </span>
            <span v-if="
              itemTimeline.regulacao.disparo.equipe
                .profissional[0].idOpcaoCargo == '1'
            ">
            {{
              itemTimeline.regulacao.disparo.equipe.
                profissional[0].telefone
            }}
            </span>
          </div>
          <div>
            <span><strong> Frota: </strong> </span>
            {{ itemTimeline.regulacao.disparo.equipe.ambulancia.frota }}
          </div>
          <div>
            <span><strong> Unidade de Destino liberada: </strong> </span>
            {{ itemTimeline.regulacao.unidade_executante.NOME_FANTA }}
          </div>
          <div>
            <span><strong> Nome do disparador: </strong> </span>
            {{
              itemTimeline.regulacao.disparo.tempos_disparo[0].cpfProfissional
            }}
          </div>
          <div>
            <span><strong> Previsão de chegada: </strong> </span>
            {{ calculaHoraEstimada(itemTimeline.regulacao.disparo.tempos_disparo[0].dataHora) }}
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
            <span><strong> Data e Hora: </strong> </span>
            <span v-if="itemTimeline.regulacao.disparo.tempos_disparo[1].dataHora">
              {{ formattedDate(itemTimeline.regulacao.disparo.tempos_disparo[1].dataHora) }}
            </span>
          </div>
          <div>
            <span><strong> HEC: Como fazer?</strong> </span>
            <!-- {{calculaHoraEstimada(itemTimeline.regulacao.disparo.tempos_disparo[1].dataHora) }}  -->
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
            <span><strong> Data e Hora: </strong> </span>
            <span v-if="itemTimeline.regulacao.disparo.tempos_disparo[2].dataHora">
              {{ formattedDate(itemTimeline.regulacao.disparo.tempos_disparo[2].dataHora) }}
            </span>
          </div>
          <div>
            <span><strong> Atraso: </strong> </span> Como fazer?
          </div>
          <div>
            <span><strong> Tempo de Permanência no Destino: </strong> </span>
            Como fazer?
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
            <span><strong> Data e Hora: </strong> </span>
            <span v-if="itemTimeline.regulacao.disparo.tempos_disparo[3].dataHora">
              {{ formattedDate(itemTimeline.regulacao.disparo.tempos_disparo[3].dataHora) }}
            </span>
          </div>
          <div>
            <span><strong> Atraso: </strong> </span> Como fazer?
          </div>
          <div>
            <span><strong> Retorno à Central: </strong> </span>
            Como fazer?
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="row">
    <div class="col-1">

    </div>
    <div class="col-2">
      <button class="btn btn-danger mt-3" @click="exportToPDF"><i class="bi bi-file-pdf"></i> Exportar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Titulo from "../../layout/Titulo.vue";
import moment from "moment";
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const props = defineProps(["itemTimeline"]);

const exportToPDF = async () => {
  const modalContent = document.getElementById('modalContent')
  if (modalContent) {
    const canvas = await html2canvas(modalContent)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF()
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()

    const margin = 15
    const contentWidth = pageWidth - margin * 2
    const contentHeight = (canvas.height * contentWidth) / canvas.width

    pdf.setTextColor(0, 73, 128)
    pdf.setFontSize(20)
    pdf.text('Timeline', pageWidth / 2, margin, { align: 'center' })
    
    pdf.setDrawColor(0, 73, 128)

    pdf.setLineWidth(0.7)
    pdf.line(margin, margin + 5, pageWidth - margin, margin + 5)

    pdf.addImage(imgData, 'PNG', margin, margin + 10, contentWidth, contentHeight)

    const fileName = `Histórico - ${props.itemTimeline.paciente.nome}.pdf`

    pdf.save(fileName)
  }
}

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

const calculaHoraEstimada = (item) => {
  return moment(item)
    .add(props.itemTimeline.regulacao.disparo.tempoEstimado, "minute")
    .format("HH:mm");
};

</script>

<style>
.box-timeline {
  background-color: whitesmoke;
  border-radius: 20px;
  /* max-width: 80%; */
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
  left: 360px;
  width: 20px;
  height: 38px;
  background-color: #004980;
}
</style>