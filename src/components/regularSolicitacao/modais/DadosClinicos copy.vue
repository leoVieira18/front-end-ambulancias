<template>
    <div>
        <Titulo nome="Dados Clinicos do Paciente" />

    </div>
    <div class="row">
        <div class="col-sm-1 p-0">
            <div><img src="@/assets/img/SistemaAmbulancias-Icones_icone06.svg" alt="">
                <div class="linha-azul-1"></div>
            </div>
            <div><img src="@/assets/img/SistemaAmbulancias-Icones_icone06.svg" alt="">
                <div v-if="iconeSelect == 2" class="linha-azul-2"></div>
            </div>
        </div>
        <div class="col-sm-11">
            <table class="table-dados-clinicos table table-vaga-zero">
                <template v-for="(item, index) in dados" :key="index" style="background-color: #d9d9d9;">
                    <tr>
                        <td class="text-start label" colspan="2">Nº da Solicitação</td>
                        <td class="text-center" colspan="2">{{ item.id }}</td>
                        <td class="text-start label" colspan="4">
                            Data/hora solicitação
                        </td>
                        <td class="text-center" colspan="2">
                            {{ item.dataHora }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">Nome</td>
                        <td class="text-center" colspan="2">{{ item.nomePaciente }}</td>
                        <td class="text-start label" colspan="4">
                            Classificação de Risco
                        </td>
                        <td class="text-center" colspan="2">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">CNS</td>
                        <td class="text-center" colspan="2">{{ item.cnsPaciente }}</td>
                        <td class="text-start label" colspan="4">
                            Tipo de urgência
                        </td>
                        <td class="text-center" colspan="2">
                            {{ item.tipoUrgencia }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">CPF / DNV</td>
                        <td class="text-center" colspan="2">{{ item.cpfPaciente }}</td>
                        <td class="text-start label" colspan="4">
                            CID-10
                        </td>
                        <td class="text-center" colspan="2">
                            {{ item.cid }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="1">Idade</td>
                        <td class="text-center" colspan="1">{{ item.idadePaciente }}</td>
                        <td class="text-start label" colspan="1">Sexo</td>
                        <td class="text-center" colspan="1">{{ item.sexoPaciente }}</td>
                        <td class="text-start label" colspan="1">
                            PA
                        </td>
                        <td class="text-center" colspan="1">
                            120/80 mmHg
                        </td>
                        <td class="text-start label" colspan="1">
                            FC
                        </td>
                        <td class="text-center" colspan="1">
                            111 bpm
                        </td>
                        <td class="text-start label" colspan="1">
                            FR
                        </td>
                        <td class="text-center" colspan="1">
                            35 irpm
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="1">Nome do Médico</td>
                        <td class="text-center" colspan="1">{{ item.nomePaciente }}</td>
                        <td class="text-start label" colspan="1">Telefone do Médico</td>
                        <td class="text-center" colspan="1">(21) 98562-2030</td>
                        <td class="text-start label" colspan="1">
                            Temperatura
                        </td>
                        <td class="text-center" colspan="1">
                            120/80 mmHg
                        </td>
                        <td class="text-start label" colspan="1">
                            FC
                        </td>
                        <td class="text-center" colspan="1">
                            111 bpm
                        </td>
                        <td class="text-start label" colspan="1">
                            FR
                        </td>
                        <td class="text-center" colspan="1">
                            35 irpm
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">Telefone Unidade Solicitante</td>
                        <td class="text-center" colspan="2">21 4545-4545</td>
                        <td class="text-start label" colspan="4">
                            Definição da Regulação pelo Médico Regulador
                        </td>
                        <td class="text-center" colspan="2">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">
                            Hipótese diagnóstica
                        </td>
                        <td class="text-center" colspan="10">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">
                            Histórico
                        </td>
                        <td class="text-center" colspan="10">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                    <tr>
                        <td class="text-start label" colspan="2">
                            Observações
                        </td>
                        <td class="text-center" colspan="10">
                            {{ item.classificacao }}
                        </td>
                    </tr>
                </template>
            </table>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

import Titulo from '../../layout/Titulo.vue';

const iconeSelect = ref("1")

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
.table-dados-clinicos td {
    background-color: #d9d9d9;
    cursor: default !important;
}

.bg-transparent {
    background-color: transparent !important;
}

.label {
    color: #000;
    font-weight: 600;
}

.linha-azul-1 {
    position: absolute;
    top: 125px;
    left: 53px;
    width: 39px;
    height: 20px;
    background-color: #004980;
}

.linha-azul-2 {
    position: absolute;
    top: 205px;
    left: 53px;
    width: 39px;
    height: 20px;
    background-color: #004980;
}
</style>