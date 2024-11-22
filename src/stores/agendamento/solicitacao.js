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

export const useSolicitacaoAgendamentoStore = defineStore('SolicitacaoAgendamento', {
    state: () => {
        return {
            paciente: {
                nome: '',
                cpfPaciente: '',
                sexo: '',
                idade: '',
                iddMeses: '',
                justificativa: '',
                idSMS: ''
            },
            solicitacao: {
                idTipoTransferencia: "",
                dhDestino: "",
                idTipoAmbulancia: "",
                cnesSolicitante: "",
                peso: "",
                observacoes: "",
                diagnostico: "",
                idVentilacao: "",
                pa: "",
                fc: "",
                temp: ""
            },
            origem: {
                idTipoUnidade: "1",
                idtipoContato: "",
                cnesUnidadeOrigem: "",
                unidadeSelecionadaOrigem: "",
                numeroLaudoSisreg: "",
                nomeContato: "",
                telContato: "",
                numeroLaudoSer: "",
                endereco: "",
                bairro: "",
                municipio: ""
            },
            destino: {
                idTipoUnidade: "1",
                idtipoContato: "3",
                cnesUnidadeOrigem: "",
                numeroLaudoSisreg: "",
                nomeContato: "",
                telContato: "",
                cnesUnidadeDestino: "",
                unidadeSelecionadaDestino: "",
                numeroLaudoSer: "",
                endereco: "",
                bairro: "",
                municipio: ""
            },
            transfProcedHospitalar: {
                glasglow: "",
                idProcedimento: "",
                telContatoDestino: "",
                nomeContatoDestino: "",
                crmMedicoAsstDestino: "",
                medicoAssistemteDestino: "",
                leitoDestino: "",
                enfermariaDestino: "",
                cnesDestino: "",
                telContatoOrigem: "",
                nomeContatoOrigem: "",
                crmMedicoAsstOrigem: "",
                medicoAssistenteOrigem: "",
                leitoOrigem: "",
                enfermariaOrigem: "",
                cnesOrigem: ""
            },
            equipamento: [{
                idOpEquipamento: "",
                qtdBomba: "",
                descOutros: ""
            }],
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
            selects: {
                tipoTransferencia: [],
                tipoProcedimento: [],
                tipoUnidade: [],
                tipoContato: [],
                tipoAmbulancia: []
            }
        }
    },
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
                const resp = await axios.post('solicitacao/agendamento/inserir', payload, config)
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
                    idTipoTransferencia: '',
                    dhDestino: '',
                    idTipoAmbulancia: '',
                    cnesSolicitante: '',
                    peso: '',
                    observacoes: '',
                    diagnostico: ''
                },
                this.origem = {
                    idTipoUnidade: '1',
                    idtipoContato: '',
                    cnesUnidadeOrigem: '',
                    numeroLaudoSisreg: '',
                    nomeContato: '',
                    telContato: '',
                    cnesUnidadeDestino: '',
                    numeroLaudoSer: '',
                    enderecoUnidade: {
                        endereco: '',
                        bairro: '',
                        municipio: ''
                    }
                },
                this.destino = {
                    idTipoUnidade: '1',
                    idtipoContato: '3',
                    cnesUnidadeOrigem: '',
                    numeroLaudoSisreg: '',
                    nomeContato: '',
                    telContato: '',
                    cnesUnidadeDestino: '',
                    numeroLaudoSer: '',
                    enderecoUnidade: {
                        endereco: '',
                        bairro: '',
                        municipio: ''
                    }
                },
                this.transfProcedHospitalar = {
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
                this.equipamento = [{
                    idOpEquipamento: '',
                    qtdBomba: '',
                    descOutros: ''
                }]
        },
        async getItensFormulario() {
            const baseStore = useBaseStore()
            baseStore.setLoading(true);
            try {
                let resp = await axios.get(`/opcao/agendamento/itemFormulario`)
                console.log(resp.data.content)
                this.selects.tipoAmbulancia = resp.data.content.tipoAmbulancia
                this.selects.tipoProcedimento = resp.data.content.tipoProcedimento
                this.selects.tipoTransferencia = resp.data.content.tipoTransferencia
                this.selects.tipoContato = resp.data.content.tipoContato
                this.selects.tipoUnidade = resp.data.content.tipoUnidade
                baseStore.setLoading(false);

            } catch (e) {
                baseStore.loading = false;
                baseStore.setLoading(true);
            }
        },
        addEquipamento(equip) {
            if (this.equipamento.length === 1 && this.equipamento[0].idOpEquipamento === "") {
                this.equipamento = [];
            }
            this.equipamento.push(equip);
        },
        removeEquipamento(idOpEquipamento) {
            this.equipamento = this.equipamento.filter(equip => equip.idOpEquipamento !== idOpEquipamento);
        },
        updateEquipamento(updatedEquip) {
            const index = this.equipamento.findIndex(equip => equip.idOpEquipamento === updatedEquip.idOpEquipamento);
            if (index !== -1) {
                this.equipamento[index] = updatedEquip;
            }
        }


    }
})