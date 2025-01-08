<template>
  <div>
    <Titulo nome="Informações Básicas" />
  </div>

  <div class="row">
    <div class="col-sm-12">
      <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
        <tr v-if="item.regulacao">
          <td class="text-start label">Nº do Protocolo</td>
          <td>{{ item.regulacao.protocolo }}</td>
        </tr>
        <tr v-else>
          <td class="text-start label">Nº do Protocolo</td>
          <td>Não disponível</td>
        </tr>
        <tr>
          <td class="text-start label">Tipo de Transferência</td>
          <td>
            {{ tipoTransferencia }}
          </td>
        </tr>
        <tr>
          <td class="text-start label">Data/hora no Destino</td>
          <td>
            {{ item.dhDestino }}
          </td>
        </tr>
        <tr>
          <td class="text-start label">Tipo de ambulância</td>
          <td>
            {{ tipoAmbulancia }}
          </td>
        </tr>
        <tr v-if="item.regulacao">
          <td class="text-start label">Número da Frota</td>
          <td>
            Setar número da frota
          </td>
        </tr>
        <tr v-else>
          <td class="text-start label">Número da Frota</td>
          <td>
            Não disponível
          </td>
        </tr>
        <tr>
          <td class="text-start label">Unidade Solicitante</td>
          <td>
            {{ item.origem.nomeUnidade }}
          </td>
        </tr>
        <tr v-if="item.regulacao">
          <td class="text-start label">Autorizador</td>
          <td>
            Setar autorizador
          </td>
        </tr>
        <tr v-else>
          <td class="text-start label">Número da Frota</td>
          <td>
            Não disponível
          </td>
        </tr>
      </table>
    </div>
    
    <div>
      <Titulo nome="Informações do Paciente" />
    </div>
    
    <div class="row">
      <div class="col-sm-12">
        <table class="table-dados-clinicos table table-vaga-zero text-start">

          <tr v-if="item.transf_proced_hospitalar.idProcedimento">
            <td class="text-start label" colspan="1">Tipo de Procedimento</td>
            <td colspan="5">{{ tipoProcedimento }}</td>
          </tr>

          <tr>
            <td class="text-start label" colspan="1">Nome</td>
            <td colspan="3">{{ item.paciente.nome }}</td>
            <td class="text-start label" colspan="1">Idade</td>
            <td v-if="item.paciente.idade > 0" colspan="1">{{ item.paciente.idade }} anos</td>
            <td v-if="item.paciente.iddMeses == '1'" colspan="1">{{ item.paciente.iddMeses }} mês</td>
            <td v-if="item.paciente.iddMeses" colspan="1">{{ item.paciente.iddMeses }} meses</td>
          </tr>

          <tr>
            <td class="text-start label" colspan="1">Sexo</td>
            <td v-if="item.paciente.sexo =='1'" colspan="1">Masculino</td>
            <td v-if="item.paciente.sexo =='2'" colspan="1">Feminino</td>

            <template v-if="item.paciente.cpfPaciente">
              <td class="text-start label" colspan="1">CPF</td>
              <td colspan="3">{{ item.paciente.cpfPaciente }}</td>  
            </template>
            <template v-else>
              <td class="text-start label" colspan="2">Justificativa de ausência de CPF</td>
              <td colspan="2">{{ item.paciente.justificativa }}</td>
            </template>
            <!-- <td class="text-start label">CNS</td>
            <td></td> -->
          </tr>

          <tr>
            <td class="text-start label-clinico" colspan="1">PA</td>
            <td colspan="1">{{ item.pa }} mmHg</td>

            <td class="text-start label-clinico" colspan="1">FC</td>
            <td colspan="1">{{ item.fc }} bpm</td>

            <td class="text-start label-clinico" colspan="1">FR</td>
            <td colspan="1">{{ item.fr }} irpm</td>
          </tr>

          <tr>
            <td class="text-start label-clinico" colspan="1">
              Temperatura
            </td>
            <td>{{ item.temp }} ºC</td>

            <td class="text-start label-clinico" colspan="1">Glasgow</td>
            <td colspan="1">
              {{ item.glasgowValor }}
            </td>

            <td class="text-start label-clinico" colspan="1">Peso</td>
            <td>{{ item.peso }} Kg</td>
          </tr>
          <tr>
            <td class="text-start label" colspan="2">
              Telefone Unidade Solicitante
            </td>
            <!-- <td colspan="4">{{ item.unidade_solicitante.TELEFONE }}</td> -->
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
            <td class="text-start label" colspan="2">
              Hipótese diagnóstica
            </td>
            <td colspan="4" style="white-space: pre-line">
              {{ item.hipoteseDiagnostica }}
            </td>
          </tr>
          <tr>
            <td class="text-start label" colspan="2">Histórico</td>
            <td colspan="4">
              {{ item.historico }}
            </td>
          </tr>
          <tr>
            <td class="text-start label" colspan="2">Observações</td>
            <td v-if="item.observações" colspan="4">
              {{ item.observacao }}
            </td>
            <td v-else colspan="4">Sem observações</td>
          </tr>
        </table>
      </div>
    </div>

    <pre>
      {{ item }}
    </pre>


  </div>
</template>

<script setup>
import Titulo from "../../layout/Titulo.vue";

// const props = defineProps(["item"]);
const props = defineProps(['item', 'tipoAmbulancia', 'tipoTransferencia', 'tipoProcedimento']);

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

.table-vaga-zero tbody td {
  border: 0 !important;
  color: #000;
  font-weight: 400;
  padding: 6px !important;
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
</style>