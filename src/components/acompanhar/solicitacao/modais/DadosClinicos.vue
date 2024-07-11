<template>
    <div>
        <Titulo nome="Liberação ambulância da central para a solicitante" />
    </div>

    <div class="row">
        <div class="col-sm-12 text-center mb-3">
            <h5>
                <strong>Unidade Solicitante: </strong>
                <!-- {{ props.item.unidade_solicitante.NOME_FANTA }} -->
            </h5>
        </div>
    </div>
    <div class="box-sol text-center">
        <div class="row mb-4">
            <div class="col">
                <strong>Data Solicitação: </strong>
                <!-- {{ formattedDate(props.item.dhSolicitacao) }} -->

            </div>

            <div class="col"><span><strong>Telefone de Contato da
                        Unidade: </strong>
                    <!-- {{ formattedTel(props.item.unidade_solicitante.TELEFONE) }} -->
                </span>

            </div>
        </div>
        <div class="row">
            <div class="col"><span><strong>Profissional Solicitante: </strong>
                    <!-- {{ props.item.nomeProfissional }} -->
                </span>
            </div>

            <div class="col">
                <span><strong>Telefone de Contato: </strong>
                    <!-- {{ props.item.telefoneProfissional }} -->
                </span>

            </div>
        </div>
    </div>
    <div>
        <Titulo nome="Informações do Paciente" />
    </div>
    <div class="row">
        <div class="col-sm-12 text-center mb-3">
            <h5 style="color: #004a80">
                <strong>Dados do Paciente</strong>
            </h5>
        </div>
    </div>
    <div class="box-sol">
        <div class="row mb-3">
            <div class="col-6"><span><strong>Nome do Paciente: </strong>
                    <!-- {{ props.item.paciente.nome }} -->
                </span>
            </div>
            <div class="col-1"><span><strong>Idade: </strong>
                    <!-- {{ props.item.paciente.idade }} -->
                </span></div>
            <div class="col-2"><span><strong>CPF: </strong>
                    <!-- {{ props.item.paciente.cpfPaciente }} -->
                </span></div>
            <div class="col-3">
                <span><strong>Sexo: </strong></span>
                Masculino Text <!-- <span v-if="props.item.paciente.sexo == '1'">Masculino</span>
                    <span v-else-if="props.item.paciente.sexo == '2'">Feminino</span>
                    <span v-else>Outros</span> -->
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-sm-12 text-center mb-3">
            <h5 style="color: #004a80">
                <strong>Dados Clínicos</strong>
            </h5>
        </div>
    </div>
    <div>
        <table class="table table-bordered text-center">
            <thead>
                <tr class="table-secondary">
                    <th>PA</th>
                    <th>FC</th>
                    <th>FR</th>
                    <th>TEMP</th>
                    <th>GLASGOW</th>
                    <th>PESO</th>
                    <th>VENTILAÇÃO</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <!-- <td>{{ props.item.pa }} mmHg</td>
                    <td>{{ props.item.fc }} bpm</td>
                    <td>{{ props.item.fr }} irpm</td>
                    <td>{{ props.item.temp }} ºC</td>
                    <td>{{ props.item.glasgowValor }}</td>
                    <td>{{ props.item.peso }} kg</td>
                    <td>{{ props.item.ventilacao }}</td> -->
                    <td> mmHg</td>
                    <td> bpm</td>
                    <td> irpm</td>
                    <td> ºC</td>
                    <td></td>
                    <td> kg</td>
                    <td></td>
                </tr>
            </tbody>
        </table>
    </div>
    <div>Classificação de Risco:  
        <!-- {{ props.item.classificacaoRisco }} -->
    </div>
    <div>CID Diagnóstico: 
        <!-- {{ props.item.cid10 }} -->
    </div>
    <div>
        Teste de antígeno para COVID: 
        <!-- <span v-if="props.item.testeAntigeno == 1">Sem Informação</span>
        <span v-else-if="props.item.testeAntigeno == 2">Positivo</span>
        <span v-else>Negativo</span> -->
    </div>
    <div class="row mt-4">
        <div class="col-sm-12 text-start">
            <h5 style="color: #004a80">
                <strong>Histórico</strong>
            </h5>
        </div>
    </div>
    <hr />
    <!-- {{ props.item.historico }} -->
    <div class="row mt-4">
        <div class="col-sm-12 text-start">
            <h5 style="color: #004a80">
                <strong>Hipótese Diagnóstica</strong>
            </h5>
        </div>
    </div>
    <hr />
    <!-- {{ props.item.hipoteseDiagnostica }} -->
    <div class="row mt-4">
        <div class="col-sm-12 text-start">
            <h5 style="color: #004a80">
                <strong>Observações</strong>
            </h5>
        </div>
    </div>
    <hr />
    <!-- {{ props.item.observacao }} -->
</template>

<script setup>

</script>

<style></style>