<template>
  <div>
    <hr />

    <div class="box-hora" :class="temposStatus(1)">
      <h5 class="mb-3"><strong>Chegada a Solicitante</strong></h5>
      <div class="row mb-3">
        <div class="col-md-3 mb-3">
          <label class="form-label">Data da Chegada:</label>
          <input
            v-if="temposStatus(1) == 'confirmado'"
            type="date"
            id="dtChdSol"
            class="form-control"
            :min="hoje"
            :max="amanha"
            v-model="dtChdSol"
            onkeydown="return false"
          />
          <input
            v-else
            type="date"
            id="dtChdSol"
            class="form-control"
            :min="hoje"
            :max="amanha"
            v-model="dtChdSolConfirmado"
            onkeydown="return false"
            disabled
          />
        </div>
        <div class="col-md-2">
          <label class="form-label">Hora da Chegada:</label>
          <input
            v-if="temposStatus(1) == 'confirmado'"
            type="time"
            id="hrChdSol"
            class="form-control"
            v-model="hrChdSol"
            :disabled="temposStatus(1) != 'confirmado'"
          />
          <input
            v-else
            type="time"
            id="hrChdSol"
            class="form-control"
            v-model="hrChdSolConfirmado"
            disabled
          />
        </div>
      </div>
      <div class="row">
        <div class="col-md-3">
          <label class="form-label">Confirma chegada à Solicitante? </label>
        </div>
        <div class="col-md-3">
          <button
            class="btn btn-success"
            @click="setTempo(dtChdSol, hrChdSol)"
            :disabled="temposStatus(1) != 'confirmado'"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <div class="box-hora" :class="temposStatus(2)">
      <h5 class="mb-3"><strong>Saída da Solicitante</strong></h5>
      <div class="row mb-3">
        <div class="col-md-3 mb-3">
          <label class="form-label">Data da Chegada:</label>
          <input
            v-if="temposStatus(2) == 'confirmado'"
            type="date"
            id="dtSaidaSol"
            class="form-control"
            :min="hoje"
            :max="amanha"
            v-model="dtSaidaSol"
            onkeydown="return false"
          />
          <input
            v-else-if="!dtSaidaSolConfirmado"
            type="date"
            id="dtSaidaSol"
            class="form-control"
            v-model="dtSaidaSol"
            disabled
          />
          <input
            v-else
            type="date"
            id="dtSaidaSol"
            class="form-control"
            v-model="dtSaidaSolConfirmado"
            disabled
          />
        </div>
        <div class="col-md-2">
          <label class="form-label">Hora da Chegada:</label>
          <input
            v-if="temposStatus(2) == 'confirmado'"
            type="time"
            id="hrSaidaSol"
            class="form-control"
            v-model="hrSaidaSol"
          />
          <input
            v-else
            type="time"
            id="hrSaidaSol"
            class="form-control"
            v-model="hrSaidaSolConfirmado"
            disabled
          />
        </div>
      </div>
      <div class="row">
        <div class="col-md-3">
          <label class="form-label">Confirma chegada à solicitante? </label>
        </div>
        <div class="col-md-3">
          <button
            class="btn btn-success"
            :disabled="temposStatus(2) != 'confirmado'"
            @click="setTempo(dtSaidaSol, hrSaidaSol)"
          >
            Confirmar
          </button>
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
          <input
            v-if="temposStatus(3) == 'confirmado'"
            type="date"
            id="dtChdExec"
            class="form-control"
            :min="hoje"
            :max="amanha"
            v-model="dtChdExec"
            onkeydown="return false"
          />
          <input
            v-else-if="!dtChdExecConfirmado"
            type="date"
            id="dtSaidaSol"
            class="form-control"
            v-model="dtChdExec"
            disabled
          />
          <input
            v-else
            type="date"
            id="dtChdExec"
            class="form-control"
            v-model="dtChdExecConfirmado"
            disabled
          />
        </div>
        <div class="col-md-2">
          <label class="form-label">Hora da Saída:</label>
          <input
            v-if="temposStatus(3) == 'confirmado'"
            type="time"
            id="hrChdExec"
            class="form-control"
            v-model="hrChdExec"
          />
          <input
            v-else
            type="time"
            id="hrChdExec"
            class="form-control"
            v-model="hrChdExecConfirmado"
            disabled
          />
        </div>
      </div>
      <div class="row">
        <div class="col-md-3">
          <label class="form-label">Confirma saída da solicitante? </label>
        </div>
        <div class="col-md-3">
          <button
            class="btn btn-success"
            :disabled="temposStatus(3) != 'confirmado'"
            @click="setTempo(dtChdExec, hrChdExec)"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <div class="box-hora" :class="temposStatus(4)">
      <h5 class="mb-3"><strong>Saída ao Destino</strong></h5>
      <div class="row mb-3">
        <div class="col-md-3 mb-3">
          <label class="form-label">Data da Saída:</label>
          <input
            v-if="temposStatus(4) == 'confirmado'"
            type="date"
            id="dtSaidaExec"
            class="form-control"
            :min="hoje"
            :max="amanha"
            v-model="dtSaidaExec"
            onkeydown="return false"
          />
          <input
            v-else-if="!dtSaidaExecConfirmado"
            type="date"
            id="dtSaidaSol"
            class="form-control"
            v-model="dtChdExec"
            disabled
          />
          <input
            v-else
            type="date"
            id="dtSaidaExec"
            class="form-control"
            v-model="dtSaidaExecConfirmado"
            disabled
          />
        </div>
        <div class="col-md-2">
          <label class="form-label">Hora da Saída:</label>
          <input
            v-if="temposStatus(4) == 'confirmado'"
            type="time"
            id="hrSaidaExec"
            class="form-control"
            v-model="hrSaidaExec"
          />
          <input
            v-else
            type="time"
            id="hrChdExec"
            class="form-control"
            v-model="hrSaidaExecConfirmado"
            disabled
          />
        </div>
      </div>

      <div class="row">
        <div class="col-md-3">
          <label class="form-label">Confirma saída do destino? </label>
        </div>
        <div class="col-md-3">
          <button
            class="btn btn-success"
            :disabled="temposStatus(4) != 'confirmado'"
            @click="setTempo(dtSaidaExec, hrSaidaExec)"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import { useDisparoStore } from "@/stores/disparo";
import { useBaseStore } from "@/stores/base";
import axios from "@/axios/axios-api";

const baseStore = useBaseStore();
const disparoStore = useDisparoStore();
const props = defineProps(["itemTempos"]);

const hoje = computed(() => {
  return new Date().toISOString().split("T")[0];
});

const agora = computed(() => {
  const now = new Date();
  return now.toLocaleTimeString().slice(0, 5);
});

const dtChdSol = ref("");
const dtSaidaSol = ref("");
const dtChdExec = ref("");
const dtSaidaExec = ref("");

const hrChdSol = ref("");
const hrSaidaSol = ref("");
const hrChdExec = ref("");
const hrSaidaExec = ref("");

onMounted(() => {
  dtChdSol.value = hoje.value;
  dtSaidaSol.value = hoje.value;
  dtChdExec.value = hoje.value;
  dtSaidaExec.value = hoje.value;
  hrChdSol.value = agora.value;
  hrSaidaSol.value = agora.value;
  hrChdExec.value = agora.value;
  hrSaidaExec.value = agora.value;
});

const amanha = computed(() => {
  const amanha = new Date();
  amanha.setDate(amanha.getDate() + 1);
  return amanha.toISOString().split("T")[0];
});

const temposStatus = (divNumber) => {
  if (props.itemTempos.statusSolicitacao === 3) {
    if (divNumber === 1) return "confirmado"; // A caminho da solicitante
    return "nao-confirmado"; // A caminho da solicitante
  } else if (props.itemTempos.statusSolicitacao === 4) {
    if (divNumber === 1) return "done"; // Parada na solicitante
    if (divNumber === 2) return "confirmado"; // Parada na solicitante
    return "nao-confirmado"; // Parada na solicitante
  } else if (props.itemTempos.statusSolicitacao === 5) {
    if (divNumber === 1 || divNumber === 2) return "done"; // A caminho da executante
    if (divNumber === 3) return "confirmado"; // A caminho da executante
    return "nao-confirmado"; // A caminho da executante
  } else if (
    props.itemTempos.statusSolicitacao === 6 &&
    props.itemTempos.statusSolicitacao != 7
  ) {
    if (divNumber < 4) return "done"; // Parada na executante
    return "confirmado"; // Parada na executante
  }
  return "done";
};

const dtChdSolConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 1 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[1]?.statusSolicitacao ==
      "4"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[1]?.dataHora.split(
      " "
    )[0];
  }
});

const hrChdSolConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 1 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[1]?.statusSolicitacao ==
      "4"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[1]?.dataHora
      .split(" ")[1]
      .slice(0, 5);
  }
});

const dtSaidaSolConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 1 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[2]?.statusSolicitacao ==
      "5"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[2]?.dataHora.split(
      " "
    )[0];
  }
});

const hrSaidaSolConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 1 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[2]?.statusSolicitacao ==
      "5"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[2]?.dataHora.split(
      " "
    )[1];
  }
});

const dtChdExecConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 2 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[3]?.statusSolicitacao ==
      "6"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[3]?.dataHora.split(
      " "
    )[0];
  }
});

const hrChdExecConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 2 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[3]?.statusSolicitacao ==
      "6"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[3]?.dataHora.split(
      " "
    )[1];
  }
});

const dtSaidaExecConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 3 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[4]?.statusSolicitacao ==
      "7"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[4]?.dataHora.split(
      " "
    )[0];
  }
});

const hrSaidaExecConfirmado = computed(() => {
  if (
    props.itemTempos.regulacao.disparo.tempos_disparo.length > 3 &&
    props.itemTempos.regulacao.disparo.tempos_disparo[4]?.statusSolicitacao ==
      "7"
  ) {
    return props.itemTempos.regulacao.disparo.tempos_disparo[4]?.dataHora.split(
      " "
    )[1];
  }
});

const setTempo = async (data, time) => {
  const authorizedDateTime = new Date(
    props.itemTempos.regulacao.disparo.tempos_disparo[0].dataHora
  );

  const receivingDateTime = new Date(`${data} ${time}`);

  const isValid =
    receivingDateTime > new Date(authorizedDateTime.getTime() + 60000);

  const confirmedTimes = [
    { date: dtChdSolConfirmado.value, hour: hrChdSolConfirmado.value },
    { date: dtSaidaSolConfirmado.value, hour: hrSaidaSolConfirmado.value },
    { date: dtChdExecConfirmado.value, hour: hrChdExecConfirmado.value },
    { date: dtSaidaExecConfirmado.value, hour: hrSaidaExecConfirmado.value },
  ];

  for (const { date, hour } of confirmedTimes) {
    if (date && hour) {
      const confirmedDateTime = new Date(
        new Date(`${date} ${hour}`).getTime() + 60000
      );

      if (receivingDateTime < confirmedDateTime) {
        baseStore.error = {
          status: false,
          msg: "A data e hora de recebimento devem ser posteriores a todas as confirmações.",
        };
        return;
      }
    }
  }

  if (!isValid) {
    baseStore.error = {
      status: false,
      msg: "A data e hora de recebimento devem ser pelo menos 1 minuto após a autorização.",
    };
    return;
  }

  baseStore.loading = true;
  baseStore.error = null;

  const config = {
    headers: {
      Authorization: "Bearer " + baseStore.usuario.tokenAcesso,
    },
  };

  const dados = {
    idSolicitacao: props.itemTempos.regulacao.idSolicitacao,
    time: time,
    data: data,
  };

  try {
    const resp = await axios.post("disparo/setTempo", dados, config);
    baseStore.loading = false;
    if (resp.data.success) {
      disparoStore.getLista("Lista");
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