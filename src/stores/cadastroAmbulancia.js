import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import axios from '@/axios/axios-api'

const baseStore = useBaseStore();


export const useCadastroAmbulanciaStore = defineStore('cadastroAmbulancia', {
    state: () => ({
        idTipoAmbulancia: '',
        frota: '',
        placa: '',
        idEmpresaAmbulancia: '',
    }),
    actions: {
        async getLista(param) {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            try {
                const resp = await axios.get(`/regulacao/get${param}`)
                baseStore.loading = false
                this.selects[param] = resp.data
            }
            catch (e) {
                baseStore.loading = false
                console.error(e.message)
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