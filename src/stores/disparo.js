import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'


import axios from '@/axios/axios-api'

const baseStore = useBaseStore();


export const useDisparoStore = defineStore('disparo', {
    state: () => ({
        id: '',
        cnesSolicitante: '',
        pa: '',
        fr: '',
        fc: '',
        peso: '',
        glasgowValor: '',
        temp: '',
        classificacaoRisco: '',
        testeAntigeno: '',
        historico: '',
        hipoteseDiagnostica: '',
        observacao: '',
        dhSolicitacao: '',
        cpfSolicitante: '',
        cid10: '',
        paciente: {
            id: '',
            nome: '',
            sexo: '',
            idade: '',
            justificativa: '',
            idSolicitacao: '',
            idSMS: '',
            iddMeses: '',
            cpfPaciente: ''
        },
        tipo_ambulancia: {
            id: '',
            tipo: ''
        },
        unidade_solicitante: {
            COD_UB: '',
            DIST_SANIT: '',
            NOME_FANTA: '',
            LAT: '',
            LNG: ''
        },
        tipo_urgencia: {
            id: '',
            descricao: '',
            sexo: '',
            idadeMin: ''
        },
        status_sol: {
            cod: '',
            descricao: ''
        },
        regulacao: [
            {
                id: '',
                idSolicitacao: '',
                cnesExecutante: '',
                cpfProfissional: '',
                idEquipe: '',
                dhRegulacao: '',
                unidade_executante: {
                    COD_UB: '',
                    NOME_FANTA: '',
                    DIST_SANIT: '',
                    LAT: '',
                    LNG: ''
                }
            }
        ],
        selects: {
            Lista: [],
        },
        equipe: [],
        loadingFrota: false,
        statusPermitido: ['3','4','5','6','7']
        
    }),
    actions: {
        async getEquipe(idAmbulancia){
            const baseStore = useBaseStore()
            baseStore.loadingFrota = true
            baseStore.error = null
            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            let dados ={
                'idAmbulancia': idAmbulancia
            }
           
            try {
                let resp = await axios.post('/equipe/getEquipe',dados,config)
                
                this.equipe = resp.data.content
                baseStore.loadingFrota = false
                
            }catch(e){
                console.log(e)
            }
        },
        async getFrota(idTipoAmbulancia){
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            let dados ={
                'idTipoAmbulancia': idTipoAmbulancia
            }
            try {
                let resp = await axios.post('/cadambulancia/getFrota',dados,config)
                
                this.selects['frota'] = resp.data.content
                baseStore.loading = false
                
            }catch(e){
                console.log(e)
            }
        },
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
                const resp = await axios.get(`/disparo/get${param}`,config)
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