<template>
    <div class="col-md-3 d-flex flex-column p-4">
        <div class="form-row">
            <label for="frota" class="form-label">Frota: </label>
            <input type="text" class="form-control mb-3" v-model="store.ambulancia.frota" name="frota" id="frota">
        </div>
        <div>
            <label for="placa" class="form-label">Placa: </label>
            <input type="text" class="form-control mb-3" v-model="store.ambulancia.placa" name="placa" id="placa">
        </div>
        <div>
            <label for="empresa" class="form-label">Empresa: </label>
            <select class="form-select mb-3" id="empresa" v-model="store.ambulancia.idEmpresaAmbulancia">
                <option disabled value="">
                    Selecione
                </option>
                <option v-for="( option, index ) in  selects.EmpresaAmbulancia " :value="option.id" :key="index">
                    {{ option.descricao }}
                </option>
            </select>
        </div>
        <div>
            <label for="tipo" class="form-label">Tipo de Ambulância</label>
            <select class="form-select mb-3" v-model="store.ambulancia.idTipoAmbulancia">
                <option disabled value="">
                    Selecione
                </option>
                <option v-for="( option, index ) in  selects.TipoAmbulancia " :value="option.id" :key="index">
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

const baseStore = useBaseStore();
const store = useCadastroAmbulanciaStore();
const selects = computed(() => baseStore.selects);
const ambulancia = computed(() => store.ambulancia);

const emit = defineEmits(['emitAba'])

const enviar = () => {
    // v.value.$touch();
    // if (v.value.$invalid) {
    //     console.log('inválido');
    //     scrollToLabel();
    // } else {
    let dados = {
        ...store.ambulancia,
    };

    store.salvar(dados);
    emit('emitAba', 1);
    // }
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