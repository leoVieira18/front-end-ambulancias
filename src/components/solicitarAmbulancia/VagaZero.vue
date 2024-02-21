<template>
  <div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados da Solicitante</strong></h4>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">AP Solicitante: </label>
        </div>
        <div class="col-sm-2 mb-3">
          <input
            v-if="baseStore.usuarioGestao"
            type="text"
            class="form-control"
            v-maska
            data-maska="#.#"
            v-model="apUnidadeSelecionada"
            disabled
          />
          <input
            v-else
            type="text"
            class="form-control"
            v-maska
            data-maska="#.#"
            :value="baseStore.usuario.ap"
            disabled
          />
        </div>
        <div class="col-sm-1 mb-3">
          <label class="form-label">CNES</label>
        </div>
        <div class="col-sm-3 mb-3">
          <input
            v-if="baseStore.usuarioGestao"
            type="text"
            class="form-control"
            v-model="store.solicitacao.cnesSolicitante"
            disabled
          />
          <input
            v-else
            type="text"
            class="form-control"
            :value="baseStore.usuario.cnes"
            disabled
          />
        </div>
      </div>

      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Unidade Solicitante</label>
        </div>
        <div class="col-sm-9 mb-3">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="unidadeSelecionada"
            :options="selects.Unidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            input-class="form-control"
            :minlength="3"
            clear-btn
            list-max-height="190"
          />
          <input
            v-else
            type="text"
            class="form-control"
            :value="baseStore.usuario.unidade"
            disabled
          />
        </div>
      </div>

      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Data da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <input type="date" class="form-control" v-model="dataSolicitacao" />
        </div>
        <div class="col-sm-3 mb-3">
          <label class="form-label">Hora da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <input type="time" class="form-control" :value="horaSolicitacao" />
        </div>
      </div>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Telefone: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <input
            type="text"
            class="form-control"
            v-maska
            data-maska="####-####"
            :value="telefoneUnidadeSelecionada"
            disabled
          />
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados do Paciente</strong></h4>

      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <label class="form-label">CPF do Paciente: </label>
          <div class="input-group">
            <input
              type="text"
              class="form-control"
              v-model="store.cpf"
              v-maska
              data-maska="###.###.###-##"
              :disabled="cpf == 0"
            />
            <div class="input-group-append">
              <button
                type="button"
                class="btn btn-primary"
                @click="store.consultarCadweb"
              >
                <i class="bi bi-search"></i> Buscar
              </button>
            </div>
          </div>
        </div>
        <div class="col-sm-3">
          <div>
            <label class="form-label">Possui CPF?</label>
          </div>
          <div class="mr-3 form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="cpf"
              id="inlineRadio1"
              value="1"
              v-model="cpf"
            />
            <label class="form-check-label" for="inlineRadio1">Sim</label>
          </div>
          <div class="form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="cpf"
              id="inlineRadio2"
              value="0"
              @click="limparDadosPaciente"
              v-model="cpf"
            />
            <label class="form-check-label" for="inlineRadio2">Não</label>
          </div>
        </div>
        <div v-if="cpf == 0" class="col-sm-5">
          <label class="form-label">Justifique o não preenchimento </label>
          <input
            type="text"
            class="form-control"
            :value="store.paciente.justificativa"
            :disabled="cpf == 1"
          />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-12">
          <label class="form-label">Nome do Paciente:</label>
          <input
            type="text"
            class="text-uppercase"
            v-model="store.paciente.nome"
            :class="v.nome.$error ? 'form-control is-invalid' : 'form-control'"
            :disabled="cpf == 1"
          />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-2">
          <label class="form-label">Sexo</label>
          <select
            v-model="store.paciente.sexo"
            :class="v.sexo.$error ? 'form-select is-invalid' : 'form-select'"
            :disabled="cpf == 1"
          >
            <option selected disabled>Selecione</option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
            <option value="O">Outros</option>
          </select>
        </div>
        <div class="col-sm-1">
          <label class="form-label">Idade: </label>
          <input
            type="text"
            class="form-control"
            v-model="store.paciente.idade"
            :disabled="
              cpf == 1 ||
              (store.paciente.idade == 0 && store.paciente.idade != '')
            "
          />
        </div>
        <div class="col-sm-1">
          <span>anos</span>
        </div>
        <div class="form-check col-sm-3">
          <input
            class="form-check-input"
            type="checkbox"
            v-model="menorUmAno"
            value="1"
            id="flexCheckDefault"
          />
          <label class="form-check-label" for="flexCheckDefault">
            Paciente menor de 1 ano?
          </label>
        </div>
        <div v-if="menorUmAno == 1" class="col-sm-1">
          <input
            type="text"
            class="form-control"
            v-model="store.paciente.iddMeses"
            v-maska
            data-maska="##"
            :disabled="cpf == 1"
          />
        </div>
        <div v-if="menorUmAno == 1" class="col-sm-4">
          <span>meses (para menores de um ano)</span>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados Clínicos</strong></h4>

      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <label class="form-label">Classificação de Risco</label>
          <select
            class="form-select"
            v-model="store.solicitacao.classificacoRisco"
          >
            <option
              v-if="!store.solicitacao.classificacoRisco"
              disabled
              value=""
            >
              Selecione
            </option>
            <option
              v-for="(option, index) in classificaco"
              :value="option.id"
              :key="index"
            >
              {{ option.nome }}
            </option>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Tipo de Ambulância</label>
          <select
            class="form-select"
            v-model="store.solicitacao.idTipoAmbulanciaSolicitacao"
          >
            <option
              v-if="!store.solicitacao.idTipoAmbulanciaSolicitacao"
              disabled
              value=""
            >
              Selecione
            </option>
            <option
              v-for="(option, index) in selects.TipoAmbulancia"
              :value="option.id"
              :key="index"
            >
              {{ option.tipo }}
            </option>
          </select>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Tipo de Urgência</label>
          <select
            class="form-select"
            v-model="store.solicitacao.idOpcaoTipoUrgencia"
          >
            <option
              v-if="!store.solicitacao.idOpcaoTipoUrgencia"
              disabled
              value=""
            >
              Selecione
            </option>
            <option
              v-for="(option, index) in selects.TipoUrgencia"
              :value="option.id"
              :key="index"
            >
              {{ option.descricao }}
            </option>
          </select>
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <div>
            <label class="form-label">Há médico em sua unidade?</label>
          </div>
          <div class="mr-3 form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="medicoUnidade"
              id="perguntaMedico1"
              value="1"
              v-model="medicoUnidade"
            />
            <label class="form-check-label" for="perguntaMedico1">Sim</label>
          </div>
          <div class="form-check form-check-inline">
            <input
              class="form-check-input"
              type="radio"
              name="medicoUnidade"
              id="perguntaMedico2"
              value="0"
              v-model="medicoUnidade"
            />
            <label class="form-check-label" for="perguntaMedico2">Não</label>
          </div>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Profissional Solicitante</label>
          <select
            class="form-select"
            v-model="store.solicitacao.idOpcaoProfSolicitacao"
          >
            <template v-if="medicoUnidade == 1">
              <option selected disabled>Selecione</option>
              <option value="1">Médico</option>
            </template>
            <template v-else-if="medicoUnidade == 0">
              <option selected disabled>Selecione</option>
              <option value="2">Dentista</option>
              <option value="3">Enfermeiro</option>
            </template>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Número do Conselho do Profissional</label>
          <input class="form-control" type="text" name="a" id="a" />
        </div>
      </div>
      <div class="row align-items-end mb-3">
        <div class="col-sm-8">
          <label class="form-label">Nome do Profissional</label>
          <input class="form-control" type="text" name="a" id="a" />
        </div>
        <div class="col-sm-4">
          <label class="form-label">Telefone do Profissional</label>
          <input class="form-control" type="tel" name="tel" id="a" />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label for="pa">PA:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="pa"
              v-model="store.solicitacao.pa"
              v-maska
              data-maska="###/###"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">mmHg</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="fc">FC:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="fc"
              v-maska
              data-maska="###"
              v-model="store.solicitacao.pfc"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">bpm</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="fr">FR:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="fr"
              v-maska
              data-maska="##"
              v-model="store.solicitacao.fr"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">Irpm</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="temperatura">Temp:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="temperatura"
              v-maska
              data-maska="##,#"
              v-model="store.solicitacao.temp"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">ºC</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="peso">Peso:</label>
          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              id="peso"
              v-maska
              data-maska="###"
              v-model="store.solicitacao.peso"
            />
            <div class="input-group-append">
              <span class="input-group-text" id="peso">Kg</span>
            </div>
          </div>
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label for="pa">Resposta Ocular</label>
          <div class="mb-3">
            <select class="form-select" v-model="store.glasgow[2].idGlasgow">
              <option v-if="!store.glasgow.idGlasgow" disabled value="">
                Selecione
              </option>
              <option
                v-for="(option, index) in selects.Glasgow.ocular"
                :value="option.valor"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>

        <div class="col-sm-3">
          <label for="pa">Resposta Verbal</label>
          <div class="mb-3">
            <select class="form-select" v-model="store.glasgow[1].idGlasgow">
              <option v-if="!store.glasgow.idGlasgow" disabled value="">
                Selecione
              </option>
              <option
                v-for="(option, index) in selects.Glasgow.verbal"
                :value="option.valor"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Resposta Motora</label>
          <div class="mb-3">
            <select class="form-select" v-model="store.glasgow[0].idGlasgow">
              <option v-if="!store.glasgow.idGlasgow" disabled value="">
                Selecione
              </option>
              <option
                v-for="(option, index) in selects.Glasgow.motora"
                :value="option.valor"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="glasgow">Glasgow:</label>
          <div class="mb-3">
            <input
              type="text"
              class="form-control"
              id="glasgow"
              v-model="store.solicitacao.glasgowValor"
              disabled
            />
          </div>
        </div>
      </div>
      <div class="row align-items-end mb-3">
        <div class="col-sm-5">
          <label for="pa">Teste de antígeno para COVID na data de hoje?:</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.solicitacao.testeAntigeno"
            >
              <option selected>Selecione</option>
              <option value="1">Sem Informação</option>
              <option value="2">Positivo</option>
              <option value="3">Negativo</option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Ventilação:</label>
          <div class="mb-3">
            <select
              class="form-select"
              v-model="store.solicitacao.idOpcaoVentilacao"
            >
              <option
                v-if="!store.solicitacao.idOpcaoVentilacao"
                disabled
                value=""
              >
                Selecione
              </option>
              <option
                v-for="(option, index) in selects.OpcaoVentilacao"
                :value="option.id"
                :key="index"
              >
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Histórico</strong></h4>
      <textarea
        class="form-control"
        v-model="store.solicitacao.historico"
        rows="10"
      ></textarea>
    </div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Hipótese Diagnóstica </strong></h4>
      <textarea
        class="form-control"
        v-model="store.solicitacao.hipoteseDiagnostica"
        rows="5"
      ></textarea>
    </div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Observações da solicitação</strong></h4>
      <textarea
        class="form-control"
        v-model="store.solicitacao.observacao"
        rows="5"
      ></textarea>
    </div>

    <div class="clearfix mb-5">
      <button class="btn btn-primary float-end" @click="enviar()">
        Enviar Solicitação
        <i class="bi bi-send"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, ref, onMounted, reactive, watchEffect } from "vue";
import { vMaska } from "maska";
import { useBaseStore } from "@/stores/base";
import { useSolicitacaoStore } from "@/stores/solicitacao";
import { useVuelidate } from "@vuelidate/core";
import { required, minLength, requiredIf } from "@vuelidate/validators";

const baseStore = useBaseStore();
const store = useSolicitacaoStore();

const paciente = computed(() => store.paciente);
// const solicitacao = computed(() => store.solicitacao);
const selects = computed(() => baseStore.selects);
const listaUnidades = computed(() => baseStore.listaUnidades);

const telefoneUnidadeSelecionada = ref("");

watchEffect(() => {
  const selectedUnidade = selects.value.Unidades.find(
    (unit) => unit.NOME_FANTA === unidadeSelecionada.value
  );

  if (selectedUnidade) {
    telefoneUnidadeSelecionada.value = selectedUnidade.TELEFONE;
  }
});

onMounted(() => {
  dataSolicitacao.value = new Date().toISOString().split("T")[0];
  let hora =
    new Date().getHours() < 10
      ? `0${new Date().getHours()}`
      : `${new Date().getHours()}`;
  let min =
    new Date().getMinutes() < 10
      ? `0${new Date().getMinutes()}`
      : `${new Date().getMinutes()}`;
  horaSolicitacao.value = `${hora}:${min}`;
});

const classificaco = reactive([
  { nome: "Emergência", valor: "1" },
  { nome: "Urgência", valor: "2" },
]);

const dataSolicitacao = ref("");
const horaSolicitacao = ref("");
const unidadeSelecionada = ref(baseStore.usuario.unidade);
const apUnidadeSelecionada = ref(baseStore.usuario.ap);
const medicoUnidade = ref(null);
const cpf = ref("1");
const menorUmAno = ref("");

store.solicitacao.glasgowValor = computed(
  () =>
    parseInt(store.glasgow[2].idGlasgow) +
    parseInt(store.glasgow[1].idGlasgow) +
    parseInt(store.glasgow[0].idGlasgow)
);

watch(
  () => unidadeSelecionada.value,
  (newVal) => {
    if (newVal && newVal.DIST_SANIT && newVal.COD_UB && newVal.TELEFONE) {
      apUnidadeSelecionada.value = newVal.DIST_SANIT;
      store.solicitacao.cnesSolicitante = newVal.COD_UB;
      telefoneUnidadeSelecionada.value = newVal.TELEFONE;
    }
  },
  { immediate: true }
);

watch(
  () => store.paciente.iddMeses,
  (newVal) => {
    if (newVal > 12) {
      store.paciente.iddMeses = "";
    }
  },
  { immediate: true }
);

const rules = {
  nome: { required },
  sexo: { required },
  // etiologia_outros: { requiredIf: requiredIf(isOutros) },
  // data_procedimento: { required, minLength: minLength(10, limiteData) },
  // data_ocorrencia: { validaDataOcorrencia },
  // unidade_cnes: { required },
};

const v = useVuelidate(rules, paciente);

const limparDadosPaciente = () => {
  store.paciente.idSMS = "";
  store.cpf = "";
  store.paciente.nome = "";
  store.paciente.sexo = "";
  store.paciente.idade = "";
  store.paciente.iddMeses = "";
};

const enviar = () => {
  v.value.$touch();
  if (v.value.$invalid) console.log("inválido");
  else {
    let dados = {
      paciente: {
        ...store.paciente,
      },
      solicitacao: {
        ...store.solicitacao,
      },
      glasgow: {
        ...store.glasgow,
      },
    };

    store.salvar(dados);
  }
};
</script>

<style></style>