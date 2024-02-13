<template>
    <div>
        <Titulo v-if="iconeSelect == 1" nome="Dados da Solicitação" />
        <Titulo v-if="iconeSelect == 2" nome="Dados da Ambulância" />

    </div>
    <div class="row">
        <div class="col-sm-1 p-0">
            <div style="cursor: pointer;"><img src="/img/SistemaAmbulancias-Icones_icone06.svg" alt=""
                    @click="iconeSelect = 1">
                <div v-if="iconeSelect == 1" class="linha-azul-1"></div>
            </div>
            <div style="cursor: pointer;"><img src="/img/SistemaAmbulancias-Icones_icone08.svg" alt=""
                    @click="iconeSelect = 2">
                <div v-if="iconeSelect == 2" class="linha-azul-2"></div>
            </div>
        </div>
        <template v-if="iconeSelect == 1">

            <div class="col-sm-11">
                <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
                    <template v-for="(item, index) in dados" :key="index" style="background-color: #d9d9d9;">
                        <tr>
                            <td class="text-start label">Nº da Solicitação</td>
                            <td>{{ item.id }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Data/hora solicitação
                            </td>
                            <td>
                                {{ item.dataHora }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Nome</td>
                            <td>{{ item.nomePaciente }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Classificação de Risco
                            </td>
                            <td>
                                {{ item.classificacao }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">CNS</td>
                            <td>{{ item.cnsPaciente }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Tipo de urgência
                            </td>
                            <td>
                                {{ item.tipoUrgencia }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">CPF / DNV</td>
                            <td>{{ item.cpfPaciente }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                CID-10
                            </td>
                            <td>
                                {{ item.cid }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Idade</td>
                            <td>{{ item.idadePaciente }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">Sexo</td>
                            <td>{{ item.sexoPaciente }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">Nome do Médico</td>
                            <td>{{ item.nomePaciente }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">Telefone do Médico</td>
                            <td>(21) 98562-2030</td>
                        </tr>
                    </template>
                </table>

            </div>
            <div>
                <Titulo nome="Dados Clinicos do Paciente" />

            </div>
            <div class="row">
                <div class="col-sm-1 p-0">
                </div>
                <div class="col-sm-11">

                    <table class="table-dados-clinicos table table-vaga-zero text-start">
                        <template v-for="(item, index) in dados" :key="index" style="background-color: #d9d9d9;">
                            <tr>
                                <td class="text-start label-clinico" colspan="1">
                                    PA
                                </td>
                                <td colspan="1">
                                    120/80 mmHg
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    FC
                                </td>
                                <td colspan="1">
                                    111 bpm
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    FR
                                </td>
                                <td colspan="1">
                                    35 irpm
                                </td>
                            </tr>

                            <tr>
                                <td class="text-start label-clinico" colspan="1">
                                    Temperatura
                                </td>
                                <td>
                                    120/80 mmHg
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    Glasgow
                                </td>
                                <td colspan="1">
                                    15
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    Peso
                                </td>
                                <td>
                                    87 Kg
                                </td>

                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">Telefone Unidade Solicitante</td>
                                <td colspan="4">21 4545-4545</td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Definição da Regulação pelo Médico Regulador
                                </td>
                                <td colspan="4">
                                    {{ item.classificacao }}
                                </td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Hipótese diagnóstica
                                </td>
                                <td colspan="4">
                                    {{ item.classificacao }}
                                </td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Histórico
                                </td>
                                <td colspan="4">
                                    {{ item.classificacao }}
                                </td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Observações
                                </td>
                                <td colspan="4">
                                    {{ item.classificacao }}
                                </td>
                            </tr>
                        </template>
                    </table>
                </div>
            </div>
        </template>

        <template v-if="iconeSelect == 2">

            <div class="col-sm-11">
                <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
                    <template v-for="(item, index) in dadosAmbulancia" :key="index" style="background-color: #d9d9d9;">
                        <tr>
                            <td class="text-start label">Frota</td>
                            <td>{{ item.frota }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Placa
                            </td>
                            <td>
                                {{ item.placa }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Tipo de Ambulância</td>
                            <td>{{ item.tipoAmbulancia }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Hora da Liberação
                            </td>
                            <td>
                                {{ item.horaLiberacao }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Classificação de Risco</td>
                            <td>{{ item.classificação }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Motorista
                            </td>
                            <td>
                                {{ item.motorista }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Telefone Motorista</td>
                            <td>{{ item.telefoneMotorista }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Médico
                            </td>
                            <td>
                                {{ item.medico }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Enfermeiro</td>
                            <td>{{ item.enfermeiro }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">Técnico de Enfermagem</td>
                            <td>{{ item.tecnicoEnfermagem }}</td>
                        </tr>
                    </template>
                </table>

            </div>


        </template>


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

const dadosAmbulancia = [
    {
        frota: "T-301",
        placa: "LRO-8967",
        tipoAmbulancia: "BÁSICA",
        horaLiberacao: "16:29:35",
        classificação: "Urgência",
        motorista: "Daniel Gullo",
        telefoneMotorista: "(21) 2234-5678",
        medico: "CHARLES DE GAULLE",
        enfermeiro: "ALBERTO SANTOS DUMONT",
        tecnicoEnfermagem: "CHESLEY SULLENBERG"
    }
];

</script>

<style>
.table-dados-clinicos td {
    background-color: #d9d9d9;
    padding: auto;
    cursor: default !important;
}

.bg-transparent {
    background-color: transparent !important;
}

.label {
    color: #000;
    font-weight: 600;
    width: 170px;
}

.label-clinico {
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
    top: 202px;
    left: 58px;
    width: 35px;
    height: 20px;
    background-color: #004980;
}
</style>