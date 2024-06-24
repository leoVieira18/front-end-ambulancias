import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import axiosRoot from '@/axios/axios-root'
import axios from '@/axios/axios-api'

const baseStore = useBaseStore();


export const useSolicitacaoStore = defineStore('solicitacao', {
    state: () => ({
        // paciente: {
        //     nome: '',
        //     cpfPaciente: '',
        //     sexo: '',
        //     idade: '',
        //     iddMeses: '',
        //     justificativa: '',
        //     idSMS: '',
        // },
        solicitacao: {
            nome: '',
            cpfPaciente: '',
            sexo: '',
            idade: '',
            iddMeses: '',
            justificativa: '',
            idSMS: '',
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
            cid10: '',
            nomeProfissional: '',
            conselhoProfissional: '',
            telefoneProfissional: ''
        },
        glasgow: [
            {
                tipo: 'motora',
                idGlasgow: "0",
            },
            {
                tipo: 'verbal',
                idGlasgow: "0",
            },
            {
                tipo: 'ocular',
                idGlasgow: "0",
            },
        ],
        cpf: '',
        dadosCadsus: ''
    }),
    actions: {
        async consultarCadweb() {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            this.dadosCadsus = null

            let config = {
                headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
                params: {
                    tipoDocumento: 'cpf_cns',
                    numeroDocumento: this.solicitacao.cpfPaciente,
                    'g-recaptcha-response': baseStore.recaptcha
                }
            }

            try {
                const resp = await axiosRoot.get("publico/controller/consultarCADWEB.php", config)
                baseStore.loading = false

                if (resp.data.status == false) baseStore.error = { status: false, msg: resp.data.msg }
                if (resp.data.status == true) {
                    this.dadosCadsus = resp.data
                    this.preencheDadosCadsus()
                    // this.buscaRegistrosPaciente(resp.data.idPaciente)
                }
            }
            catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
            }

            baseStore.atualizaToken()
        },
        preencheDadosCadsus() {
            this.solicitacao.idSMS = this.dadosCadsus.idPaciente
            this.solicitacao.nome = this.dadosCadsus.dados.nomeCompleto
            this.solicitacao.sexo = this.dadosCadsus.dados.sexo
            this.solicitacao.idade = this.dadosCadsus.dados.idade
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
                    baseStore.error = { status: true, msg: `Solicitação registrada com sucesso!`, rota: '/' }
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
                    nome: '',
                    sexo: '',
                    idade: '',
                    justificativa: '',
                    cpfPaciente: '',
                    iddMeses: '',
                    idSMS: '',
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