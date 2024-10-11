import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import axios from '@/axios/axios-api'

const baseStore = useBaseStore();

export const useRegulacaoAgendamentoStore = defineStore('regulacaoAgendamento', {
    state: () => ({
        id: '',
        idTipoTransferencia: '',
        dhDestino: '',
        idTipoAmbulancia: '',
        cnesSolicitante: '',
        idPaciente: '',
        peso: '',
        idStatus: '',
        observacoes: '',
        diagnostico: '',
        origem: {
            id: '',
            idAgSolicitacao: '',
            idTipoUnidade: '',
            idtipoContato: '',
            cnesUnidadeOrigem: '',
            numeroLaudoSisreg: '',
            nomeContato: '',
            telContato: '',
            numeroLaudoSer: '',
            endereco_unidade: '',
            id: '',
            endereco: '',
            bairro: '',
            municipio: '',
            idOrigem: '',
            idDestino: ''
        },
        destino: {
            id: '',
            idAgSolicitacao: '',
            idTipoUnidade: '',
            idtipoContato: '',
            numeroLaudoSisreg: '',
            nomeContato: '',
            telContato: '',
            cnesUnidadeDestino: '',
            numeroLaudoSer: '',
            endereco_unidade: {
                id: '',
                endereco: '',
                bairro: '',
                municipio: '',
                idOrigem: '',
                idDestino: ''
            }
        },
        transf_proced_hospitalar: {
            id: '',
            idAgSolicitacao: '',
            idEquipamento: '',
            idVentilacao: '',
            pa: '',
            fc: '',
            temp: '',
            glasglow: '',
            idProcedimento: '',
            telContatoDestino: '',
            nomeContatoDestino: '',
            crmMedicoAsstDestino: '',
            medicoAssistemteDestino: '',
            leitoDestino: '',
            enfermariaDestino: '',
            cnesDestino: '',
            telContatoOrigem: '',
            nomeContatoOrigem: '',
            crmMedicoAsstOrigem: '',
            medicoAssistenteOrigem: '',
            leitoOrigem: '',
            enfermariaOrigem: '',
            cnesOrigem: ''
        },
        equipamento: [
            {
                id: '',
                idOpEquipamento: '',
                qtdBomba: '',
                descOutros: '',
                idAgSolicitacao: '',
            }
        ],
        regulacao: '',
        hoje: '',


        selects: {
            Lista: [],
            itemFormulario: [],
        },

    }),
    actions: {
        async getLista(param) {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            try {
                const resp = await axios.get(`/solicitacao/agendamento/get${param}`, config)
                if (resp.data.success == 'false') {
                    baseStore.loading = false
                    baseStore.error = { status: false, msg: resp.data.content }
                    return
                }
                baseStore.loading = false
                this.selects[param] = resp.data.content
            }
            catch (e) {
                baseStore.loading = false
                console.error(e.message)
            }
        },
        async getItemFormulario() {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            try {
                const resp = await axios.get(`/opcao/agendamento/itemFormulario`, config)
                if (resp.data.success == 'false') {
                    baseStore.loading = false
                    baseStore.error = { status: false, msg: resp.data.content }
                    return
                }
                baseStore.loading = false
                this.selects.itemFormulario = resp.data.content
            }
            catch (e) {
                baseStore.loading = false
                console.error(e.message)
            }
        },

        async definicaoRegulador(id) {

        },
        async desbloquearSolicitacao(id) {
            // baseStore.loading = true
            // baseStore.error = null

            let dados = {
                'idSolicitacao': id
            }

            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            try {
                let respBloqueio = await axios.post('solicitacao/delBloqueio', dados, config)


                if (!respBloqueio.data.success) {
                    //VALIDAR USUARIO LOFADO!!!!

                    return true
                } else {

                    console.log(respBloqueio.data)
                    return false
                }

            } catch (e) {
                console.log(e.menssage)
            }
        },
        async bloquearSolicitacao(id) {


            // baseStore.loading = true
            baseStore.error = null

            let dados = {
                'idSolicitacao': id
            }

            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            try {
                let respBloqueio = await axios.post('solicitacao/setBloqueio', dados, config)


                if (!respBloqueio.data.success) {
                    //VALIDAR USUARIO LOFADO!!!!
                    baseStore.loading = false
                    baseStore.error = {
                        status: false,
                        msg: "Solicitação aberta por: " + respBloqueio.data.content.nomeProfissional
                    }
                    return false
                } else {

                    baseStore.loading = false
                    return true
                }

            } catch (e) {
                console.log(e.menssage)
            }


        },
        async getQtdRegulacaoUnidExec(param) {
            try {

                let dados = { 'idOpcaoTipoUrgencia': param }
                let config = {
                    headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
                }
                let resp = await axios.post('regulacao/getRegulacaoTipoUrgencia', dados, config)
                this.QtdRegulacaoUnidExec = resp.data.content
            } catch (e) {
                console.log(e.message)
            }
        },
        async getHistoricoAlteracao(id) {

            try {

                let dados = { 'idSolicitacao': id }
                let config = {
                    headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
                }

                let resp = await axios.post('regulacao/getRegulacaoAlterada', dados, config)
                this.historicoRecusa = resp.data.content

            } catch (e) {

                console.log(e)
            }
        },

        async salvar(payload) {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null

            const config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }


            try {
                const resp = await axios.post('solicitacao/inserir', payload, config)
                baseStore.loading = false
                if (resp.data.success) {
                    baseStore.error = { status: true, msg: `Solicitação registrada com sucesso!` }
                    this.limpaDados()
                }
                else if (!resp.data.success) {
                    baseStore.error = { status: false, msg: resp.data.content }
                }
            }
            catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a solicitação (${e.message})` }
            }
        },
        limpaDados() {
            this.paciente = {
                nome: '',
                sexo: '',
                idade: '',
                justificativa: '',
                cpfPaciente: '',
                iddMeses: '',
                idSMS: '',
            },
                this.solicitacao = {
                    cnesSolicitante: baseStore.usuario.cnes,
                    pa: '',
                    fr: '',
                    fc: '',
                    peso: '',
                    glasgowValor: '',
                    temp: '',
                    classificacaoRisco: '',
                    idTipoAmbulanciaSolicitacao: '',
                    idOpcaoProfSolicitacao: '',
                    historico: '',
                    hipoteseDiagnostica: '',
                    observacao: '',
                    dhSolicitacao: '',
                    testeAntigeno: '',
                    idOpcaoVentilacao: '',
                    idOpcaoTipoUrgencia: '',
                    idOpcaoIdadeGestacional: '',
                },
                this.glasgow = [
                    {
                        tipo: 'motora',
                        idGlasgow: 6,
                    },
                    {
                        tipo: 'verbal',
                        idGlasgow: 5,
                    },
                    {
                        tipo: 'ocular',
                        idGlasgow: 4,
                    },
                ],
                this.cpf = ''
        }
    }
})