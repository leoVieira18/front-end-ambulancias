<template>
    <div class="row my-4 p-2">

        <div :class="{ 'table-responsive': true, 'table-hover': true }">
            <table class="table table-vaga-zero">
                <thead>
                    <tr>
                        <th scope="col" class="text-center">Empresa</th>
                        <th scope="col" class="text-center">Tipo de Ambulância</th>
                        <th scope="col" class="text-center">Frota</th>
                        <th scope="col" class="text-center">Telefone Frota</th>
                        <th scope="col" class="text-center">Ambulância disponível</th>
                        <th scope="col" class="text-center">Base</th>
                        <th scope="col" class="text-center">Turno</th>
                        <th scope="col" class="text-center">Vincular Motorista</th>
                        <th scope="col" class="text-center">Equipe</th>
                        <th scope="col" class="text-center">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(item, index) in dados.Lista.content" :key="index">
                        <td class="text-center">{{ item.empresa }}</td>
                        <td class="text-center" style="width: 8%;">{{ item.tipo }} <i class="bi bi-pencil-square"
                                @click="openModal(item.id)" title="Editar" style="margin-left: 10px;"></i></td>
                        <td class="text-center">{{ item.frota }}</td>
                        <td class="text-center" v-if="item.equipe">
                            {{ item.equipe.telefone }}
                        </td>
                        <td class="text-center" v-else>-</td>
                        <td class="text-center" style="width: 10%;">
                            <div class="form-check form-switch">
                                <input class="form-check-input" type="checkbox" :value="item.ativo"
                                    @change="item.ativo = !item.ativo" :id="'check_' + index" :checked="item.ativo"
                                    :disabled="isNotEditing(index)">
                                <label class="form-check-label" :for="'check_' + index">{{ item.ativo ? "Sim" :
                                    "Não"
                                    }}</label>
                            </div>
                        </td>
                        <td class="text-center" v-if="item.equipe && item.equipe.base">
                            {{ item.equipe.base.sigla }}
                        </td>
                        <td class="text-center" v-else>-</td>
                        <td v-if="item.equipe" class="text-center" style="width: 8%;">
                            <select class="form-select" name="turno" id="turno" v-model="item.equipe.turno">
                                <option value="0" disabled hidden>Select Turno</option>
                                <option value="1">12h</option>
                                <option value="2">24h</option>
                            </select>
                        </td>
                        <td class="text-center" v-else>-</td>
                        <td class="text-center" v-if="item.equipe && item.equipe.profissional">
                            {{
                                (item.equipe &&
                                    item.equipe.profissional &&
                                    item.equipe.profissional.find((e) => e.idOpcaoCargo == 1)
                                        ?.nome) ||
                                "-"
                            }}
                        </td>
                        <td class="text-center" v-else>-</td>
                        <td>
                            <div v-if="item.equipe">
                                <div class="text-center" v-for="profissional in filteredProfissionais(
                                    item.equipe.profissional
                                )" :key="profissional.id">
                                    <strong>{{ profissional.cargo }}</strong> - {{ profissional.nome }}
                                </div>
                            </div>
                        <td v-else-if="!isNotEditing(index) && item.ativo" class="text-center" style="width: 5%;">
                            <template v-if="item.idTipoAmbulancia == 1">
                                <span><strong>Técnico (a)</strong></span>
                                <select class="form-select">
                                    <option v-for="(option, i) in dadosProfissional.Lista.content.tecnico"
                                        :value="option.id" :key="index">
                                        {{ option.nome }}
                                    </option>
                                </select>
                            </template>
                            <template v-else-if="item.idTipoAmbulancia == 2 || item.idTipoAmbulancia == 3">
                                <span><strong>Enfermeiro (a)</strong></span>
                                <select class="form-select mb-2">
                                    <option v-for="(option, i) in dadosProfissional.Lista.content.enfermeiro"
                                        :value="option.id" :key="index">
                                        {{ option.nome }}
                                    </option>
                                </select>
                                <span><strong>Médico (a)</strong></span>
                                <select class="form-select">
                                    <option v-for="(option, i) in dadosProfissional.Lista.content.medico"
                                        :value="option.id" :key="index">
                                        {{ option.nome }}
                                    </option>
                                </select>
                            </template>
                            <template v-else-if="item.idTipoAmbulancia == 4">
                                <span><strong>Enfermeiro (a)</strong></span>
                                <select class="form-select">
                                    <option v-for="(option, i) in dadosProfissional.Lista.content.enfermeiro"
                                        :value="option.id" :key="index">
                                        {{ option.nome }}
                                    </option>
                                </select>
                            </template>
                        </td>
                        <div v-else class="text-center">
                            -
                        </div>
                        </td>

                        <td v-if="!isEditing" class="text-center"><i class="bi bi-pencil-square" title="Editar"
                                @click="toggleEditing(index)"></i>
                        </td>
                        <td v-else-if="!isNotEditing(index)" class="text-center" style="width: 5%;">
                            <div class="icon-container">
                                <i class="bi bi-check2-square"></i>
                                <i class="bi bi-x"></i>
                            </div>

                        </td>
                        <td v-else class="text-center" style="width: 5%;">

                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <vue-modality class="tpAmb" ref="tipoAmbulancia" title="Novo tipo de Ambulância" centered width="28%"
            ok-title="Salvar" hide-cancel @ok="changeAmbulanceType">
            <div class="text-center">
                <div v-for="option in selects.TipoAmbulancia" :key="option.id" class="form-check form-check-inline">
                    <input class="form-check-input" type="radio" name="tpAmbulaNew" :value="option"
                        v-model="tipoAmbulanciaSelecionada" />
                    <label class="form-check-label">{{ option.tipo }}</label>
                </div>
            </div>
        </vue-modality>

    </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import axios from "@/axios/axios-api";

import { useBaseStore } from "@/stores/base";
import { useCadastroAmbulanciaStore } from "@/stores/cadastroAmbulancia";
import { useCadastroProfissionalStore } from "@/stores/cadastroProfissional";

const cadastroAmbulanciaStore = useCadastroAmbulanciaStore();
const cadastroProfissionalStore = useCadastroProfissionalStore();
const baseStore = useBaseStore();

const dadosProfissional = computed(() => cadastroProfissionalStore.selects);
const dados = computed(() => cadastroAmbulanciaStore.selects);
const selects = computed(() => baseStore.selects);

onMounted(() => {
    cadastroAmbulanciaStore.getLista("Lista");
    cadastroProfissionalStore.getLista("Lista");
});

const editableIndices = ref([]);
const tipoAmbulancia = ref(null);
const isEditing = ref(false);
const tipoAmbulanciaSelecionada = ref(null);
const itemSelecionado = ref(null);

const isNotEditing = (index) => !editableIndices.value.includes(index);

const toggleEditing = (index) => {
    const idx = editableIndices.value.indexOf(index);
    isEditing.value = true;
    if (idx !== -1) {
        editableIndices.value.splice(idx, 1);
    } else {
        editableIndices.value.push(index);
    }
};

const filteredProfissionais = computed(
    () => (profissionais) => profissionais.filter((e) => e.idOpcaoCargo != 1)
);

const openModal = (id) => {
    if (dados.value && dados.value.Lista) {
        itemSelecionado.value = null;
        const item = dados.value.Lista.content.find((item) => item.id === id);
        if (item) {
            itemSelecionado.value = item;
            console.log(item);
            tipoAmbulancia.value.open();
        } else {
            console.error(`Item with id ${id} not found`);
        }
    } else {
        console.error("dados or dados.Lista is undefined");
    }
};

const changeAmbulanceType = async () => {
    baseStore.loading = true;
    baseStore.error = null;

    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    const dados = {
        idSolicitacao: itemSelecionado.id,
        tipoAmbulancia: tipoAmbulanciaSelecionada.value.id,
    };

    try {
        const resp = await axios.post("regulacao/setTipoAmbulancia", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
            baseStore.error = {
                status: true,
                msg: `Tipo de Ambulância alterado com sucesso!`,
            };
            props.item.tipo_ambulancia = {
                id: tipoAmbulanciaSelecionada.value.id,
                tipo: tipoAmbulanciaSelecionada.value.tipo,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar a solicitação (${e.message})`,
        };
    }
    tipoAmbulancia.value.hide();
};


</script>

<style>
.icon-container {
    display: flex;
    gap: 19px;
}

.bi {
    cursor: pointer;
}

.bi-pencil-square {
    font-size: 23px;
}

.bi-check2-square {
    font-size: 23px;
}

.bi-x {
    color: red;
    font-size: 27px;
    transform: scale(1.5);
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
    /* cursor: pointer; */
}

.table-vaga-zero thead th {
    border: 0 !important;
    background-color: #013a80;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    color: #fff;
    font-weight: 500;
    padding: 6px !important;
}

.table-vaga-zero tbody td {
    border: 0 !important;
    --bs-table-bg: #f2f1f3;
    color: #000;
    font-weight: 400;
    padding: 6px !important;
}
</style>