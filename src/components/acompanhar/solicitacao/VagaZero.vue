<template>
    <div class="row my-4 p-2">
        <div class="col-md-12">
            <button class="btn btn-outline-secondary" :class="{ active: canceladoActive }" style="margin-right: 5px"
                @click="toggleFilterStatus(0)">
                Cancelados ({{ countCancelados }} )
            </button>
            <button class="btn btn-outline-secondary" :class="{ active: finalizadoActive }" style="margin-right: 5px"
                @click="toggleFilterFinalizados">
                Finalizados ({{ countFinalizados }})
            </button>
        </div>

        <!-- <div class="col-md-2">
                <div class="input-group mb-3">
                    <input type="text" class="form-control" placeholder="Filtro" aria-label="Recipient's username"
                        aria-describedby="basic-addon2" />
                    <span class="input-group-text" id="basic-addon2"><i class="bi bi-search"></i></span>
                </div>
            </div> -->
    </div>

    <table class="table table-vaga-zero">
        <thead>
            <tr>
                <th style="width: 5%" scope="col" class="text-center">Ordem</th>
                <th style="width: 25%" scope="col" class="text-center">
                    Nome paciente
                </th>
                <th scope="col" class="text-center">Prioridade</th>
                <th scope="col" class="text-center">Dados Clínicos</th>
                <th style="width: 5%" scope="col" class="text-center">Data/hora</th>
                <th style="width: 15%" scope="col" class="text-center">
                    Unidade solicitante
                </th>
                <th style="width: 15%" scope="col" class="text-center">
                    Unidade de destino
                </th>
                <th scope="col" class="text-center">Status</th>
                <th scope="col" class="text-center">Chat</th>
                <th scope="col" class="text-center">Hora de Liberação</th>
                <th scope="col" class="text-center">Hora Prevista Chegar</th>
                <th scope="col" class="text-center">Tempo decorrido</th>
                <th scope="col" class="text-center">Hora Cehgada Solicitante</th>
                <th style="width: 14%" scope="col" class="text-center">
                    Informações
                </th>
            </tr>
        </thead>

        <!-- <tr v-for="(item, index) in filteredDados" :key="index"
                        :class="getStatusClass(item.status_sol.cod)"> -->
        <!-- <td v-if="
                            item.status_sol.cod == 1 ||
                            item.status_sol.cod == 2 ||
                            item.status_sol.cod == 7
                        " class="text-center">
                            <img class="iconeLiberar" @click="openModalRegular(item.id)"
                                src="/img/SistemaAmbulancias-Icones_icone01.svg" alt="" />
                        </td>
                        <td v-else class="text-center">
                            <img class="iconeLiberar" @click="openModalRegular(item.id)"
                                src="/img/SistemaAmbulancias-Icones_icone02.svg" alt="" />
                        </td>
                        <td class="text-center">
                            {{ getStatusLabel(item.status_sol.cod) }}
                        </td> -->
        <!-- <td class="text-center">
                            <img class="iconeLiberar" src="/img/SistemaAmbulancias-Icones_icone04.svg" />
                        </td>
                        <td class="text-center">
                            {{ elapsedTime[index] }}
                        </td>
                        <td class="text-center">
                            <img class="iconeLiberar" @click="openMyModal"
                                src="/img/SistemaAmbulancias-Icones_icone06.svg" alt="" />
                            <img class="iconeLiberar" src="/img/SistemaAmbulancias-Icones_icone07.svg" alt="" />
                            <img class="iconeLiberar" src="/img/SistemaAmbulancias-Icones_icone08.svg" alt="" />
                            <img class="iconeLiberar" src="/img/SistemaAmbulancias-Icones_icone09.svg" alt="" />
                            <img class="iconeLiberar" @click="openModalCancelarTb(item)"
                                src="/img/SistemaAmbulancias-Icones_icone03.svg" alt="Cancelar Solicitação" />
                        </td>
                    </tr>
                </tbody> -->

        <tbody>
            <tr>
                <td class="text-center"></td>
                <td class="text-center">AGURADANDO API</td>
                <td class="text-center"></td>
                <td class="text-center"><button class="btn btn-primary" @click="openModalInfo">TESTE</button>
                </td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
                <td class="text-center"></td>
            </tr>
        </tbody>
    </table>
    <vue-modality class="info" ref="info" title="" centered width="55%" hide-footer>
        <DadosClinicos />
    </vue-modality>

</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, computed } from "vue";
import { useDisparoStore } from "@/stores/disparo";
import DadosClinicos from "./modais/DadosClinicos.vue";
const disparoStore = useDisparoStore();

const emits = defineEmits(['mudaAba']);

const filterStatus = ref(null);
const filterFinalizados = ref(false);
const emRegulacaoActive = ref(false);
const canceladoActive = ref(false);
const finalizadoActive = ref(false);
const itemSelecionado = ref(null);
const info = ref(null);


const dados = computed(() => disparoStore.selects);

const countCancelados = computed(
    () => dados.value.Lista.filter((item) => item.status_sol.cod == "0").length
);
const countEmRegulacao = computed(
    () => dados.value.Lista.filter((item) => item.status_sol.cod == "8").length
);
const countFinalizados = computed(
    () =>
        dados.value.Lista.filter(
            (item) => item.status_sol.cod == "7" || item.status_sol.cod == "9"
        ).length
);


// onMounted(() => {
//     disparoStore.getLista("Lista");
//     updateElapsedTimes();
// });

const elapsedTime = ref([]);

const updateElapsedTimes = () => {
    const currentTime = new Date();

    elapsedTime.value = dados.value.Lista.map((item) => {
        if (item.dhSolicitacao) {
            const targetTime = new Date(item.dhSolicitacao);

            const diffInSeconds = Math.floor((currentTime - targetTime) / 1000);
            const hoursDiff = Math.floor(diffInSeconds / 3600);
            const minutesDiff = Math.floor((diffInSeconds % 3600) / 60);
            const secondsDiff = diffInSeconds % 60;

            return `${pad(hoursDiff)}:${pad(minutesDiff)}:${pad(secondsDiff)}`;
        } else {
            return "-";
        }
    });
};

const pad = (num) => {
    return num < 10 ? `0${num}` : num;
};

const intervalId = setInterval(() => {
    updateElapsedTimes();
}, 1000);

onBeforeUnmount(() => {
    clearInterval(intervalId);
});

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



const filteredDados = computed(() => {
    let filteredData = dados.value.Lista;

    if (filterStatus.value == "8") {
        filteredData = filteredData.filter((item) => item.status_sol.cod == "8");
    } else if (filterStatus.value === 0) {
        filteredData = filteredData.filter((item) => item.status_sol.cod == "0");
    } else if (filterFinalizados.value) {
        filteredData = filteredData.filter((item) =>
            ["7", "9", "10"].includes(item.status_sol.cod)
        );
    } else {
        filteredData = filteredData.filter(
            (item) => ![0, 7, 8, 9, 10].includes(item.status_sol.cod)
        );
    }

    return filteredData;
});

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
            return "";
    }
};

const toggleFilterFinalizados = () => {
    emRegulacaoActive.value = false;
    canceladoActive.value = false;
    filterFinalizados.value = !filterFinalizados.value;
    finalizadoActive.value = !finalizadoActive.value
    filterStatus.value = null;
};

const toggleFilterStatus = (status) => {
    filterStatus.value = filterStatus.value === status ? null : status;


    emRegulacaoActive.value = false;
    canceladoActive.value = false;
    finalizadoActive.value = false;

    if (filterStatus.value === 8) {
        emRegulacaoActive.value = true;
    } else if (filterStatus.value === 0) {
        canceladoActive.value = true;
    }
};

// const openModalDisparar = (id) => {
//     if (dados.value && dados.value.Lista) {
//         itemSelecionado.value = null;
//         const item = dados.value.Lista.find((item) => item.id === id);
//         if (item) {
//             itemSelecionado.value = item;
//             console.log(itemSelecionado);
//             disparar.value.open();
//         } else {
//             console.error(`Item with id ${id} not found`);
//         }
//     } else {
//         console.error("dados or dados.Lista is undefined");
//     }
// };
const openModalInfo = () => {
    info.value.open();
};


</script>

<style>
.trCancelado {
    --bs-table-bg: #f6c1c1 !important;
}

.trFinalizado {
    --bs-table-bg: #99FF99 !important;
}

.trLiberar {
    --bs-table-bg: #A9D3FF !important;
}

.trEmRegula {
    --bs-table-bg: #FDFD9F !important;
}

.trAguardando {
    --bs-table-bg: #A9D3FF !important;
}

.trAguardandoLiberacao {
    --bs-table-bg: #A9D3FF !important;
}

.trNormal {
    --bs-table-bg: #f2f1f3 !important;
}

.repetido {
    color: red;
}

.info .vue-modality-dialog {
    height: 85vh;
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
    background-color: #aeaeae;
    cursor: pointer;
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
    cursor: default;
}

.table-vaga-zero tbody td {
    border: 0 !important;
    /* background-color: #f2f1f3; */
    color: #000;
    font-weight: 400;
    padding: 6px !important;
}

.iconeLiberar {
    height: 40px;
}
</style>