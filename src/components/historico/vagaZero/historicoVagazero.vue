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
                <td scope="row">imagem Exportar</td>
                <td scope="row">{{item.paciente.nome}}</td>
                <td scope="row">imagem Dados clínicos</td>
                <td scope="row">{{item.tipo_ambulancia.tipo}}</td>
                <td scope="row">{{ item.tipoUrgencia }}</td>
                <td scope="row">{{ item.unidade_solicitante.DIST_SANIT }}</td>
                <td scope="row">{{ item.unidade_solicitante.NOME_FANTA }}</td>
                <td scope="row">{{ item.regulacao?.unidade_executante.DIST_SANIT }}</td>
                <td scope="row">{{ item.regulacao?.unidade_executante.NOME_FANTA }}</td>
                <td scope="row">{{item.dhSolicitacao}}</td>
                <td scope="row">{{item.status_sol.descricao}}</td>
            </tr>
        </tbody>
    </table>
</div>
</div>
</template>
<script setup>
import {onMounted} from "vue";
import {useSolicitacaoStore} from '@/stores/solicitacao'

const solicitacaoStore = useSolicitacaoStore();

onMounted(() => {
    let param = {}
    solicitacaoStore.getHistorico(param)
  
})

</script>
<style>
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
}</style>