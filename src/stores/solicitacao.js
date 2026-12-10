import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import { ref } from "vue";

import axiosRoot from '@/axios/axios-root'
import axios from '@/axios/axios-api'
import moment from 'moment';

const baseStore = useBaseStore();


export const useSolicitacaoStore = defineStore('solicitacao', {
    state: () => ({
        historicoPaginacao: {
            current_page: 1,
            last_page: 1,
            data: [],
            total: 0
        },
        historico: {
            current_page: 1,
            last_page: 1,
            per_page: 20,
            from: 0,
            to: 0,
            total: 0,
            data: []
        },
        historicoGeral: {
            de:'',
            para:''
        },
        paciente: {
            nome: '',
            cpfPaciente: '',
            sexo: '',
            idade: '',
            iddMeses: '',
            justificativa: '',
            idSMS: '',
        },
        solicitacao: {
            unidadeSelecionada: ref(baseStore.usuario.unidade),
            idOpcaoIdadeGestacional: '',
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
            telefoneProfissional: '',
            unidadeCegonhaCarioca: '',
            unidadeCegonhaCariocaCheckbox: false,
        },
        glasgow: [
            {
                tipo: 'motora',
                idGlasgow: "",
            },
            {
                tipo: 'verbal',
                idGlasgow: "",
            },
            {
                tipo: 'ocular',
                idGlasgow: "",
            },
        ],
        unidade: '',
        cpf: '',
        dadosCadsus: ''
    }),
    actions: {
        async getHistorico(param){
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            let config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }
            try {
                const resp = await axios.post(`/solicitacao/getHistoricoGeral`, param, config)
                if (resp.data.success) {
                    this.historico = resp.data.content || {
                        current_page: 1,
                        last_page: 1,
                        per_page: Number(param?.totalPorPagina) || 20,
                        from: 0,
                        to: 0,
                        total: 0,
                        data: []
                    }
                    baseStore.loading = false
                }else{
                    baseStore.error = { status: false, msg: resp.data.content }
                    baseStore.loading = false
                }
                
            } catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
            }
            
            
        
         },
        async consultarCadweb() {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            this.dadosCadsus = null



            let config = {
                headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
                params: {
                    tipoDocumento: 'cpf_cns',
                    numeroDocumento: this.paciente.cpfPaciente.replace(/[.\-]/g, ''),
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
            this.paciente.idSMS = this.dadosCadsus.idPaciente
            this.paciente.nome = this.dadosCadsus.dados.nomeCompleto
            var now = moment()
            var birth = moment(this.dadosCadsus.dados.dataNascimento)
            this.paciente.iddMeses = now.diff(birth, 'months')
            if (this.dadosCadsus.dados.sexo === 'M')
                this.paciente.sexo = '1'
            else
                this.paciente.sexo = '2'
            this.paciente.idade = this.dadosCadsus.dados.idade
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
                    unidadeSelecionada: ref(baseStore.usuario.unidade),
                    idOpcaoIdadeGestacional: '',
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
                    unidadeCegonhaCarioca: ''
                },
                this.glasgow = [
                    {
                        tipo: 'motora',
                        idGlasgow: '0',
                    },
                    {
                        tipo: 'verbal',
                        idGlasgow: '0',
                    },
                    {
                        tipo: 'ocular',
                        idGlasgow: '0',
                    },
                ],
                this.cpf = ''
        }
    }
})