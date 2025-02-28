<template>

  <div class="conteudo-maior-extra">
    <div :class="{ 'table-responsive': true, 'table-hover': true }">
      <table class="table table-vaga-zero">
        <thead>
          <tr>
            <td scope="col">Exportar</td>
            <td scope="col">Nome do Paciente</td>
            <td scope="col">Dados clínicos</td>
            <td scope="col">Tipo de Ambulancia</td>
            <td scope="col">Tipo de Urgência</td>
            <td scope="col">AP Solicitante</td>
            <td scope="col">Unidade Solicitante</td>
            <td scope="col">AP Destino</td>
            <td scope="col">Unidade Destino</td>
            <td scope="col">Data de Solicitação</td>
            <td scope="col">Status</td>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in solicitacaoStore.historico" :key="index">
            <td >imagem Exportar</td>
            <td >{{ item.paciente.nome }}</td>
            <td >
              <img class="iconeLiberar" @click="openMyModal($refs.modalDadosClinicos,item.id, '1')" src="/img/icone_dados_clinicos_user.svg" alt="Dados Clinicos" />
            </td>
            <td >{{ item.tipo_ambulancia.tipo }}</td>
            <td >{{ item.tipoUrgencia }}</td>
            <td >{{ item.unidade_solicitante.DIST_SANIT }}</td>
            <td >{{ item.unidade_solicitante.NOME_FANTA }}</td>
            <td >{{ item.regulacao?.unidade_executante.DIST_SANIT }}</td>
            <td >{{ item.regulacao?.unidade_executante.NOME_FANTA }}</td>
            <td >{{ item.dhSolicitacao }}</td>
            <td >{{ item.status_sol.descricao }}</td>
          </tr>
        </tbody>
      </table>
      <vue-modality
      class="dadosClinicos"
      ref="modalDadosClinicos"
      centered
      width="890px"
      title=""
      hide-cancel
      ok-title="Fechar"
      @ok="myRef.hide()"
    >
      <DadosClinicos :item="itemSelecionado" />
    </vue-modality>
    
    </div>
  </div>
</template>
<script setup>
import {  onMounted,

  ref
 } from "vue";
import { useSolicitacaoStore } from '@/stores/solicitacao'
import DadosClinicos from "../../regularSolicitacao/modais/DadosClinicos.vue";
const solicitacaoStore = useSolicitacaoStore();
const myRef = ref(null);
const itemSelecionado = ref(null);

onMounted(() => {
  let param = {}
  solicitacaoStore.getHistorico(param)

})
const openMyModal = (modal, id, iconNumber) => {
  
  let solicitacao = solicitacaoStore.historico.find((item) => item.id === id);

 
  itemSelecionado.value = null;
  if (solicitacao) {
    itemSelecionado.value = { ...solicitacao, iconeSelect: iconNumber };
   
    modal.open();
  }
  //   const item = dados.value.Lista.find((item) => item.id === id);
  //   if (item) {
  //     itemSelecionado.value = { ...item, iconeSelect: iconNumber };

  //     myRef.value.open();
  //   } else {
  //     console.error(`Item with id ${id} not found`);
  //   }
  // } else {
  //   console.error("dados or dados.Lista is undefined");
  // }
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