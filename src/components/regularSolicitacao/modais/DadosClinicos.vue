<template>
    <div class="row">
        <div class="col-sm-1">
            <div><img src="SistemaAmbulancias-Icones_icone06.svg" alt=""></div>
        </div>
        <div class="col-sm-11">
            <table class="table table-vaga-zero">
                <template v-for="(item, index) in dados" :key="index" style="background-color: #d9d9d9;">
                    <tr>
                        <td class="text-start">Nº da Solicitação</td>
                        <td class="text-center">{{ item.id }}</td>
                        <td class="text-start">
                            Data/hora solicitação
                        </td>
                        <td class="text-center">
                            {{ item.dataHora }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">CNS</td>
                        <td class="text-center">{{ item.cnsPaciente }}</td>
                        <td class="text-start">
                            Tipo de urgência
                        </td>
                        <td class="text-center">
                            {{ item.tipoUrgencia }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">CPF / DNV</td>
                        <td class="text-center">{{ item.cpfPaciente }}</td>
                        <td class="text-start">
                            CID-10
                        </td>
                        <td class="text-center">
                            {{ item.cid }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">Idade</td>
                        <td class="text-center">{{ item.idadePaciente }}</td>
                        <td class="text-start">
                            PA
                        </td>
                        <td class="text-center">
                            120/80 mmHg
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">Sexo</td>
                        <td class="text-center">{{ item.sexoPaciente }}</td>
                        <td class="text-start">
                            Temperatura
                        </td>
                        <td class="text-center">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">Nome do Médico</td>
                        <td class="text-center">{{ item.nomePaciente }}</td>
                        <td class="text-start">
                            Definição da Regulação pelo Médico Regulador
                        </td>
                        <td class="text-center">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">Telefone do Médico</td>
                        <td class="text-center">{{ item.nomePaciente }}</td>
                        <td class="text-start">
                            Hipótese diagnóstica
                        </td>
                        <td class="text-center">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start">Telefone Unidade Solicitante</td>
                        <td class="text-center">{{ item.nomePaciente }}</td>
                        <td class="text-start">
                            Histórico
                        </td>
                        <td class="text-center">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="bg-transparent"></td>
                        <td class="bg-transparent"></td>
                        <td class="text-start">
                            Observações
                        </td>
                        <td class="text-center">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                </template>
            </table>
        </div>
    </div>
</template>

<script setup>

const dados = [
    {
        id: "15588",
        cnsPaciente: "701522458512546",
        dataHora: "26/10/2023 10:27:43",
        nomePaciente: "José da Silva",
        cpfPaciente: "158.568.457-51",
        idadePaciente: "51",
        sexoPaciente: "Masculino",
        nomeMedico: "JOAQUIM PEREIRA",
        telefoneMedico: "(21) 96425-8888",
        cid: "Z72",
        classificacao: "Urgência",
        tipoAmbulancia: "UTI Móvel",
        tipoUrgencia: "Clínica",
        unidadeSolicitante: "SMS CF PADRE JOSE DE AZEVEDO TIUBA AP 40",
        unidadeDestino: " SMS HOSPITAL MUNICIPAL SOUZA AGUIAR AP 10",
        liberarCancelar: "1",
        status: "2",
        mensagem: "2",
        horaLiberacao: "26/10/2023 10:35:13",
        tempoDecorrido: "00:02:15",
        informacoes: "1 2 3 4 5",
    },
];

</script>

<style>
.bg-transparent {
    background-color: transparent !important;
}
</style>