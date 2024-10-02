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
        ambulancia: {
            idTipoAmbulancia: '',
            frota: '',
            placa: '',
            idEmpresaAmbulancia: '',
        },
        selects: {
            Lista: [],
            ListaBloqueio: []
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
                const resp = await axios.get(`/cadambulancia/get${param}`, config)
                baseStore.loading = false
                this.selects[param] = resp.data
            }
            catch (e) {
                baseStore.loading = false
                console.error(e.message)
            }
        },
        async getListaBloqueio(param) {
            const baseStore = useBaseStore()
            baseStore.loading = true
            baseStore.error = null
            try {
                const resp = await axios.get(`/solicitacao/get${param}`)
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
                const resp = await axios.post('cadambulancia/setambulancia', payload, config)
                baseStore.loading = false
                if (resp.data.success) {
                    baseStore.error = { status: true, msg: `Cadastro realizado com sucesso!` }
                    this.limpaDados()
                }
                else if (!resp.data.success) {
                    baseStore.error = { status: false, msg: resp.data.content }
                }
            }
            catch (e) {
                baseStore.loading = false
                baseStore.error = { status: false, msg: `Ocorreu um erro ao realizar o cadastramento (${e.message})` }
            }
        },
        limpaDados() {
            this.ambulancia = {
                idTipoAmbulancia: '',
                frota: '',
                placa: '',
                idEmpresaAmbulancia: '',
            }
        }
    }
})