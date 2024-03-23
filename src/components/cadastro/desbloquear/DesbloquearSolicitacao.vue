<template>
    <div class="conteudo-maior">
        <div class="my-4 p-2" :class="{ 'table-responsive': true, 'table-hover': true }">
            <table class="table table-vaga-zero">
                <thead>
                    <tr>
                        <th scope="col" class="text-center">Solicitação</th>
                        <th scope="col" class="text-center">Paciente</th>
                        <th scope="col" class="text-center">Operador</th>
                        <th scope="col" class="text-center">Status</th>
                        <th scope="col" class="text-center">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td class="text-center">598419</td>
                        <td class="text-center">ANDRESSA CRISTINA OLIVEIRA DE LIMA</td>
                        <td class="text-center">MAURICIO RAMOS PEREIRA</td>
                        <td class="text-center">AMBULÂNCIA LIBERADA PELO DESTINO</td>
                        <td class="text-center"><button type="button" class="btn btn-danger">Desbloquear</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>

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