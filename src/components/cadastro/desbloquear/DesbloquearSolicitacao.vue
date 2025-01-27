<template>
    <div class="conteudo-maior">
        <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
            <table class="table table-desbloquear">
                <thead>
                    <tr>
                        <th scope="col" class="text-center">Solicitação</th>
                        <th scope="col" class="text-center">Paciente</th>
                        <th scope="col" class="text-center">Operador</th>
                        <th scope="col" class="text-center">Status</th>
                        <th scope="col" class="text-center">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(item, index) in dados.ListaBloqueio" :key="index">
                        <td class="text-center">{{ item.idSolicitacao }}</td>
                        <td class="text-center">{{ item.solicitacao.paciente.nome }}</td>
                        <td class="text-center">{{ item.nomeProfissional }}</td>
                        <td class="text-center">{{ getStatusLabel(item.solicitacao.statusSolicitacao) }}</td>
                        <td class="text-center"><button type="button" class="btn btn-danger" @click="delBloqueio(item.id)">Desbloquear</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>
import { onMounted, computed, ref } from "vue";

import { useCadastroAmbulanciaStore } from "@/stores/cadastroAmbulancia";

const itemSelecionado = ref(null);

const cadastroAmbulanciaStore = useCadastroAmbulanciaStore();

const dados = computed(() => cadastroAmbulanciaStore.selects);

onMounted(() => {
    cadastroAmbulanciaStore.getListaBloqueio("ListaBloqueio");
});

const delBloqueio = (id) => {
  itemSelecionado.value = null;
  
  const item = dados.value.ListaBloqueio.find((item) => item.id === id);
  
  if (item) {
    itemSelecionado.value = { ...item };
  }
  cadastroAmbulanciaStore.desbloquearSolicitacao(itemSelecionado.value.idSolicitacao);
  cadastroAmbulanciaStore.getListaBloqueio("ListaBloqueio");
};

const getStatusLabel = (cod) => {
    switch (cod) {
        case 0:
            return "Cancelado";
        case 1:
            return "Aguardando Liberação";
        case 2:
            return "Aguardando disparo";
        case 3:
            return "Caminho da Solicitante";
        case 4:
            return "Parada na solicitante";
        case 5:
            return "Caminho da Executante";
        case 6:
            return "Parada na Executante";
        case 7:
            return "Finalizado";
        case 8:
            return "Em Regulação";
        case 9:
            return "Ambulância própria";
        default:
            return "Unknown";
    }
};

</script>

<style>
.table-desbloquear {
    border-collapse: separate;
    border-spacing: 4px;
}

.table-desbloquear th,
td {
    padding: 0.75rem;
    vertical-align: middle;
    border-top: 0 !important;
    border-collapse: separate;
    border-spacing: 4px;
    /* cursor: pointer; */
}

.bg-transparent {
    background-color: transparent !important;
}

.table-desbloquear thead th {
    border: 0 !important;
    background-color: #013a80;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    color: #fff;
    font-weight: 500;
    padding: 6px !important;
    /* cursor: default; */
}

.table-desbloquear tbody td {
    border: 0 !important;
    --bs-table-bg: #f2f1f3;
    color: #000;
    font-weight: 400;
    padding: 6px !important;
}
</style>