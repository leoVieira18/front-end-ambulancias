import {
  defineStore
} from 'pinia'
import axios from '@/axios/axios-api'

export const useBaseStore = defineStore('base', {
  state: () => {
    return {
      loading: false,
      recaptcha: null,
      usuario: {
        nome: '',
        email: '',
        tokenAcesso: '',
        unidade: '',
        cnes: '',
        pamb: ''
      },
      usuarioGestao: false,
      error: null,
      listaUnidades: [],
      listaAcompanhar: [],

      selects: {
        TipoAmbulancia: [],
        Cargo: [],
        Glasgow: [],
        TipoUrgencia: [],
        OpcaoVentilacao: [],
        Unidades: [],
        Lista: [],
        UnidadesExecutantes: [],
        EmpresaAmbulancia: [],
        Cid: [],
        base: [],
        ListaProfissionais: [],
        MotivoCancelamento: [],
      }
    }
  },
  actions: {
    async getOpcao(param) {
      const objectOptions = ['Glasgow', 'base']
      try {
        const resp = await axios.get(`/opcao/get${param}`)
        const data = resp.data

        if (!data || typeof data !== 'object' || data.success === false || data.status === false) {
          console.error(`Falha ao carregar opção ${param}:`, data)
          return
        }

        if (objectOptions.includes(param)) {
          this.selects[param] = data
          return
        }

        if (Array.isArray(data)) {
          this.selects[param] = data
        } else if (Array.isArray(data.content)) {
          this.selects[param] = data.content
        } else if (Array.isArray(data.dados)) {
          this.selects[param] = data.dados
        } else {
          console.error(`Resposta inesperada para opção ${param}:`, data)
        }
      }
      catch (e) {
        console.error(e.message)
      }
    },
    setLoading(loading) {
      this.loading = loading;
    },
    async getListaAcompanhar() {
      this.loading = true
      this.error = null

      let config = {
        headers: { Authorization: "Bearer " + this.usuario.tokenAcesso },
      }

      try {
        const resp = await axios.get(`/acompanhar/getLista`, config)
        this.loading = false
        this.listaAcompanhar = resp.data
      }
      catch (e) {
        this.loading = false
        this.error = e.message
        console.error(e.message)
      }
    },

    async listaUnidades() {
      this.loading = true
      this.error = null

      let config = {
        headers: { Authorization: "Bearer " + this.usuario.tokenAcesso },
      }

      try {
        const resp = await axios.get('/opcao/getUnidades', config)
        this.loading = false
        this.listaUnidades = resp.data.content
      }
      catch (e) {
        this.loading = false
        this.error = e.message
        console.log(e.message);
      }
    },
    atualizaToken() {
      grecaptcha.ready(() => {
        grecaptcha.execute('6Lcuqo0UAAAAAF17gmxYKvTIXD5ZYhgSwukNr9YE', {
          action: 'sistemaAmbulancia_buscaCPF'
        })
          .then((token) => {
            this.recaptcha = token
          });
      });
    },
    getSelect(payload) {
      const config = {
        headers: {
          Authorization: "Bearer " + this.usuario.tokenAcesso
        },
      }
      console.log(`select/${payload}`);
      axios.get(`select/${payload}`, config)
        .then(resp => {
          if (resp.data.success) this.selects[payload] = resp.data.content
        })
        .catch(erro => {
          console.log(erro.message)
        })

    }
  }
})