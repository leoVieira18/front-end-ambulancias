<template>
  <div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados da Solicitante</strong></h4>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">AP Solicitante: </label>
        </div>
        <div class="col-sm-2 mb-3">
          <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="unidadeSelecionada" :options="listaUnidades"
            trackby="NOME_FANTA" none-find="sem resultados" :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
              " :minlength="3" clear-btn list-max-height="190" />
          <input v-else type="text" class="form-control" :value="baseStore.usuario.unidade" disabled />
        </div>
        <div class="col-sm-1 mb-3">
          <label class="form-label">CNES</label>
        </div>
        <div class="col-sm-3 mb-3">
          <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="cnesSelecionado" :options="listaUnidades"
            trackby="COD_UB" none-find="sem resultados" :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
              " :minlength="2" clear-btn list-max-height="190" />
          <input v-else type="text" class="form-control" :value="baseStore.usuario.cnes" disabled />
        </div>
      </div>

      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Unidade de Solicitante</label>
        </div>
        <div class="col-sm-9 mb-3">
          <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="unidadeSelecionada" :options="listaUnidades"
            trackby="NOME_FANTA" none-find="sem resultados" :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
              " :minlength="3" clear-btn list-max-height="190" />
          <input v-else type="text" class="form-control" :value="baseStore.usuario.unidade" disabled />
        </div>
      </div>

      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Data da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="unidadeSelecionada" :options="listaUnidades"
            trackby="NOME_FANTA" none-find="sem resultados" :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
              " :minlength="3" clear-btn list-max-height="190" />
          <input v-else type="text" class="form-control" :value="baseStore.usuario.unidade" disabled />
        </div>
        <div class="col-sm-3 mb-3">
          <label class="form-label">Hora da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <vue3-basic-autocomplete v-if="baseStore.usuarioGestao" v-model="unidadeSelecionada" :options="listaUnidades"
            trackby="NOME_FANTA" none-find="sem resultados" :input-class="v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
              " :minlength="3" clear-btn list-max-height="190" />
          <input v-else type="text" class="form-control" :value="baseStore.usuario.unidade" disabled />
        </div>
      </div>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">Telefone: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <label class="form-label">2234-5678 </label>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados do Paciente</strong></h4>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <div>
            <label class="form-label">Possui CPF?</label>
          </div>
          <div class="mr-3 form-check form-check-inline">
            <input class="form-check-input" type="radio" name="cpf" id="inlineRadio1" value="1" v-model="cpf" />
            <label class="form-check-label" for="inlineRadio1">Sim</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" name="cpf" id="inlineRadio2" value="0" v-model="cpf" />
            <label class="form-check-label" for="inlineRadio2">Não</label>
          </div>
        </div>
        <div class="col-sm-3">
          <label class="form-label">CPF / DNV do Paciente: </label>
          <input type="text" class="form-control" :value="baseStore.usuario.cnes" :disabled="cpf == 0" />
        </div>
        <div v-if="cpf == 0" class="col-sm-6">
          <label class="form-label">Justifique o não preenchimento </label>
          <input type="text" class="form-control" :value="baseStore.usuario.cnes" :disabled="cpf == 1" />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-12">
          <label class="form-label">Nome do Paciente:</label>
          <input type="text" class="form-control" :value="baseStore.usuario.unidade" :disabled="cpf == 1" />
        </div>
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label class="form-label">Sexo</label>
          <select class="form-select" :disabled="cpf == 1">
            <option selected disabled>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
          </select>
        </div>
        <div class="col-sm-1">
          <label class="form-label">Idade: </label>
          <input type="text" class="form-control" :value="baseStore.usuario.cnes" :disabled="cpf == 1" />
        </div>
        <div class="col-sm-1">
          <span>anos</span>
        </div>
        <div class="col-sm-1">
          <input type="text" class="form-control" :value="baseStore.usuario.cnes" :disabled="cpf == 1" />
        </div>
        <div class="col-sm-6">
          <span>meses (para menores de um ano)</span>
        </div>
      </div>
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados Clínicos</strong></h4>

      <div class="row align-items-end mb-3">
        <div class="col-sm-4">
          <label class="form-label">Classificação de Risco</label>
          <select class="form-select" v-model="classificacaoSelecionada">
            <option v-if="!classificacaoSelecionada" disabled value="">Selecione</option>
            <option v-for="option in classificaco" :value="selects.nome">
              {{ option.nome }}
            </option>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Tipo de Ambulância</label>
          <select class="form-select" v-model="tipoAmbulanciaSelecionada">
            <option v-if="!tipoAmbulanciaSelecionada" disabled value="">Selecione</option>
            <option v-for="option in selects.TipoAmbulancia" :value="selects.TipoAmbulancia">
              {{ option.tipo }}
            </option>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Tipo de Urgência</label>
          <select class="form-select" v-model="tipoUrgenciaSelecionada">
            <option v-if="!tipoUrgenciaSelecionada" disabled value="">Selecione</option>
            <option v-for=" option in selects.TipoUrgencia" :value="selects">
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
            <input class="form-check-input" type="radio" name="medicoUnidade" id="perguntaMedico1" value="1"
              v-model="medicoUnidade" />
            <label class="form-check-label" for="perguntaMedico1">Sim</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" name="medicoUnidade" id="perguntaMedico2" value="0"
              v-model="medicoUnidade" />
            <label class="form-check-label" for="perguntaMedico2">Não</label>
          </div>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Profissional Solicitante</label>
          <select class="form-select">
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
            <input type="text" class="form-control" id="pa" />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">mmHg</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="fc">FC:</label>
          <div class="input-group mb-3">
            <input type="text" class="form-control" id="fc" />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">bpm</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="fr">FR:</label>
          <div class="input-group mb-3">
            <input type="text" class="form-control" id="fr" />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">Irpm</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="temperatura">Temp:</label>
          <div class="input-group mb-3">
            <input type="text" class="form-control" id="temperatura" />
            <div class="input-group-append">
              <span class="input-group-text" id="basic-addon2">Cº</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="peso">Peso:</label>
          <div class="input-group mb-3">
            <input type="text" class="form-control" id="peso" />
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
            <select class="form-select" v-model="respostaOcular">
              <option v-if="!respostaOcular" disabled value="">Selecione</option>
              <option v-for="option in selects.Glasgow.ocular" :value="option.valor">
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Resposta Verbal</label>
          <div class="mb-3">
            <select class="form-select" v-model="respostaVerbal">
              <option v-if="!respostaVerbal" disabled value="">Selecione</option>
              <option v-for="option in selects.Glasgow.verbal" :value="option.valor">
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Resposta Motora</label>
          <div class="mb-3">
            <select class="form-select" v-model="respostaMotora">
              <option v-if="!respostaMotora" disabled value="">Selecione</option>
              <option v-for="option in selects.Glasgow.motora" :value="option.valor">
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="glasgow">Glasgow:</label>
          <div class="mb-3">
            <input type="text" class="form-control" id="glasgow" v-model="pontuacaoTotal" disabled />
          </div>
        </div>
      </div>
      <div class="row align-items-end mb-3">
        <div class="col-sm-5">
          <label for="pa">Teste de antígeno para COVID na data de hoje?:</label>
          <div class="mb-3">
            <select class="form-select">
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
            <select class="form-select" v-model="ventilacaoSelecionada">
              <option v-if="!ventilacaoSelecionada" disabled value="">Selecione</option>
              <option v-for="option in selects.OpcaoVentilacao" :value="selects.OpcaoVentilacao">
                {{ option.descricao }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>

    {{ OpcaoVentilacao }}

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Histórico</strong></h4>
      <textarea class="form-control" name="historico" id="" rows="10"></textarea>
    </div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Hipótese Diagnóstica </strong></h4>
      <textarea class="form-control" name="historico" id="" rows="5"></textarea>
    </div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Observações da solicitação</strong></h4>
      <textarea class="form-control" name="historico" id="" rows="5"></textarea>
    </div>

    <div class="clearfix mb-5">
      <button class="btn btn-primary float-end" @click="prosseguir()">
        Enviar Solicitação
        <i class="bi bi-send"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, watch, ref, onMounted, reactive } from "vue";
import { vMaska } from "maska";
import { useBaseStore } from "@/stores/base";
import { useNotificacaoStore } from "@/stores/notificacao";
import { useVuelidate } from "@vuelidate/core";
import { required, minLength, requiredIf } from "@vuelidate/validators";

const baseStore = useBaseStore();
const store = useNotificacaoStore();

const dados_gerais = computed(() => store.dados_gerais);
const data_ocorrencia = computed(() => store.dados_gerais.data_ocorrencia);
const selects = computed(() => baseStore.selects);
const listaUnidades = computed(() => baseStore.listaUnidades);

onMounted(() => {
  if (store.dados_gerais.unidade_cnes) {
    cnesSelecionado.value = listaUnidades.value.filter(
      (i) => i.COD_UB == store.dados_gerais.unidade_cnes
    )[0];
  }

  if (!baseStore.usuarioGestao) {
    store.dados_gerais.unidade_cnes = baseStore.usuario.cnes;
  }
});

const classificaco = reactive([{ nome: 'Emergência', valor: '1' }, { nome: 'Urgência', valor: '2' }])

const classificacaoSelecionada = ref("");
const unidadeSelecionada = ref("");
const tipoAmbulanciaSelecionada = ref("");
const cnesSelecionado = ref("");
const tipoUrgenciaSelecionada = ref("");
const ventilacaoSelecionada = ref("");
const medicoUnidade = ref(null);
const cpf = ref("1");

const respostaOcular = ref("4");
const respostaVerbal = ref("5");
const respostaMotora = ref("6");

const pontuacaoTotal = computed(() =>
  parseInt(respostaOcular.value) +
  parseInt(respostaVerbal.value) +
  parseInt(respostaMotora.value)
);

// watch(pontuacaoTotal, (newVal) => {
//   console.log("New GCS Total:", newVal);
// });

watch(unidadeSelecionada, (v) => {
  if (v && typeof v == "object") {
    cnesSelecionado.value = v;
    store.dados_gerais.unidade_cnes = v.COD_UB;
  } else {
    cnesSelecionado.value = "";
    store.dados_gerais.unidade_cnes = "";
  }
});

watch(cnesSelecionado, (v) => {
  if (v && typeof v == "object") {
    unidadeSelecionada.value = v;
    store.dados_gerais.unidade_cnes = v.COD_UB;
  } else {
    unidadeSelecionada.value = "";
    store.dados_gerais.unidade_cnes = "";
  }
});

const etiologia_id = computed(() => store.dados_gerais.etiologia_id);
watch(etiologia_id, (v) => {
  store.dados_gerais.etiologia_outros = "";
});

const isOutros = computed(() => {
  if (etiologia_id.value == 9) return true;
  else false;
});

const limiteData = (value) => {
  if (value.length < 10) return false;
  let d = value.split("-");
  let data = new Date(parseInt(d[0]), parseInt(d[1]) - 1, parseInt(d[2]));

  if (data.getTime() > new Date().getTime()) return false;
  if (data.getTime() < 946778400000) return false;

  return true;
};

const validaDataOcorrencia = () => {
  if (!data_ocorrencia.value) return true;
  else {
    if (limiteData(data_ocorrencia.value)) return true;
    else return false;
  }
};

const setHoje = (payload) => {
  store.dados_gerais[payload] = new Date().toISOString().split("T")[0];
};

const rules = {
  tipo_notificacao: { required },
  etiologia_id: { required },
  etiologia_outros: { requiredIf: requiredIf(isOutros) },
  data_procedimento: { required, minLength: minLength(10, limiteData) },
  data_ocorrencia: { validaDataOcorrencia },
  unidade_cnes: { required },
};

const v = useVuelidate(rules, dados_gerais);

// const prosseguir = () => {
//     v.value.$touch()
//     if (v.value.$invalid) console.log('inválido');
//     else store.etapa = 2
// }

const prosseguir = () => {
  store.etapa = 2;
};
</script>

<style></style>