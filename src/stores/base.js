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
        pamp: ''
      },
      usuarioGestao: false,
      error: null,

      listaUnidades: [],

      selects: {
        TipoAmbulancia: [],
        Cargo: [],
        Glasgow: [],
        TipoUrgencia: [],
        OpcaoVentilacao: [],
        Unidades: [],
      }
    }
  },
  actions: {
    async getOpcao(param) {
      try {
        const resp = await axios.get(`/opcao/get${param}`)
        this.selects[param] = resp.data
      }
      catch (e) {
        console.error(e.message)
      }
    },


    // async listaUnidades() {
    //   this.loading = true
    //   this.error = null

    //   let config = {
    //     headers: { Authorization: "Bearer " + this.usuario.tokenAcesso },
    //   }

    //   try {
    //     const resp = await axios.get('select/unidade', config)
    //     this.loading = false
    //     this.listaUnidades = resp.data.content
    //   }
    //   catch (e) {
    //     this.loading = false
    //     this.error = e.message
    //     console.log(e.message);
    //   }
    // },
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