<template>
    <div>
        <div class="container">

            <!-- Alterar depois color h5 -->
            <h5 class="mb-4"><strong>Dados da Solicitação</strong></h5>

            <div class="row mb-4">
                <div class="col-md-3">
                    <strong>Hora da Solicitação:</strong> 15:33:26
                </div>
                <div class="col-md-8">
                    <strong>Unidade:</strong> SMS CF OTTO ALVES DE CARVALHO - AP 40
                </div>
                <div class="col-md-1">
                    <strong>AP:</strong> 4.0
                </div>
            </div>
            <div class="row mb-4">
                <div class="col-md-7">
                    <strong>Profissional Solicitante:</strong> MEDICO - JOAO PEDRO MACIEL
                </div>
                <div class="col-md-3">
                    <strong>Código do Conselho:</strong> 5201107437
                    <!-- Avaliar o uso de condicionais para CRM, COREN, CRO -->
                </div>
                <div class="col-md-2">
                    <strong>Tel:</strong> (21) 9800-75618
                </div>
            </div>

            <hr class="mb-4">

            <h5 class="mb-4"><strong>Dados do Paciente</strong></h5>
            <div class="row mb-3">
                <div class="col-md-6">
                    <strong>Nome do Paciente:</strong> MARIA DA SILVA VIEIRA
                </div>
                <div class="col">
                    <strong>CPF:</strong> 07845883336
                </div>
                <div class="col">
                    <strong>Idade:</strong> 24 Anos
                </div>
            </div>
            <div class="row mb-3">
                <div class="col-md-6">
                    <strong>Idade Gestacional:</strong> > 35 semanas
                </div>
                <div class="col">
                    <strong>Classificação de risco:</strong> Urgencia
                </div>
                <div class="col">
                    <strong>Tipo de Urgência:</strong> Obstetrica
                </div>
            </div>
            <div class="row mb-3">
                <div class="col-md-12">
                    <strong>CID Diagnostico:</strong> O13 - HIPERTENSAO GESTACIONAL [INDUZIDA PELA GRAVIDEZ] SEM
                    PROTEINURIA SIGNIFICATIVA
                </div>
            </div>

            <hr>

            <!-- considerar componentizar up and down -->

            <div class="row mb-3">
                <div class="col-md-3">
                    <span><strong>Tipo de Ambulância: </strong>
                        <!-- {{ props.item.tipo_ambulancia.tipo }} -->
                        BASICA
                    </span>
                </div>
                <div class="col-md-3">
                    <button class="btn btn-primary me-md-1" @click="openModal">
                        Alterar
                    </button>
                </div>
            </div>

            <div class="row mb-3">
                <div class="col-md-3">
                    <span><strong>Frota: </strong>
                        <!-- {{ props.item.tipo_ambulancia.tipo }} -->
                        CEGONHA CARIOCA
                    </span>
                </div>
                <div class="col-md-3">

                    <select class="form-select" id="slcFrota">
                        <option value="0" disabled selected>Selecione a ambulância</option>
                        <option value="FLA2648">601</option>
                        <option value="LQR8052">600</option>
                        <option value="RJG7J99">303</option>
                        <option value="RJY8E23">602</option>
                        <option value="RJY8E19">604</option>
                        <option value="RJY8E18">605</option>
                        <option value="RJY8E17">607</option>
                        <option value="rj8e34">608</option>
                        <option value="RJY8E40">609</option>
                        <option value="RJY 8E3">610</option>
                        <option value="SQW5A27">631</option>
                        <option value="LOU8A44">611</option>
                        <option value="LOU8A49">612</option>
                        <option value="LOU8A17">613</option>
                        <option value="LOU8A19">615</option>
                        <option value="SRH0D03">616</option>
                        <option value="SRH0D05">618</option>
                        <option value="rkc5b48">t619</option>
                        <option value="rkc7e24">t620</option>
                        <option value="rkc6b04">t621</option>
                        <option value="rkd3f10">t622</option>
                        <option value="rkd4e47">t623</option>
                        <option value="SRG1H62">T625</option>
                        <option value="SQW5A29">T624</option>
                        <option value="SRM1G51">T626</option>
                        <option value="SRU1F50">T628</option>
                        <option value="SRG1H61">T629</option>
                        <option value="SRL1G59">T627</option>
                        <option value="SRL1G85">T632</option>
                        <option value="SRK1H03">T633</option>
                        <option value="SRO1F74">T634</option>
                        <option value="SRI1G53">T635</option>
                        <option value="SRGH81">T636</option>
                        <option value="lou8417">t-614</option>
                        <option value="SRI0D20">641</option>
                        <option value="SRI0D17">637</option>
                        <option value="SRI0D18">638</option>
                        <option value="SRI0D15">639</option>
                        <option value="sri0d16">640</option>
                        <option value="RKS0D88">643</option>
                        <option value=" LTU6J5">644</option>
                        <option value="0000001">645</option>
                    </select>

                </div>
            </div>

            <div class="row mb-3">
                <div class="col">
                    <strong>Unidade de Destino: </strong> SMS HOSPITAL MUNICIPAL MIGUEL COUTO AP 21
                </div>
            </div>

            <div class="row mb-3">
                <div class="col-md-5">
                    <strong>Tempo estimado para a chegada à unidade solicitante: </strong>
                </div>
                <div class="col-2">
                    <div class="input-tempo-estimado input-group">
                        <input type="text" class="form-control" id="fc" />
                        <div class="input-group-append">
                            <span class="input-group-text" id="basic-addon2">min</span>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <strong>Alterar DATA e HORA de Liberação?</strong>
                </div>
                <div class="col-md-1">
                    <button class="btn btn-primary me-md-1" @click="openModal">
                        Alterar
                    </button>
                </div>
            </div>

            <hr>

            <div class="d-flex justify-content-between">
                <button class="btn btn-danger">Cancelar Solicitação</button>
                <button class="btn btn-primary">Autorizar Liberação</button>
            </div>




        </div>
    </div>
</template>

<script setup>

</script>

<style>
h2 {
    text-align: left;
    margin-bottom: 20px;
}

.input-tempo-estimado {
    width: 67%;
    left: -37px;
}
</style>
