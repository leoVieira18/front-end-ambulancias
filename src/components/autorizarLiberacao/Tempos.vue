<template>
    <div>
        <hr />
        <div class="box-hora" :class="temposStatus(1)">
            <h5 class="mb-3"><strong>Chegada a Solicitante</strong></h5>
            <div class="row mb-3">
                <div class="col-md-3 mb-3">
                    <label class="form-label">Data da Chegada:</label>
                    <input type="date" id="dtChdSol" class="form-control" :min="hoje" :max="amanha" v-model="dtChdSol"
                        onkeydown="return false" :disabled="temposStatus(1) != 'confirmado'">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Hora da Chegada:</label>
                    <input type="time" id="hrChdSol" class="form-control" v-model="hrChdSol"
                        :disabled="temposStatus(1) != 'confirmado'">
                </div>
            </div>
            <div class="row">
                <div class="col-md-3">
                    <label class="form-label">Confirma chegada à Solicitante? </label>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-success" @click="setTempo"
                        :disabled="temposStatus(1) != 'confirmado'">Confirmar</button>
                </div>
            </div>
        </div>

        <div class="box-hora" :class="temposStatus(2)">
            <h5 class="mb-3"><strong>Saída da Solicitante</strong></h5>
            <div class="row mb-3">
                <div class="col-md-3 mb-3">
                    <label class="form-label">Data da Chegada:</label>
                    <input type="date" id="dtSaidaSol" class="form-control" :min="hoje" :max="amanha"
                        v-model="dtSaidaSol" onkeydown="return false" :disabled="temposStatus(2) != 'confirmado'">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Hora da Chegada:</label>
                    <input type="time" id="hrSaidaSol" class="form-control" :disabled="temposStatus(2) != 'confirmado'"
                        v-model="hrSaidaSol">
                </div>
            </div>
            <div class="row">
                <div class="col-md-3">
                    <label class="form-label">Confirma chegada à solicitante? </label>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-success" :disabled="temposStatus(2) != 'confirmado'"
                        @click="setTempo">Confirmar</button>
                </div>
            </div>
            <!-- <div class="row">
                <div class="col-md-3">
                    <label class="form-label">Distância Estimada: </label>
                </div>
                <div class="col-md-3">
                    <label class="form-label">Hora estimada de chegada: </label>
                </div>
            </div> -->
        </div>

        <div class="box-hora" :class="temposStatus(3)">
            <h5 class="mb-3"><strong>Chegada ao Destino</strong></h5>
            <div class="row mb-3">
                <div class="col-md-3 mb-3">
                    <label class="form-label">Data da Saída:</label>
                    <input type="text" id="dtChdExec" class="form-control" :min="hoje" :max="amanha" v-model="dtChdExec"
                        onkeydown="return false" :disabled="temposStatus(3) != 'confirmado'">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Hora da Saída:</label>
                    <input type="time" id="hrChdExec" class="form-control" v-model="hrChdExec"
                        :disabled="temposStatus(3) != 'confirmado'">
                </div>
            </div>
            <div class="row">
                <div class="col-md-3">
                    <label class="form-label">Confirma saída da solicitante? </label>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-success" :disabled="temposStatus(3) != 'confirmado'"
                        @click="setTempo">Confirmar</button>
                </div>
            </div>
        </div>

        <div class="box-hora" :class="temposStatus(4)">
            <h5 class="mb-3"><strong>Saída ao Destino</strong></h5>
            <div class="row mb-3">
                <div class="col-md-3 mb-3">
                    <label class="form-label">Data da Saída:</label>
                    <input type="text" id="dtSaidaExec" class="form-control" :min="hoje" :max="amanha"
                        v-model="dtSaidaExec" onkeydown="return false" :disabled="temposStatus(4) != 'confirmado'">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Hora da Saída:</label>
                    <input type="time" id="hrSaidaExec" class="form-control" v-model="hrSaidaExec"
                        :disabled="temposStatus(4) != 'confirmado'">
                </div>
            </div>
            <div class="row">
                <div class="col-md-3">
                    <label class="form-label">Confirma saída do destino? </label>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-success" :disabled="temposStatus(3) != 'confirmado'"
                        @click="setTempo">Confirmar</button>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref, computed } from "vue";
import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "@/stores/base";
import axios from "@/axios/axios-api";


const baseStore = useBaseStore();
const disparoStore = useDisparoStore();
const props = defineProps(["itemTempos"]);
const dados = computed(() => disparoStore.selects);

const hoje = computed(() => {
    return new Date().toISOString().split("T")[0];
});

const agora = computed(() => {
    const now = new Date();
    return now.toLocaleTimeString();
})

const dtChdSol = ref(hoje);
const dtSaidaSol = ref(hoje);
const dtChdExec = ref(hoje);
const dtSaidaExec = ref(hoje);

const hrChdSol = ref(agora);
const hrSaidaSol = ref(agora);
const hrChdExec = ref(agora);
const hrSaidaExec = ref(agora);

const amanha = computed(() => {
    const amanha = new Date();
    amanha.setDate(amanha.getDate() + 1);
    return amanha.toISOString().split("T")[0];
});

const temposStatus = (divNumber) => {
    if (props.itemTempos.statusSolicitacao === 3) {
        if (divNumber === 1) return 'confirmado'; // A caminho da solicitante
        return 'nao-confirmado'; // A caminho da solicitante
    } else if (props.itemTempos.statusSolicitacao === 4) {
        if (divNumber === 1) return 'done'; // Parada na solicitante
        if (divNumber === 2) return 'confirmado'; // Parada na solicitante
        return 'nao-confirmado'; // Parada na solicitante
    } else if (props.itemTempos.statusSolicitacao === 5) {
        if (divNumber === 1 || divNumber === 2) return 'done'; // A caminho da executante
        if (divNumber === 3) return 'confirmado'; // A caminho da executante
        return 'nao-confirmado'; // A caminho da executante
    } else if (props.itemTempos.statusSolicitacao === 6) {
        if (divNumber < 4) return 'done'; // Parada na executante
        return 'confirmado'; // Parada na executante
    }
    return '';
};

const setTempo = async () => {
    baseStore.loading = true;
    baseStore.error = null;

    const config = {
        headers: {
            Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
        },
    };
    let data = "";
    if (dtChdSol) {
        data = dtChdSol
    }

    const dados = {
        idSolicitacao: props.itemTempos.regulacao.id,
        time: "20:20:20",
        data: dtChdSol
    };
    try {
        const resp = await axios.post("disparo/setTempo", dados, config);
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


</script>
<style>
.box-hora {
    padding: 10px 0px 10px 15px;
    margin: 15px 0 25px 6px;
    border-radius: 5px;
}

.box-hora.confirmado {
    -webkit-box-shadow: 0px 0px 10px 1px rgba(60, 134, 83, 1);
    -moz-box-shadow: 0px 0px 10px 1px rgba(60, 134, 83, 1);
    box-shadow: 0px 0px 10px 1px rgba(60, 134, 83, 1);
}

.nao-confirmado {
    -webkit-box-shadow: 0px 0px 10px 1px rgba(255, 0, 0, 1);
    -moz-box-shadow: 0px 0px 10px 1px rgba(255, 0, 0, 1);
    box-shadow: 0px 0px 10px 1px rgba(255, 0, 0, 1);
}

.done {
    -webkit-box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.75);
    -moz-box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.75);
    box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.75);
}
</style>