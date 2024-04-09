<template>
    <div class="col-md-3 d-flex flex-column p-4">

        <div>
            <h4 class="mb-3"><strong>Dados do profissional</strong></h4>
        </div>
        <div class="form-row">
            <label for="frota" class="form-label">Frota: </label>
            <input type="text" class="form-control mb-3" name="frota" id="frota">
        </div>
        <div>
            <label for="placa" class="form-label">Placa: </label>
            <input type="text" class="form-control mb-3" name="placa" id="placa">
        </div>
        <div>
            <label for="empresa" class="form-label">Empresa: </label>
            <select class="form-select mb-3" id="empresa" v-model="idEmpresaAmbulancia">
                <option selected disabled value="">
                    Selecione
                </option>
                <option value="1">Tuise</option>
                <option value="2">Vida</option>
                <option value="3">Third</option>
            </select>
        </div>
        <div>
            <label for="tipo" class="form-label">Tipo de Ambulância</label>
            <select class="form-select mb-3" v-model="idTipoAmbulanciaSolicitacao">
                <option disabled value="">
                    Selecione
                </option>
                <option v-for="( option, index ) in  selects.TipoAmbulancia " :value="option.id" :key="index">
                    {{ option.tipo }}
                </option>
            </select>
        </div>
        <div>
            <label for="status" class="form-label">Status ambulância</label>
            <select class="form-select mb-3" id="status" v-model="statusAmbulancia">
                <option selected disabled value="">
                    Selecione
                </option>
                <option value="1">Disponível</option>
                <option value="0">Inoperante</option>
            </select>
        </div>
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

const baseStore = useBaseStore();
const selects = computed(() => baseStore.selects);

const idTipoAmbulanciaSolicitacao = ref("");
const idEmpresaAmbulancia = ref("");
const statusAmbulancia = ref("");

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