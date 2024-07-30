<template>
    <div>
        <Titulo v-if="item.iconeSelect == 1" nome="Dados da Solicitação" />
        <Titulo v-if="item.iconeSelect == 2" nome="Dados da Ambulância" />

    </div>
    <div class="row">
        <div class="col-sm-1 p-0">
            <div style="cursor: pointer;"><img src="/img/SistemaAmbulancias-Icones_icone06.svg" alt=""
                    @click="item.iconeSelect = 1">
                <div v-if="item.iconeSelect == 1" class="linha-azul-1"></div>
            </div>
            <div v-if="props.item.regulacao?.disparo" style="cursor: pointer;"><img
                    src="/img/SistemaAmbulancias-Icones_icone08.svg" alt="" @click="item.iconeSelect = 2">
                <div v-if="item.iconeSelect == 2" class="linha-azul-2"></div>
            </div>
            <div v-else><img src="/img/icone_ambulancia_cinza.svg" alt="">
            </div>
        </div>
        <template v-if="item.iconeSelect == 1">

            <div class="col-sm-11">
                <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
                    <template v-for="(item, index) in props" :key="index" style="background-color: #d9d9d9;">
                        <tr>
                            <td class="text-start label">Nº da Solicitação</td>
                            <td>{{ item.id }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Data/hora solicitação
                            </td>
                            <td>
                                {{ item.dhSolicitacao }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Nome</td>
                            <td>{{ item.paciente.nome }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Classificação de Risco
                            </td>
                            <td>
                                {{ item.classificacaoRisco }}
                            </td>
                        </tr>
                        <!-- <tr>
                            <td class="text-start label">CNS</td>
                            <td>
                                {{ item }}
                            </td>
                        </tr> -->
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
                            <td>
                                {{ item.paciente.cpfPaciente }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                CID-10
                            </td>
                            <td>
                                {{ item.cid10 }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Idade</td>
                            <td v-if="item.paciente.iddMeses">
                                {{ item.paciente.iddMeses + " meses" }}
                            </td>
                            <td v-else>
                                {{ item.paciente.idade + " anos" }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Sexo</td>
                            <td v-if="item.paciente.sexo == '1'">
                                Masculino
                            </td>
                            <td v-else>
                                Feminino
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Nome do Médico</td>
                            <td>
                                {{ item.nomeProfissional }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Telefone do Médico</td>
                            <td>{{ item.telefoneProfissional }}</td>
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
                        <template v-for="(item, index) in props" :key="index" style="background-color: #d9d9d9;">
                            <tr>
                                <td class="text-start label-clinico" colspan="1">
                                    PA
                                </td>
                                <td colspan="1">
                                    {{ item.pa }} mmHg
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    FC
                                </td>
                                <td colspan="1">
                                    {{ item.fc }} bpm
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    FR
                                </td>
                                <td colspan="1">
                                    {{ item.fr }} irpm
                                </td>
                            </tr>

                            <tr>
                                <td class="text-start label-clinico" colspan="1">
                                    Temperatura
                                </td>
                                <td>
                                    {{ item.temp }} ºC
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    Glasgow
                                </td>
                                <td colspan="1">
                                    {{ item.glasgowValor }}
                                </td>

                                <td class="text-start label-clinico" colspan="1">
                                    Peso
                                </td>
                                <td>
                                    {{ item.peso }} Kg
                                </td>

                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">Telefone Unidade Solicitante</td>
                                <td colspan="4">{{ item.unidade_solicitante.TELEFONE }}</td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Definição da Regulação pelo Médico Regulador
                                </td>
                                <td colspan="4">
                                    <strong>
                                        --- Verificar aqui Léo
                                    </strong>
                                </td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Hipótese diagnóstica
                                </td>
                                <td colspan="4">
                                    {{ item.hipoteseDiagnostica }}
                                </td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Histórico
                                </td>
                                <td colspan="4">
                                    {{ item.historico }}
                                </td>
                            </tr>
                            <tr>
                                <td class="text-start label" colspan="2">
                                    Observações
                                </td>
                                <td v-if="item.observações" colspan="4">
                                    {{ item.observações }}
                                </td>
                                <td v-else colspan="4">
                                    Sem observações
                                </td>
                            </tr>
                        </template>
                    </table>
                </div>
            </div>
        </template>

        <template v-if="item.iconeSelect == 2">

            <!-- {{ item }} -->


            <div class="col-sm-11">
                <table class="table-dados-clinicos table table-vaga-zero text-start mt-2">
                    <!-- <template v-for="(item, index) in props.item.regulacao.disparo" :key="index" -->
                    <template v-for="(item, index) in props" :key="index" style="background-color: #d9d9d9;">
                        <pre>
                            <!-- {{ item.regulacao.disparo.equipe.ambulancia.equipe.profissional }} -->
                              <!-- {{ item }} -->
                        </pre>
                        <tr>
                            <td class="text-start label">Frota</td>
                            <td>{{ item.regulacao.disparo.equipe.ambulancia.frota }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Placa
                            </td>
                            <td>
                                {{ item.regulacao.disparo.equipe.ambulancia.placa }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Tipo de Ambulância</td>
                            <td>{{ item.regulacao.disparo.equipe.ambulancia.tipo }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Hora da Liberação
                            </td>
                            <td>
                                {{ item.regulacao.disparo.tempos_disparo[0].dataHora }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Classificação de Risco</td>
                            <td>{{ item.classificacaoRisco }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">
                                Motorista
                            </td>
                            <td>
                                {{ getDetailsByOpcaoCargo(item, 1)[0].nome }}
                            </td>
                        </tr>
                        <tr>
                            <td class="text-start label">Telefone Motorista</td>
                            <td>{{ getDetailsByOpcaoCargo(item, 1)[0].telefone }}</td>
                        </tr>
                        <tr v-if="getDetailsByOpcaoCargo(item, 2)[0]">
                            <td class="text-start label">
                                Médico
                            </td>
                            <td>
                                {{ getDetailsByOpcaoCargo(item, 2)[0].nome }}
                            </td>
                        </tr>
                        <tr v-if="getDetailsByOpcaoCargo(item, 3)[0]">
                            <td class="text-start label">Enfermeiro</td>
                            <td> {{ getDetailsByOpcaoCargo(item, 3)[0].nome }}</td>
                        </tr>
                        <tr v-if="getDetailsByOpcaoCargo(item, 4)[0]">
                            <td class="text-start label">Técnico de Enfermagem</td>
                            <td> {{ getDetailsByOpcaoCargo(item, 4)[0].nome }}</td>
                        </tr>
                        <tr>
                            <td class="text-start label">Telefone Técnico(a)</td>
                            <td>{{ getDetailsByOpcaoCargo(item, 4)[0].telefone }}</td>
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

// const iconeSelect = ref("1")

const props = defineProps(["item"]);

const getDetailsByOpcaoCargo = (props, idOpcaoCargo) => {
    return props.regulacao.disparo.equipe.profissional.filter(item => item.idOpcaoCargo === idOpcaoCargo)
        .map(item => ({ nome: item.nome, telefone: item.telefone }));
};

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
    top: 128px;
    left: 53px;
    width: 38px;
    height: 20px;
    background-color: #004980;
}

.linha-azul-2 {
    position: absolute;
    top: 200px;
    left: 58px;
    width: 35px;
    height: 20px;
    background-color: #004980;
}
</style>