import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import axios from '@/axios/axios-api'

const baseStore = useBaseStore();


export const useSolicitacaoStore = defineStore('solicitacao', {
    state: () => ({
        paciente: {
            nome: '',
            sexo: '',
            idade: '',
            justificativa: '',
            idSMS: '',
        },
        solicitacao: {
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
        glasgow: [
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
    }),
    actions: {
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
                    // baseStore.error = { status: true, msg: `Solicitação registrada com sucesso! Número da notificação: ${resp.data.content.numero_notificacao}` }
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
                ];
        }
    }
})

// export const useEdicaoStore = defineStore('edicao', {
//     state: () => {
//         return {
//             etapa: 1,
//             dadosEdicao: null,
//         }
//     },
//     actions: {
//         async buscarDados(payload) {
//             const baseStore = useBaseStore()
//             baseStore.loading = true
//             baseStore.error = null
//             this.dadosEdicao = null

//             let config = {
//                 headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
//             }

//             try {
//                 const resp = await axios.get(`/busca/${payload}`, config)
//                 baseStore.loading = false;
//                 if (resp.data.success) {
//                     let dados = resp.data.content

//                     if (dados.data_ocorrencia) dados.data_ocorrencia = dados.data_ocorrencia.substr(0, 10)
//                     if (dados.data_procedimento) dados.data_procedimento = dados.data_procedimento.substr(0, 10)

//                     if (dados.investigacao.data_investigacao) dados.investigacao.data_investigacao = dados.investigacao.data_investigacao.substr(0, 10)
//                     if (dados.investigacao.data_obito) dados.investigacao.data_obito = dados.investigacao.data_obito.substr(0, 10)
//                     if (dados.investigacao.data_encerramento) dados.investigacao.data_encerramento = dados.investigacao.data_encerramento.substr(0, 10)

//                     this.dadosEdicao = dados
//                 }
//                 else baseStore.error = { status: false, msg: resp.data.content }
//             }
//             catch (e) {
//                 baseStore.loading = false;
//                 baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
//             }
//         },
//         async salvaEdicao() {
//             const baseStore = useBaseStore()
//             baseStore.loading = true
//             baseStore.error = null

//             const config = {
//                 headers: {
//                     Authorization: "Bearer " + baseStore.usuario.tokenAcesso
//                 },
//             }


//             try {
//                 const resp = await axios.post('edita', this.dadosEdicao, config)
//                 baseStore.loading = false
//                 if (resp.data.success) {
//                     // baseStore.error = { status: true, msg: 'Notificação editada com sucesso!' }
//                     this.etapa = 5
//                 }
//                 else if (!resp.data.success) {
//                     baseStore.error = { status: false, msg: resp.data.content }
//                 }
//             }
//             catch (e) {
//                 baseStore.loading = false
//                 baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a notificação (${e.message})` }
//             }
//         }
//     },
// })