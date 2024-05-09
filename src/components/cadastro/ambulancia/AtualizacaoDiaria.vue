<template>
    <div class="row my-4 p-2">

        <div :class="{ 'table-responsive': true, 'table-hover': true }">
            <table class="table table-vaga-zero">
                <thead>
                    <tr>
                        <th scope="col" class="text-center">Empresa</th>
                        <th scope="col" class="text-center">Tipo de Ambulância</th>
                        <th scope="col" class="text-center">Frota</th>
                        <th scope="col" class="text-center">Telefone Frota</th>
                        <th scope="col" class="text-center">Ambulância disponível</th>
                        <th scope="col" class="text-center">Base</th>
                        <th scope="col" class="text-center">Turno</th>
                        <th scope="col" class="text-center">Vincular Motorista</th>
                        <th scope="col" class="text-center">Equipe</th>
                        <th scope="col" class="text-center">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td class="text-center">TUISE</td>
                        <td class="text-center" style="width: 8%;">Básica <i class="bi bi-pencil-square"
                                style="margin-left: 10px;"></i></td>
                        <i class="fa fa-clock"></i>
                        <td class="text-center"></td>
                        <td class="text-center"></td>
                        <td class="text-center" style="width: 10%;">
                            <div class="form-check form-switch">
                                <label class="form-check-label" for="flexSwitchCheckChecked"></label>
                                <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked" checked>
                                <label class="form-check-label" for="flexSwitchCheckChecked">Sim</label>
                            </div>
                        </td>
                        <td class="text-center"></td>
                        <td class="text-center" style="width: 5%;">
                            <select class="form-select" name="turno" id="turno">
                                <option value="1">12h</option>
                                <option value="2">24h</option>
                            </select>
                        </td>
                        <td class="text-center"></td>
                        <td class="text-center"></td>
                        <td class="text-center"><i class="bi bi-pencil-square"></i></td>
                    </tr>
                    <tr>
                        <td class="text-center">VIDA</td>
                        <td class="text-center" style="width: 8%;">Básica <i class="bi bi-pencil-square"
                                style="margin-left: 10px;"></i></td>
                        <i class="fa fa-clock"></i>
                        <td class="text-center"></td>
                        <td class="text-center"></td>
                        <td class="text-center" style="width: 10%;">
                            <div class="form-check form-switch">
                                <label class="form-check-label" for="flexSwitchCheckChecked"></label>
                                <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked" checked>
                                <label class="form-check-label" for="flexSwitchCheckChecked">Não</label>
                            </div>
                        </td>
                        <td class="text-center"></td>
                        <td class="text-center" style="width: 5%;">
                            <select class="form-select" name="turno" id="turno">
                                <option value="0"></option>
                                <option value="1">12h</option>
                                <option value="2">24h</option>
                            </select>
                        </td>
                        <td class="text-center"></td>
                        <td class="text-center"></td>
                        <td class="text-center"><i class="bi bi-pencil-square"></i></td>
                    </tr>
                    <tr>
                        <td class="text-center">LEFE</td>
                        <td class="text-center" style="width: 8%;">Básica <i class="bi bi-pencil-square"
                                style="margin-left: 10px;"></i></td>
                        <i class="fa fa-clock"></i>
                        <td class="text-center"></td>
                        <td class="text-center"></td>
                        <td class="text-center" style="width: 10%;">
                            <div class="form-check form-switch">
                                <label class="form-check-label" for="flexSwitchCheckChecked"></label>
                                <input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked" checked>
                                <label class="form-check-label" for="flexSwitchCheckChecked">Não</label>
                            </div>
                        </td>
                        <td class="text-center"></td>
                        <td class="text-center" style="width: 5%;">
                            <select class="form-select" name="turno" id="turno">
                                <option value="0"></option>
                                <option value="1">12h</option>
                                <option value="2">24h</option>
                            </select>
                        </td>
                        <td class="text-center"></td>
                        <td class="text-center"></td>
                        <td class="text-center"><i class="bi bi-pencil-square"></i></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>

</script>

<style>
.bi {
    cursor: pointer;
}

.bi-pencil-square {
    font-size: 23px;
}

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

.table-vaga-zero thead th {
    border: 0 !important;
    background-color: #013a80;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    color: #fff;
    font-weight: 500;
    padding: 6px !important;
}

.table-vaga-zero tbody td {
    border: 0 !important;
    --bs-table-bg: #f2f1f3;
    color: #000;
    font-weight: 400;
    padding: 6px !important;
}
</style>