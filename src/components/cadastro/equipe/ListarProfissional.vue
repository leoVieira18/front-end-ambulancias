<template>
    <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
        <table class="table table-vaga-zero">
            <thead>
                <tr>
                    <th scope="col" class="text-center">Nome</th>
                    <th scope="col" class="text-center">CPF</th>
                    <th scope="col" class="text-center">CRM</th>
                    <th scope="col" class="text-center">COREN</th>
                    <th scope="col" class="text-center">CNH</th>
                    <th style="width: 15%" scope="col" class="text-center">
                        Telefone Celular
                    </th>
                    <th style="width: 15%" scope="col" class="text-center">Cargo</th>
                    <th scope="col" class="text-center">Ações</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="(item, index) in dados.Lista" :key="index">
                    <td class="text-center">{{ item.nome }}</td>
                    <td class="text-center">{{ item.cpfProfissional }}</td>
                    <td class="text-center" v-if="item.cargo == 'MEDICO'">{{ item.conselho }}</td>
                    <td class="text-center" v-else> - </td>
                    <td class="text-center" v-if="item.cargo == 'ENFERMEIRO' || item.cargo == 'TECNICO ENFERMAGEM'">
                        {{ item.conselho }}</td>
                    <td class="text-center" v-else> - </td>
                    <td class="text-center" v-if="item.cargo == 'MOTORISTA'">{{ item.conselho }}
                    </td>
                    <td class="text-center" v-else> - </td>
                    <td class="text-center">{{ item.telefone }}</td>
                    <td class="text-center">{{ item.cargo }}</td>
                    <td class="text-center">
                        <h5>
                            <i class="bi bi-pencil-square" style="cursor: pointer;"
                                @click="openModalEditar(item.id)"></i>


                            <i class=" bi bi-x"></i>
                        </h5>
                    </td>
                </tr>
            </tbody>
        </table>

        <vue-modality class="editar" ref="editar" title="" centered width="55%" hide-footer>
            <EditarProfissisonal :item="itemSelecionado" @close="closeModaleditar" />
        </vue-modality>

    </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useCadastroProfissionalStore } from "@/stores/cadastroProfissional";
import EditarProfissisonal from "./modais/EditarProfissional.vue";

const cadastroProfissionalStore = useCadastroProfissionalStore();

// const emits = defineEmits(['mudaAba']);
const dados = computed(() => cadastroProfissionalStore.selects);
const editar = ref(null);



const itemSelecionado = ref(null);

const openModalEditar = (id) => {
    if (dados.value && dados.value.Lista) {
        itemSelecionado.value = null;
        const item = dados.value.Lista.find((item) => item.id === id);
        if (item) {
            itemSelecionado.value = { ...item };
            editar.value.open();
        } else {
            console.error(`Item with id ${id} not found`);
        }
    } else {
        console.error("dados or dados.Lista is undefined");
    }
};

const closeModaleditar = () => {
    console.log('teste');
    cadastroProfissionalStore.getLista("Lista");
    editar.value.hide();
};


onMounted(() => {
    cadastroProfissionalStore.getLista("Lista");
});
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
    --bs-table-bg: #f2f1f3;
    color: #000;
    font-weight: 400;
    padding: 6px !important;
}
</style>