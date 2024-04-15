<template>
    <div class="col-md-5 d-flex flex-column p-4">
        <div>
            <h4 class="mb-3"><strong>Dados do profissional</strong></h4>
        </div>
        <div class="form-row">
            <label for="nome" class="form-label">Nome</label>
            <input type="text" class="form-control mb-3" v-model="store.profissional.nome" name="nome" id="nome">
        </div>
        <div>
            <label for="cpf" class="form-label">CPF</label>
            <input type="text" class="form-control mb-3" v-model="store.profissional.cpfProfissional" name="cpf"
                id="cpf">
        </div>
        <div>
            <label for="telefone" class="form-label">Telefone</label>
            <input type="text" class="form-control mb-3" v-model="store.profissional.telefone" name="telefone"
                id="telefone">
        </div>
        <div>
            <label for="tipo" class="form-label">Cargo</label>
            <select name="tipo" class="form-select mb-3" id="tipo" v-model="tipoProfissional">
                <option value="1">Médico(a)</option>
                <option value="2">Enfermeiro(a)</option>
                <option value="3">Técnico(a) de Enfermagem</option>
                <option value="4">Motorista</option>
            </select>
        </div>
        <div>
            <label for="conselho" class="form-label">
                <span v-if="tipoProfissional == 1">CRM</span>
                <span v-else-if="tipoProfissional == 4">CNH</span>
                <span v-else>COREN</span>
            </label>
            <input type="text" class="form-control mb-3" v-model="store.profissional.conselho" name="conselho"
                id="conselho">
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
import { ref, computed } from 'vue';

import { useCadastroProfissionalStore } from "@/stores/cadastroProfissional";

const store = useCadastroProfissionalStore();

const profissional = computed(() => store.profissional);

const emit = defineEmits(['emitAba'])

const tipoProfissional = ref('1');

const enviar = () => {
    // v.value.$touch();
    // if (v.value.$invalid) {
    //     console.log('inválido');
    //     scrollToLabel();
    // } else {
    let dados = {
        ...store.profissional,
    };
    dados.cpfProfissional = dados.cpfProfissional.replaceAll('.', '').replaceAll('-', '')
    dados.idOpcaoCargo = tipoProfissional.value

    // console.log(dados);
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