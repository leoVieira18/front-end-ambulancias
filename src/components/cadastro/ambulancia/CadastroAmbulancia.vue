<template>
  <div class="col d-flex flex-column p-4">
    <div class="form-row">
      <label for="frota" class="form-label">Frota: </label>
      <input
        type="text"
        :class="
          vForm.ambulancia.frota.$error
            ? 'form-control is-invalid'
            : 'form-control mb-3'
        "
        v-model="store.ambulancia.frota"
        name="frota"
        id="frota"
      />
    </div>
    <div>
      <label for="placa" class="form-label">Placa: </label>
      <input
        type="text"
        :class="
          vForm.ambulancia.placa.$error
            ? 'form-control is-invalid'
            : 'form-control mb-3'
        "
        v-model="store.ambulancia.placa"
        name="placa"
        id="placa"
        v-maska
        data-maska="@@@-#*##"
        v-uppercase
      />
    </div>
    <span v-if="vForm.ambulancia.placa.$error" class="mb-3 text-danger"
      ><small>Verificar a placa do veículo</small></span
    >
    <div>
      <label for="empresa" class="form-label">Empresa: </label>
      <select
        :class="
          vForm.ambulancia.idEmpresaAmbulancia.$error
            ? 'form-select is-invalid mb-3'
            : 'form-select mb-3'
        "
        id="empresa"
        v-model="store.ambulancia.idEmpresaAmbulancia"
      >
        <option disabled value="">Selecione</option>
        <option
          v-for="(option, index) in selects.EmpresaAmbulancia"
          :value="option.id"
          :key="index"
        >
          {{ option.descricao }}
        </option>
      </select>
    </div>
    <div>
      <label for="tipo" class="form-label">Tipo de Ambulância</label>
      <select
        :class="
          vForm.ambulancia.idTipoAmbulancia.$error
            ? 'form-select is-invalid mb-3'
            : 'form-select mb-3'
        "
        v-model="store.ambulancia.idTipoAmbulancia"
      >
        <option disabled value="">Selecione</option>
        <option
          v-for="(option, index) in selects.TipoAmbulancia"
          :value="option.id"
          :key="index"
        >
          {{ option.tipo }}
        </option>
      </select>
    </div>

    <!-- <div>
            <label for="status" class="form-label">Status ambulância</label>
            <select class="form-select mb-3" id="status" v-model="statusAmbulancia">
                <option selected disabled value="">
                    Selecione
                </option>
                <option value="1">Disponível</option>
                <option value="0">Inoperante</option>
            </select>
        </div> -->
    <div>
      <button class="btn btn-primary float-end" @click="enviar()">
        Cadastrar
        <i class="bi bi-send"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useBaseStore } from "@/stores/base";
import { useCadastroAmbulanciaStore } from "@/stores/CadastroAmbulancia";
import { vMaska } from "maska";

import useVuelidate from "@vuelidate/core";
import { required, minLength, requiredIf } from "@vuelidate/validators";

const baseStore = useBaseStore();
const store = useCadastroAmbulanciaStore();
const selects = computed(() => baseStore.selects);
const ambulancia = computed(() => store.ambulancia);

const emit = defineEmits(["emitAba"]);

const form = computed(() => ({
  ambulancia: ambulancia.value,
}));

const rules = {
  ambulancia: {
    frota: { required, minLength: minLength(3) },
    placa: { required, minLength: minLength(8) },
    idEmpresaAmbulancia: { required },
    idTipoAmbulancia: { required },
  },
};
const vForm = useVuelidate(rules, form);

const enviar = () => {
  vForm.value.$touch();
  if (vForm.value.$invalid) {
    console.log("inválido");
  } else {
    let dados = {
      ...store.ambulancia,
    };

    store.salvar(dados);
    emit("emitAba", 1);
  }
};
</script>

<style>
.notificacao-container {
  width: 99%;
  max-width: 800px;
  margin: 0 auto;
  margin-top: 25px;
  align-items: start;
}

.notificacao-container h4 {
  color: #000;
  font-size: 18px;
  margin-bottom: 6px;
}
</style>