<template>
  <div>
    <div class="row">
      <!-- <div class="col-sm-4 mb-3">
                <label class="form-label">Número da Notificação</label>
                <input class="form-control" :class="v.numero_notificacao.$error ? 'is-invalid' : ''" v-maska
                    data-maska="#########################" v-model="store.dados_gerais.numero_notificacao">
            </div> -->
      <!-- <div class="col-sm-4 mb-3">
                <label class="form-label">Tipo de Notificação</label>
                <select class="form-select" :class="v.tipo_notificacao.$error ? 'is-invalid' : ''"
                    v-model="store.dados_gerais.tipo_notificacao">
                    <option value="" disabled>Selecione</option>
                    <option value="0">Não Trauma</option>
                    <option value="1">Trauma</option>
                </select>
            </div> -->
    </div>

    <div class="row">
      <!-- <div class="col-sm-8 mb-3">
                <label class="form-label">Etiologia</label>
                <select class="form-select" :class="v.etiologia_id.$error ? 'is-invalid' : ''"
                    v-model="store.dados_gerais.etiologia_id">
                    <option value="" disabled>Selecione</option>
                    <option v-for="(item, index) in selects.etiologia" :key="index" :value="item.id">{{ item.valor }}
                    </option>
                </select>
            </div>
            <div class="col-sm-4 mb-3">
                <label class="form-label">Data do Procedimento</label>
                <div class="input-group">
                    <input type="date" class="form-control" :class="v.data_procedimento.$error ? 'is-invalid' : ''"
                        v-model="store.dados_gerais.data_procedimento">

                    <button class="btn btn-secondary input-group-text" @click="setHoje('data_procedimento')">Hoje</button>
                </div>
            </div> -->
    </div>

    <div class="row" v-if="store.dados_gerais.etiologia_id == 9">
      <!-- <div class="col-sm-8 mb-3">
                <label class="form-label">Especifique a etiologia</label>
                <input class="form-control text-uppercase" :class="v.etiologia_outros.$error ? 'is-invalid' : ''"
                    v-model="store.dados_gerais.etiologia_outros">
            </div> -->
    </div>

    <hr />

    <div class="row">
      <!-- <div class="col-sm-2 mb-3">
                <label class="form-label">UF</label>
                <input type="text" class="form-control" :value="store.dados_gerais.uf" disabled>
            </div>

            <div class="col-sm-6 mb-3">
                <label class="form-label">Município</label>
                <input type="text" class="form-control" :value="store.dados_gerais.municipio" disabled>
            </div>

            <div class="col-sm-4 mb-3">
                <label class="form-label">Código IBGE</label>
                <input class="form-control text-uppercase" v-model="store.dados_gerais.codigo_ibge" disabled>
            </div> -->
    </div>

    <div class="row align-items-end">
      <div class="col-sm-6 mb-3">
        <label class="form-label">Unidade de Saúde</label>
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
      <div class="col-sm-2 mb-3">
        <label class="form-label">CNES</label>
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
      <div class="col-sm-4 mb-3">
        <label class="form-label"
          >Data do início dos sintomas / data do acidente</label
        >
        <div class="input-group">
          <input
            type="date"
            class="form-control"
            :class="v.data_ocorrencia.$error ? 'is-invalid' : ''"
            v-model="store.dados_gerais.data_ocorrencia"
          />

          <button
            class="btn btn-secondary input-group-text"
            @click="setHoje('data_ocorrencia')"
          >
            Hoje
          </button>
        </div>
      </div>
    </div>

    <hr />

    <div class="clearfix">
      <button class="btn btn-primary float-end" @click="prosseguir()">
        Prosseguir
        <i class="bi bi-chevron-right"></i>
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