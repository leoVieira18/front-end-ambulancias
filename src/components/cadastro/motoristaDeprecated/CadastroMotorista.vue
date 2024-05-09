<template>
    <div class="col-md-5 d-flex flex-column p-4">
        <div>
            <h4 class="mb-3"><strong>Dados do profissional</strong></h4>
        </div>
        <div class="form-row">
            <label for="frota" class="form-label">Nome</label>
            <input type="text" class="form-control mb-3" name="frota" id="frota">
        </div>
        <div>
            <label for="placa" class="form-label">CPF</label>
            <input type="text" class="form-control mb-3" name="placa" id="placa">
        </div>
        <div>
            <label for="empresa" class="form-label">Telefone</label>
            <input type="text" class="form-control mb-3" name="empresa" id="empresa">
        </div>
        <div>
            <label for="tipo" class="form-label">Cargo</label>
            <select name="tipo" class="form-select mb-3" id="tipo" v-model="tipoProfissional">
                <option value="1">Médico(a)</option>
                <option value="2">Enfermeiro(a)</option>
                <option value="3">Técnico(a) de Enfermagem</option>
            </select>
        </div>
        <div>
            <label for="conselho" class="form-label">
                <span v-if="tipoProfissional == 1">CRM</span>
                <span v-else>COREN</span>
            </label>
            <input type="text" class="form-control mb-3" name="conselho" id="conselho">
        </div>
        <div>
            <button class="btn btn-primary float-end" @click="enviar()">
                Cadastrar Motorista
                <i class="bi bi-send"></i>
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const tipoProfissional = ref('1');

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