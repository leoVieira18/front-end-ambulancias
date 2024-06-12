<template>
    <div>
        <div class="container">

            <!-- Alterar depois color h5 -->
            <h5 class="mb-4"><strong>Dados da Solicitação</strong></h5>

            <div class="row mb-4">
                <div class="col-md-3">
                    <strong>Hora da Solicitação:</strong> {{ formatTime }}
                </div>
                <div class="col-md-8">
                    <strong>Unidade:</strong> {{ props.item.unidade_solicitante.NOME_FANTA }}
                </div>
                <div class="col-md-1">
                    <strong>AP:</strong> {{ formatCAP(props.item.unidade_solicitante.DIST_SANIT) }}
                </div>
            </div>
            <div class="row mb-4">
                <div class="col-md-7">
                    <strong>Profissional Solicitante:</strong> {{ props.item.nomeProfissional }}
                </div>
                <div class="col-md-3">
                    <strong>Código do Conselho:</strong> {{ props.item.conselhoProfissional }}
                </div>
                <div class="col-md-2">
                    <strong>Tel:</strong> {{ formatPhoneNumber(props.item.telefoneProfissional) }}
                </div>
            </div>

            <hr class="mb-4">

            <h5 class="mb-4"><strong>Dados do Paciente</strong></h5>
            <div class="row mb-3">
                <div class="col-md-6">
                    <strong>Nome do Paciente:</strong> {{ props.item.paciente.nome }}
                </div>
                <div class="col">
                    <strong>CPF:</strong> {{ formatCPF(props.item.paciente.cpfPaciente) }}
                </div>
                <div v-if="props.item.paciente.idade" class="col">
                    <strong>Idade:</strong> {{ props.item.paciente.idade }} Anos
                </div>
                <div v-else-if="props.item.paciente.iddMeses == '0'" class="col">
                    <strong>Idade:</strong> Menos de 1 Mês
                </div>
                <div v-else class="col">
                    <strong>Idade:</strong> {{ props.item.paciente.idade }} Meses
                </div>
            </div>
            <div class="row mb-3">
                <div class="col-md-6">
                    <strong>Idade Gestacional:</strong> > 35 semanas
                </div>
                <div class="col">
                    <strong>Classificação de risco:</strong> {{ props.item.classificacaoRisco }}
                </div>
                <div class="col">
                    <strong>Tipo de Urgência:</strong> {{ props.item.tipoUrgencia }}
                </div>
            </div>
            <div class="row mb-3">
                <div class="col-md-12">
                    <strong>CID Diagnostico:</strong> {{ props.item.cid10 }}
                </div>
            </div>

            <hr>

            <div class="row mb-3">
                <div class="col-md-3">
                    <strong>Tipo de Ambulância: </strong>{{ props.item.tipo_ambulancia.tipo }}
                </div>
                <div class="col-md-3">
                    <button class="btn btn-primary me-md-1" @click="openModal">
                        Alterar
                    </button>
                </div>
            </div>

            <div class="row mb-3">
                <div class="col-md-3">
                    <strong>Número da Frota: </strong>
                </div>
                <div class="col-md-3">
                    <!-- getListaAmbulancia/Equipe -->
                    <select class="form-select" id="slcFrota">
                        <option value="0" disabled selected>Selecione a ambulância</option>
                        <option value="FLA2648">601</option>
                        <option value="LQR8052">600</option>
                        <option value="RJG7J99">303</option>
                        <option value="RJY8E23">602</option>
                        <option value="RJY8E19">604</option>
                        <option value="RJY8E18">605</option>
                        <option value="RJY8E17">607</option>
                        <option value="rj8e34">608</option>
                        <option value="RJY8E40">609</option>
                        <option value="RJY 8E3">610</option>
                        <option value="SQW5A27">631</option>
                        <option value="LOU8A44">611</option>
                        <option value="LOU8A49">612</option>
                        <option value="LOU8A17">613</option>
                        <option value="LOU8A19">615</option>
                        <option value="SRH0D03">616</option>
                        <option value="SRH0D05">618</option>
                        <option value="rkc5b48">t619</option>
                        <option value="rkc7e24">t620</option>
                        <option value="rkc6b04">t621</option>
                        <option value="rkd3f10">t622</option>
                        <option value="rkd4e47">t623</option>
                        <option value="SRG1H62">T625</option>
                        <option value="SQW5A29">T624</option>
                        <option value="SRM1G51">T626</option>
                        <option value="SRU1F50">T628</option>
                        <option value="SRG1H61">T629</option>
                        <option value="SRL1G59">T627</option>
                        <option value="SRL1G85">T632</option>
                        <option value="SRK1H03">T633</option>
                        <option value="SRO1F74">T634</option>
                        <option value="SRI1G53">T635</option>
                        <option value="SRGH81">T636</option>
                        <option value="lou8417">t-614</option>
                        <option value="SRI0D20">641</option>
                        <option value="SRI0D17">637</option>
                        <option value="SRI0D18">638</option>
                        <option value="SRI0D15">639</option>
                        <option value="sri0d16">640</option>
                        <option value="RKS0D88">643</option>
                        <option value="LTU6J5">644</option>
                        <option value="0000001">645</option>
                    </select>

                </div>
            </div>

            <!-- v-if com table equipe ? -->

            <div class="row mb-3">
                <div class="col">
                    <strong>Unidade de Destino: </strong> {{ props.item.regulacao[0].unidade_executante.NOME_FANTA }}
                </div>
            </div>

            <div class="row mb-3">
                <div class="col-md-5">
                    <strong>Tempo estimado para a chegada à unidade solicitante: </strong>
                </div>
                <div class="col-2">
                    <div class="input-tempo-estimado input-group">
                        <input type="text" class="form-control" id="etaSolicitante" />
                        <div class="input-group-append">
                            <span class="input-group-text" id="minEtaSolicitante">min</span>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <strong>Alterar DATA e HORA de Liberação?</strong>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-primary" @click="openModalAlterarDataHora">
                        Alterar
                    </button>
                </div>
            </div>

            <hr>

            <div class="d-flex justify-content-between">
                <button class="btn btn-danger" @click="openModalCancelar">Cancelar Solicitação</button>
                <button class="btn btn-primary" @click="setDisparo">Autorizar Liberação</button>
            </div>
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

        <vue-modality ref="alterarDataHora" title="Alterar Data e Hora de liberação?" centered width="28%"
            ok-title="Salvar" hide-cancel @ok="">
            <div class="text-center">
                <h3>Implementar isso</h3>
            </div>
        </vue-modality>

        <vue-modality class="cancelarSolicitacao" ref="cancelarSol" title="Cancelar Solicitação" hide-cancel centered
            width="38%" ok-title="Confirmar" @ok="setCancelar">
            <div class="mb-2">
                <span>Motivo</span>
            </div>
            <div class="text-center">
                <textarea name="motivo" class="form-control" v-model="motivoCancelamento" rows="5"></textarea>
            </div>
        </vue-modality>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useBaseStore } from "@/stores/base";
import axios from "@/axios/axios-api";

const baseStore = useBaseStore();

const selects = computed(() => baseStore.selects);

const props = defineProps(["item"]);
const emit = defineEmits(["close"]);

const motivoCancelamento = ref(null);
const cancelarSol = ref(null);
const tipoAmbulancia = ref(null);
const alterarDataHora = ref(null);
const tipoAmbulanciaSelecionada = ref(props.item.tipo_ambulancia);

const formatTime = computed(() => {
    const time = new Date(props.item.dhSolicitacao);
    return time.toLocaleTimeString()

})

const setDisparo = async () => {
    baseStore.loading = true;
    baseStore.error = null;
    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };

    const dados = {
        idRegulacao: props.item.regulacao[0].id,
        idEquipe: 5
    };
    try {
        const resp = await axios.post("disparo/setDisparo", dados, config);
        baseStore.loading = false;
        if (resp.data.success) {
            emit("close");
            baseStore.error = {
                status: true,
                msg: `Solicitação Disparada com sucesso!`,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar o disparo (${e.message})`,
        };
    }
};

const setCancelar = async () => {
    baseStore.loading = true;
    baseStore.error = null;
    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };
    const dados = {
        idSolicitacao: props.item.id,
        justificativa: motivoCancelamento.value
    };
    try {
        const resp = await axios.post("solicitacao/setCancelar", dados, config);
        baseStore.loading = false;
        emit("close");
        if (resp.data.success) {
            baseStore.error = {
                status: true,
                msg: `Solicitação cancelada com sucesso!`,
            };
        } else {
            baseStore.error = { status: false, msg: resp.data.content };
        }
    } catch (e) {
        baseStore.loading = false;
        baseStore.error = {
            status: false,
            msg: `Ocorreu um erro ao realizar o cancelamento (${e.message})`,
        };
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
        idSolicitacao: props.item.id,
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

const openModal = () => {
    tipoAmbulancia.value.open();
};

const openModalAlterarDataHora = () => {
    alterarDataHora.value.open();
};

const openModalCancelar = () => {
    cancelarSol.value.open();
};

const formatPhoneNumber = (phoneNumber) => {
    return phoneNumber
        .replace(/\D/g, "")
        .replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
};

const formatCAP = (cap) => {
    return cap
        .replace(/\D/g, "")
        .replace(/^(\d{1})(\d{1})$/, "$1.$2");
};

const formatCPF = (cpf) => {
    return cpf
        .replace(/\D/g, "")
        .replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
};

</script>

<style>
h2 {
    text-align: left;
    margin-bottom: 20px;
}

.input-tempo-estimado {
    width: 67%;
    left: -37px;
}

.cancelarSolicitacao .vue-modality-dialog {
    max-height: 30vh;
}
</style>
