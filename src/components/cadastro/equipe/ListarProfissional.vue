<template>
    <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
        <table class="table table-vaga-zero">
            <thead>
                <tr>
                    <th scope="col" class="text-center">ID</th>
                    <th scope="col" class="text-center">Nome</th>
                    <th scope="col" class="text-center">CPF</th>
                    <th scope="col" class="text-center">RH</th>
                    <th scope="col" class="text-center">Telefone Celular</th>
                    <th scope="col" class="text-center">Data de Nascimento</th>
                    <th scope="col" class="text-center">Número da CNH</th>
                    <th scope="col" class="text-center">Ações</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td class="text-center">1236</td>
                    <td class="text-center">ACHILLES GOMES DE ALMEIDA </td>
                    <td class="text-center">533.640.907-34</td>
                    <td class="text-center">2031194</td>
                    <td class="text-center">(21) 99588-7420</td>
                    <td class="text-center">23/12/1958</td>
                    <td class="text-center">00015720322</td>
                    <td class="text-center"><i class="bi bi-book"></i>  <i class="bi bi-book"></i></td>
                </tr>
            </tbody>
        </table>

    </div>
</template>

<script setup>
import { onMounted } from 'vue';


onMounted;

</script>

<style>
.table-vaga-zero {
    border-collapse: separate;
    border-spacing: 4px;
}

.table-vaga-zero th,
td {
    padding: 0.75rem;
    vertical-align: middle;
    border-top: 0 !important;
    border-collapse: separate;
    border-spacing: 4px;
    /* cursor: pointer; */
}

.bg-transparent {
    background-color: transparent !important;
}

.table-vaga-zero thead th {
    border: 0 !important;
    background-color: #013a80;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    color: #fff;
    font-weight: 500;
    padding: 6px !important;
    /* cursor: default; */
}

.table-vaga-zero tbody td {
    border: 0 !important;
    --bs-table-bg: #f2f1f3;
    color: #000;
    font-weight: 400;
    padding: 6px !important;
}
</style>