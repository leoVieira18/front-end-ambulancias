import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import axiosRoot from '@/axios/axios-root'
import axios from '@/axios/axios-api'

// import municipios from '@/components/shared/municipios.json'

export const useNotificacaoStore = defineStore('notificacao', {
    state: () => {
        return {
            etapa: 1,

            cpf: '',
            dadosCadsus: null,
            resgistrosAnteriores: null,

            dados_gerais: {
                numero_notificacao: '',
                tipo_notificacao: '',
                etiologia_id: '',
                etiologia_outros: '',
                data_procedimento: '',
                uf: 'RJ',
                municipio: 'Rio de Janeiro',
                codigo_ibge: 3304557,
                unidade_cnes: '',
                data_ocorrencia: '',
                ativo: 1
            },

            paciente: {
                sms_paciente_id: '',
                gestante_id: '',
                raca_cor: '',
                escolaridade: '',
                numero_cartao_sus: '',
                nome_mae: '',
                endereco: {
                    uf: 'RJ',
                    municipio: 'Rio de Janeiro',
                    codigo_ibge: 3304557,
                    distrito: '',
                    bairro: '',
                    logradouro: '',
                    numero: '',
                    complemento: '',
                    geo_campo_um: '',
                    geo_campo_dois: '',
                    ponto_referencia: '',
                    cep: '',
                    zona: 1,
                    pais: 'BRASIL'
                },
                telefone: {
                    numero: ''
                }
            },

            investigacao: {
                data_investigacao: '',
                membros_afetados_id: '',
                nivel_amputacao_msd_id: '',
                nivel_amputacao_mse_id: '',
                nivel_amputacao_mid_id: '',
                nivel_amputacao_mie_id: '',
                lesao_relacionada_trabalho: '',
                evolucao_caso: '',
                data_obito: '',
                data_encerramento: '',
            },
        }
    },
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
                    numeroDocumento: this.cpf,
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
                    this.buscaRegistrosPaciente(resp.data.idPaciente)
                }
            }
            catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
            }

            baseStore.atualizaToken()
        },
        preencheDadosCadsus() {
            this.paciente.sms_paciente_id = this.dadosCadsus.idPaciente
            this.paciente.nome_mae = this.dadosCadsus.dados.nomeMae
            this.paciente.numero_cartao_sus = this.dadosCadsus.cnsDefinitivo
            this.paciente.endereco.uf = this.dadosCadsus.dados.endereco.UF

            if (this.dadosCadsus.dados.sexo == 'M') this.paciente.gestante_id = 3

            let muni = municipios.data.findIndex(i => i.Nome.toUpperCase() == this.dadosCadsus.dados.endereco.municipio.toUpperCase())
            if (muni > -1) {
                this.paciente.endereco.municipio = municipios.data[muni].Nome
                this.paciente.endereco.codigo_ibge = municipios.data[muni].Codigo
            }

            this.paciente.endereco.logradouro = `${this.dadosCadsus.dados.endereco.tipo_logradouro} ${this.dadosCadsus.dados.endereco.logradouro}`
            this.paciente.endereco.numero = this.dadosCadsus.dados.endereco.numero
            this.paciente.endereco.complemento = this.dadosCadsus.dados.endereco.complemento
            this.paciente.endereco.bairro = this.dadosCadsus.dados.endereco.bairro
            this.paciente.endereco.cep = this.dadosCadsus.dados.endereco.cep
            this.paciente.endereco.pais = this.dadosCadsus.dados.paisNascimento

            if (this.dadosCadsus.dados.telefone && this.dadosCadsus.dados.telefone.length > 0) {
                this.paciente.telefone.numero = this.dadosCadsus.dados.telefone[0]['ddd'] + this.dadosCadsus.dados.telefone[0]['telnumeroTelefone']
            }
        },
        async buscaRegistrosPaciente(pacienteId) {
            const baseStore = useBaseStore()
            baseStore.loading = true
            this.resgistrosAnteriores = null

            let config = {
                headers: { Authorization: "Bearer " + baseStore.usuario.tokenAcesso },
            }

            try {
                const resp = await axios.get(`paciente/busca/${pacienteId}`, config)
                baseStore.loading = false
                if (resp.data.success) {
                    this.resgistrosAnteriores = resp.data.content
                }
            }
            catch (e) {
                baseStore.loading = false
                // baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a consulta (${e.message})` }
                console.log(e.message);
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
                const resp = await axios.post('criar', payload, config)
                baseStore.loading = false
                if (resp.data.success) {
                    baseStore.error = { status: true, msg: `Notificação registrada com sucesso! Número da notificação: ${resp.data.content.numero_notificacao}` }
                    this.limpaDados()
                }
                else if (!resp.data.success && resp.data.content.id) {

                    let nivel = ''
                    if (resp.data.content.membros_afetados_id == 1) nivel = resp.data.content.nivel_amputacao_msd_valor
                    if (resp.data.content.membros_afetados_id == 2) nivel = resp.data.content.nivel_amputacao_mse_valor
                    if (resp.data.content.membros_afetados_id == 3) nivel = resp.data.content.nivel_amputacao_mid_valor
                    if (resp.data.content.membros_afetados_id == 4) nivel = resp.data.content.nivel_amputacao_mie_valor
                    if (resp.data.content.membros_afetados_id == 5) {
                        nivel = `MSD: ${resp.data.content.nivel_amputacao_msd_valor ? resp.data.content.nivel_amputacao_msd_valor : '-- '}, 
                                 MSE: ${resp.data.content.nivel_amputacao_mse_valor ? resp.data.content.nivel_amputacao_mse_valor : '-- '}, 
                                 MID: ${resp.data.content.nivel_amputacao_mid_valor ? resp.data.content.nivel_amputacao_mid_valor : '-- '}, 
                                 MIE: ${resp.data.content.nivel_amputacao_mie_valor ? resp.data.content.nivel_amputacao_mie_valor : '-- '}`

                    }
                    baseStore.error = {
                        status: false,
                        msg: `Já existe o registro feito em ${resp.data.content.data_registro.substr(0, 10).split('-').reverse().join('/')}, 
                             pelo estabelecimento ${resp.data.content.unidade_nome}, para o usuário ${resp.data.content.nome}. 
                             Membro afetado ${resp.data.content.membros_afetados_valor}, nível de amputação: ${nivel}. 
                             O registro atual, não foi finalizado por motivo de duplicidade.`
                    }
                }
                else if (!resp.data.success) {
                    baseStore.error = { status: false, msg: resp.data.content }
                }
            }
            catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar a notificação (${e.message})` }
            }
        },
        limpaDados() {
            this.etapa = 1
            this.dadosCadsus = null
            this.resgistrosAnteriores = null
            this.cpf = ''
            this.dados_gerais = {
                numero_notificacao: '',
                tipo_notificacao: '',
                etiologia: '',
                etiologia_outros: '',
                data_procedimento: '',
                uf: 'RJ',
                municipio: 'Rio de Janeiro',
                codigo_ibge: 3304557,
                unidade_cnes: '',
                data_ocorrencia: '',
                ativo: 1
            }

            this.paciente = {
                sms_paciente_id: '',
                gestante_id: '',
                raca_cor: '',
                escolaridade: '',
                numero_cartao_sus: '',
                nome_mae: '',
                endereco: {
                    uf: 'RJ',
                    municipio: 'Rio de Janeiro',
                    codigo_ibge: 3304557,
                    distrito: '',
                    bairro: '',
                    logradouro: '',
                    numero: '',
                    complemento: '',
                    geo_campo_um: '',
                    geo_campo_dois: '',
                    ponto_referencia: '',
                    cep: '',
                    zona: 1,
                    pais: 'BRASIL'
                },
                telefone: {
                    numero: ''
                }
            }

            this.investigacao = {
                data_investigacao: '',
                membros_afetados_id: '',
                nivel_amputacao_msd: '',
                nivel_amputacao_mse: '',
                nivel_amputacao_mid: '',
                nivel_amputacao_mie: '',
                lesao_relacionada_trabalho: '',
                evolucao_caso: '',
                data_obito: '',
                data_encerramento: '',
            }
        }
    },
})