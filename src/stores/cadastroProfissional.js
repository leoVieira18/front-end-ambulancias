import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import axios from '@/axios/axios-api'

const baseStore = useBaseStore();

export const useCadastroProfissionalStore = defineStore('cadastroProfissional', {
    state: () => ({
        profissional: {
            id: '',
            idOpcaoCargo: '',
            nome: '',
            cpfProfissional: '',
            telefone: '',
            conselho: '',
            cpfCadastro: '',
            // ativo: '',
            cargo: ''
        },
        selects: {
            Lista: [],
            ListaProfissionais: []
        }
    }),
    actions: {
        async getLista(param) {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null

            const config = {
                headers: {
                    Authorization: "Bearer " + baseStore.usuario.tokenAcesso
                },
            }

            try {
                const resp = await axios.get(`/equipe/get${param}`, config)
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
                const resp = await axios.post('equipe/setProfissional', payload, config)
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
            this.profissional = {
                id: '',
                idOpcaoCargo: '',
                nome: '',
                cpfProfissional: '',
                telefone: '',
                conselho: '',
                cpfCadastro: '',
                ativo: '',
                cargo: ''
            }
        }
    }
})