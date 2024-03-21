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
            <input type="text" class="form-control mb-3" name="empresa" id="empresa">
        </div>
        <div>
            <label for="tipo" class="form-label">Tipo de Ambulância</label>
            <select name="tipo" class="form-select mb-3" id="tipo">
                <option value="1">BASICA</option>
                <option value="1">UTI</option>
                <option value="1">UTI NEOPED</option>
            </select>
        </div>
        <div>
            <label for="status">Status ambulância</label>
            <select name="status" class="form-select mb-3" id="status">
                <option value="1">BASICA</option>
                <option value="1">UTI</option>
                <option value="1">UTI NEOPED</option>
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