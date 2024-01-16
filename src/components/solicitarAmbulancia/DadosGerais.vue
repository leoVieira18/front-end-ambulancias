<template>
  <div>
    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Dados da Solicitante</strong></h4>
      <div class="row align-items-end">
        <div class="col-sm-3 mb-3">
          <label class="form-label">AP Solicitante: </label>
        </div>
        <div class="col-sm-2 mb-3">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="unidadeSelecionada"
            :options="listaUnidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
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
        <div class="col-sm-1 mb-3">
          <label class="form-label">CNES</label>
        </div>
        <div class="col-sm-3 mb-3">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="cnesSelecionado"
            :options="listaUnidades"
            trackby="COD_UB"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
            :minlength="2"
            clear-btn
            list-max-height="190"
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
          <label class="form-label">Unidade de Solicitante</label>
        </div>
        <div class="col-sm-9 mb-3">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="unidadeSelecionada"
            :options="listaUnidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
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
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="unidadeSelecionada"
            :options="listaUnidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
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
        <div class="col-sm-3 mb-3">
          <label class="form-label">Hora da Solicitação: </label>
        </div>
        <div class="col-sm-3 mb-3">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="unidadeSelecionada"
            :options="listaUnidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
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
        <div class="col-sm-12">
          <label class="form-label">Nome do Paciente:</label>
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="unidadeSelecionada"
            :options="listaUnidades"
            trackby="NOME_FANTA"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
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

      <div class="row align-items-end mb-3">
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
            />
            <label class="form-check-label" for="inlineRadio2">Não</label>
          </div>
        </div>
        <div class="col-sm-3">
          <label class="form-label">CPF / DNV do Paciente: </label>
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="cnesSelecionado"
            :options="listaUnidades"
            trackby="COD_UB"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
            :minlength="2"
            clear-btn
            list-max-height="190"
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

      <div class="row align-items-end mb-3">
        <div class="col-sm-3">
          <label class="form-label">Sexo</label>
          <select class="form-select">
            <option selected>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
          </select>
        </div>
        <div class="col-sm-1">
          <label class="form-label">Idade: </label>
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="cnesSelecionado"
            :options="listaUnidades"
            trackby="COD_UB"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
            :minlength="2"
            clear-btn
            list-max-height="190"
          />
          <input
            v-else
            type="text"
            class="form-control"
            :value="baseStore.usuario.cnes"
          />
        </div>
        <div class="col-sm-1">
          <span>anos</span>
        </div>
        <div class="col-sm-1">
          <vue3-basic-autocomplete
            v-if="baseStore.usuarioGestao"
            v-model="cnesSelecionado"
            :options="listaUnidades"
            trackby="COD_UB"
            none-find="sem resultados"
            :input-class="
              v.unidade_cnes.$error ? 'form-control is-invalid' : 'form-control'
            "
            :minlength="2"
            clear-btn
            list-max-height="190"
          />
          <input
            v-else
            type="text"
            class="form-control"
            :value="baseStore.usuario.cnes"
          />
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
          <select class="form-select">
            <option selected>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Tipo de Ambulância</label>
          <select class="form-select">
            <option selected>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Tipo de Urgência</label>
          <select class="form-select">
            <option selected>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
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
              name="cpf"
              id="inlineRadio1"
              value="1"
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
            />
            <label class="form-check-label" for="inlineRadio2">Não</label>
          </div>
        </div>

        <div class="col-sm-4">
          <label class="form-label">Profissional Solicitante</label>
          <select class="form-select">
            <option selected>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
          </select>
        </div>
        <div class="col-sm-4">
          <label class="form-label">Número do Conselho do Profissional</label>
          <select class="form-select">
            <option selected>Selecione</option>
            <option value="1">Masculino</option>
            <option value="2">Feminino</option>
            <option value="3">Outros</option>
          </select>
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
      </div>

      <div class="row align-items-end mb-3">
        <div class="col-sm-2">
          <label for="peso">Peso:</label>
          <div class="input-group mb-3">
            <input type="text" class="form-control" id="peso" />
            <div class="input-group-append">
              <span class="input-group-text" id="peso">Kg</span>
            </div>
          </div>
        </div>
        <div class="col-sm-2">
          <label for="pa">Glasgow:</label>
          <div class="mb-3">
            <input type="text" class="form-control" id="pa" />
          </div>
        </div>
        <div class="col-sm-5">
          <label for="pa">Teste de antígeno para COVID na data de hoje?:</label>
          <div class="mb-3">
            <select class="form-select">
              <option selected>Selecione</option>
              <option value="1">Masculino</option>
              <option value="2">Feminino</option>
              <option value="3">Outros</option>
            </select>
          </div>
        </div>
        <div class="col-sm-3">
          <label for="pa">Ventilação:</label>
          <div class="mb-3">
            <select class="form-select">
              <option selected>Selecione</option>
              <option value="1">Masculino</option>
              <option value="2">Feminino</option>
              <option value="3">Outros</option>
            </select>
          </div>
        </div>
      </div>

      <!-- <b-col cols="4" lg="2">
        <b-form-group
          :state="!errors.has('formulario.pa')"
          :invalid-feedback="errors.first('formulario.pa')"
          label-for="pa"
        >
          <label class="form-label"> PA: </label>
          <b-input-group size="sm">
            <b-form-input
              size="sm"
              ref="pa"
              name="pa"
              id="pa"
              v-mask="'###/###'"
              v-validate="'required'"
              :class="{ 'is-invalid': errors.has('formulario.pa') }"
              :disabled="perfil == 1 || perfil == 3 || status_id >= 3"
            >
            </b-form-input>
            <b-input-group-append>
              <b-input-group-text>mmHg</b-input-group-text>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
      </b-col>
      <b-col cols="4" lg="2">
        <b-form-group
          :state="!errors.has('formulario.fc')"
          :invalid-feedback="errors.first('formulario.fc')"
          label-for="fc"
        >
          <label class="form-label"> FC: </label>
          <b-input-group size="sm">
            <b-form-input
              size="sm"
              ref="fc"
              name="fc"
              id="fc"
              v-mask="'###'"
              v-validate="'required'"
              :class="{ 'is-invalid': errors.has('formulario.fc') }"
              :disabled="perfil == 1 || perfil == 3 || status_id >= 3"
            >
            </b-form-input>
            <b-input-group-append>
              <b-input-group-text>bpm</b-input-group-text>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
      </b-col>
      <b-col cols="4" lg="2">
        <b-form-group
          :state="!errors.has('formulario.fr')"
          :invalid-feedback="errors.first('formulario.fr')"
          label-for="fr"
        >
          <label class="form-label"> FR: </label>
          <b-input-group size="sm">
            <b-form-input
              size="sm"
              ref="fr"
              name="fr"
              id="fr"
              v-mask="'###'"
              v-validate="'required'"
              :class="{ 'is-invalid': errors.has('formulario.fr') }"
              :disabled="perfil == 1 || perfil == 3 || status_id >= 3"
            >
            </b-form-input>
            <b-input-group-append>
              <b-input-group-text>irpm</b-input-group-text>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
      </b-col>
      <b-col cols="4" lg="2">
        <b-form-group
          :state="!errors.has('formulario.temperatura')"
          :invalid-feedback="errors.first('formulario.temperatura')"
          label-for="temperatura"
        >
          <label class="form-label"> Temperatura: </label>
          <b-input-group size="sm">
            <b-form-input
              size="sm"
              ref="temperatura"
              name="temperatura"
              id="temperatura"
              v-mask="'##,#'"
              v-validate="'required'"
              :class="{ 'is-invalid': errors.has('formulario.temperatura') }"
              :disabled="perfil == 1 || perfil == 3 || status_id >= 3"
            >
            </b-form-input>
            <b-input-group-append>
              <b-input-group-text>ºC</b-input-group-text>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
      </b-col>
      <b-col cols="4" lg="2">
        <b-form-group
          :state="!errors.has('formulario.peso')"
          :invalid-feedback="errors.first('formulario.peso')"
          label-for="peso"
        >
          <label class="form-label"> Peso: </label>
          <b-input-group size="sm">
            <b-form-input
              size="sm"
              ref="peso"
              name="peso"
              id="peso"
              v-mask="'###'"
              v-validate="'required'"
              :class="{ 'is-invalid': errors.has('formulario.peso') }"
              :disabled="perfil == 1 || perfil == 3 || status_id >= 3"
            >
            </b-form-input>
            <b-input-group-append>
              <b-input-group-text>kg</b-input-group-text>
            </b-input-group-append>
          </b-input-group>
        </b-form-group>
      </b-col> -->
    </div>

    <div class="box-branco sombra borda">
      <h4 class="mb-3"><strong>Histórico</strong></h4>
      <textarea
        class="form-control"
        name="historico"
        id=""
        rows="10"
      ></textarea>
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
import { computed, watch, ref, onMounted } from "vue";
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

const unidadeSelecionada = ref("");
const cnesSelecionado = ref("");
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