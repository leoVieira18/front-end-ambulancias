<template>
    <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
        <table class="table table-vaga-zero">
            <thead>
                <tr>
                    <th scope="col" class="text-center">Empresa</th>
                    <th scope="col" class="text-center">
                        Base
                    </th>
                    <th scope="col" class="text-center">Turno</th>
                    <th scope="col" class="text-center">Motorista</th>
                    <th style="width: 15%" scope="col" class="text-center">
                        Equipe
                    </th>
                    <th style="width: 15%" scope="col" class="text-center">
                        Frota
                    </th>
                    <th scope="col" class="text-center">Telefone Forta</th>
                    <th scope="col" class="text-center">Tipo de Ambulância</th>
                    <th scope="col" class="text-center">Status da Ambulância</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td class="text-center">TUISE</td>
                    <td class="text-center">ALVARO RAMOS</td>
                    <td class="text-center">MANHÃ</td>
                    <td class="text-center">HENRIQUE DA SILVA</td>
                    <td class="text-center">???</td>
                    <td class="text-center">T-601</td>
                    <td class="text-center">(21) 99999-8888</td>
                    <td class="text-center">BASICA</td>
                    <td class="text-center">OCUPADA</td>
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