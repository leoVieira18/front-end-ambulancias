<template>
  <div>
    <Titulo nome="Informações Básicas" />
  </div>

  <div class="row">
    <div class="col-sm-12">
      <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
        <tbody>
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
        </tbody>
      </table>
    </div>
  </div>
    
    <div>
      <Titulo nome="Informações do Paciente" />
    </div>
    
    <div class="row">
      <div class="col-sm-12">
        <table class="table-dados-clinicos table table-vaga-zero text-start">
          <tbody>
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
            </tr>
            <tr>
              <td class="text-start label" colspan="2">
                Ventilação
              </td>
              <td colspan="4" style="white-space: pre-line">
                {{ opcaoVentilacao }}
              </td>
            </tr>
            
            <tr>
              <td class="text-start label" colspan="1">
                Equipamentos
              </td>
              <td v-if="item.equipamento[0].idOpEquipamento" colspan="5" style="white-space: pre-line">
                {{ item.equipamento?.filter(equip => [1, 2, 3, 4].includes(equip.idOpEquipamento))
                  .map(equip => {
                  switch (equip.idOpEquipamento) {
                    case 1: return 'Oxímetro';
                    case 2: return `Bombas de Infusão (${equip.qtdBomba})`;
                    case 3: return 'Incubadora';
                    case 4: return `Outros (${equip.descOutros})`;
                  }
                }).join(' / ') }}
              </td>
              <td v-else colspan="5" style="white-space: pre-line">
                Sem equipamentos
              </td>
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
                {{ item.transf_proced_hospitalar.glasglow }}
              </td>

              <td class="text-start label-clinico" colspan="1">Peso</td>
              <td>{{ item.peso }} Kg</td>
            </tr>
            
            <tr>
              <td class="text-start label" colspan="2">
                Hipótese diagnóstica
              </td>
              <td colspan="4" style="white-space: pre-line">
                {{ item.diagnostico }}
              </td>
            </tr>
            
            <!-- <tr>
              <td class="text-start label" colspan="2">
                Telefone Unidade Solicitante
              </td>
              <td>
                {{ item.origem.unidade?.TELEFONE }}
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
            </tr> -->
          </tbody>
        </table>
      </div>
    </div>

    <div>
      <Titulo nome="Informações da Origem" />
    </div>


    <div class="row">
    <div class="col-sm-12">
      <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
        <tbody>
          <tr>
            <td class="text-start label" colspan="2">Tipo Unidade</td>
            <td colspan="2">{{ tipoUnidadeOrigem }}</td>
          </tr>
          <tr>
            <td class="text-start label" colspan="2">Unidade de Origem</td>
            <td colspan="2">
              {{ item.origem.nomeUnidade }}
            </td>
          </tr>
          
          <template v-if="item.origem.idTipoUnidade != 1">
            <tr>
              <td class="text-start label" colspan="2">Endereço</td>
              <td colspan="2">
                {{ item.origem.endereco_unidade?.endereco }}
              </td>
            </tr>
            <tr>
              <td class="text-start label" colspan="1">Bairro</td>
              <td colspan="1">
                {{ item.origem.endereco_unidade?.bairro }}
              </td>
              <td class="text-start label" colspan="1">Município</td>
              <td colspan="1">
                {{ item.origem.endereco_unidade?.municipio }}
              </td>
            </tr>
          </template>

          <tr>
            <td class="text-start label" colspan="1">Enfermaria</td>
            <td colspan="1">
              {{ item.transf_proced_hospitalar.enfermariaOrigem }}
            </td>
            <td class="text-start label" colspan="1">Número do Leito</td>
            <td colspan="1">
              {{ item.transf_proced_hospitalar.leitoOrigem }}
            </td>
          </tr>
          <tr>
            <td class="text-start label" colspan="1">Médico Assistente</td>
            <td colspan="1">
              {{ item.transf_proced_hospitalar.medicoAssistenteOrigem }}
            </td>
            <td class="text-start label" colspan="1">CRM</td>
            <td colspan="1">
              {{ item.transf_proced_hospitalar.crmMedicoAsstOrigem }}
            </td>
          </tr>
          <tr>
            <td class="text-start label" colspan="1">Contato</td>
            <td colspan="1">
              {{ item.transf_proced_hospitalar.nomeContatoOrigem }}
            </td>
            <td class="text-start label" colspan="1">Telefone Contato</td>
            <td colspan="1">
              {{ item.transf_proced_hospitalar.telContatoOrigem }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    </div>

    <div>
      <Titulo nome="Informações do Destino" />
    </div>


    <div class="row">
    <div class="col-sm-12">
      <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
        <tbody>
          <tr>
            <td class="text-start label" colspan="2">Tipo Unidade</td>
            <td colspan="2">{{ tipoUnidadeDestino }}</td>
          </tr>
          <tr>
            <td class="text-start label" colspan="2">Unidade de Destino</td>
            <td colspan="2">
              {{ item.destino.nomeUnidade }}
            </td>
          </tr>
          
          <template v-if="item.destino.idTipoUnidade != 1">
            <tr>
              <td class="text-start label" colspan="2">Endereço</td>
              <td colspan="2">
                {{ item.destino.endereco_unidade?.endereco }}
              </td>
            </tr>
            <tr>
              <td class="text-start label" colspan="1">Bairro</td>
              <td colspan="1">
                {{ item.destino.endereco_unidade?.bairro }}
              </td>
              <td class="text-start label" colspan="1">Município</td>
              <td colspan="1">
                {{ item.destino.endereco_unidade?.municipio }}
              </td>
            </tr>
            <tr>
              <td class="text-start label" colspan="1">Tipo de Contato</td>
              <td colspan="1">
                {{ item.destino.endereco_unidade?.endereco }}
              </td>
              <td class="text-start label" colspan="1">Número Solicitação</td>
              <td colspan="1">
                {{ item.destino.endereco_unidade?.endereco }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    </div>

    <Titulo nome="Observações" />

    <div class="row">
    <div class="col-sm-12">
      <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
        <tbody>
          <tr>
            <td v-if="item.observacoes" style="white-space: pre-line;">{{ item.observacoes }}</td>
            <td v-else class="text-center">Sem observações registrada</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

</template>

<script setup>
import Titulo from "../../layout/Titulo.vue";

const props = defineProps(['item', 'tipoAmbulancia', 'tipoTransferencia', 'tipoProcedimento', 'opcaoVentilacao', 'itemSelecionado', 'tipoUnidadeOrigem', 'tipoUnidadeDestino']);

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