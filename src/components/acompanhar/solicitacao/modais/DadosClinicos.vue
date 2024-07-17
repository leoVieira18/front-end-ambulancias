<template>
  <div>
    <Titulo nome="Liberação ambulância da central para a solicitante" />
  </div>

  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5>
        <strong>Unidade Solicitante: </strong>
        {{ props.item.unidade_solicitante.NOME_FANTA }}
      </h5>
    </div>
  </div>
  <div class="box-sol text-center">
    <div class="row mb-4">
      <div class="col">
        <strong>Data Solicitação: </strong>
        {{ formattedDate(props.item.dhSolicitacao) }}
      </div>

      <div class="col">
        <span
          ><strong>Telefone de Contato da Unidade: </strong>
          {{ formattedTel(props.item.unidade_solicitante.TELEFONE) }}
        </span>
      </div>
    </div>
    <div class="row">
      <div class="col">
        <span
          ><strong>Profissional Solicitante: </strong>
          {{ props.item.nomeProfissional }}
        </span>
      </div>

      <div class="col">
        <span
          ><strong>Telefone de Contato: </strong>
          {{ props.item.telefoneProfissional }}
        </span>
      </div>
    </div>
  </div>
  <div>
    <Titulo nome="Informações do Paciente" />
  </div>
  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5 style="color: #004a80">
        <strong>Dados do Paciente</strong>
      </h5>
    </div>
  </div>
  <div class="box-sol">
    <div class="row mb-3">
      <div class="col-6">
        <span
          ><strong>Nome do Paciente: </strong>
          {{ props.item.paciente.nome }}
        </span>
      </div>
      <div class="col-1">
        <span
          ><strong>Idade: </strong>
          {{ props.item.paciente.idade }}
        </span>
      </div>
      <div class="col-2">
        <span
          ><strong>CPF: </strong>
          {{ props.item.paciente.cpfPaciente }}
        </span>
      </div>
      <div class="col-3">
        <span><strong>Sexo: </strong></span>
        <span v-if="props.item.paciente.sexo == '1'">Masculino</span>
        <span v-else-if="props.item.paciente.sexo == '2'">Feminino</span>
        <span v-else>Outros</span>
      </div>
    </div>
  </div>
  <div class="row">
    <div class="col-sm-12 text-center mb-3">
      <h5 style="color: #004a80">
        <strong>Dados Clínicos</strong>
      </h5>
    </div>
  </div>
  <div>
    <table class="table table-bordered text-center">
      <thead>
        <tr class="table-secondary">
          <th>PA</th>
          <th>FC</th>
          <th>FR</th>
          <th>TEMP</th>
          <th>GLASGOW</th>
          <th>PESO</th>
          <th>VENTILAÇÃO</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ props.item.pa }} mmHg</td>
          <td>{{ props.item.fc }} bpm</td>
          <td>{{ props.item.fr }} irpm</td>
          <td>{{ props.item.temp }} ºC</td>
          <td>{{ props.item.glasgowValor }}</td>
          <td>{{ props.item.peso }} kg</td>
          <td>{{ props.item.ventilacao }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div>
    <strong> Classificação de Risco:   </strong>
    {{ props.item.classificacaoRisco }}
  </div>
  <div>
    <strong> CID Diagnóstico:  </strong>
    {{ props.item.cid10 }}
  </div>
  <div>
    <strong> Teste de antígeno para COVID:  </strong>
    <span v-if="props.item.testeAntigeno == 1">Sem Informação</span>
    <span v-else-if="props.item.testeAntigeno == 2">Positivo</span>
    <span v-else>Negativo</span>
  </div>
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Histórico</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ props.item.historico }}
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Hipótese Diagnóstica</strong>
      </h5>
    </div>
  </div>
  <hr />
  {{ props.item.hipoteseDiagnostica }}
  <div class="row mt-4">
    <div class="col-sm-12 text-start">
      <h5 style="color: #004a80">
        <strong>Observações</strong>
      </h5>
    </div>
  </div>
  <hr />
  <span v-if="props.item.observacao">
    {{ props.item.observacao }}
  </span>
  <span v-else>Sem observações</span>
</template>

<script setup>
import Titulo from "../../../layout/Titulo.vue";
const props = defineProps(["item"]);

const formattedTel = (num) => {
  if (num.length === 9) {
    return num.slice(0, 5) + "-" + num.slice(5);
  } else if (num.length === 8) {
    return num.slice(0, 4) + "-" + num.slice(4);
  }
  return num;
};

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
    justificativa: motivoCancelamento.value,
  };
  try {
    const resp = await axios.post("solicitacao/setCancelar", dados, config);
    baseStore.loading = false;
    regulacaoStore.desbloquearSolicitacao(props.item.id);
    if (resp.data.success) {
      emit("close");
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
</script>

<style></style>