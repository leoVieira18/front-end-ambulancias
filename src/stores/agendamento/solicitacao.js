import {
    defineStore
} from 'pinia'

import {
    useBaseStore
} from '@/stores/base'

import { ref } from "vue";

import axiosRoot from '@/axios/axios-root'
import axios from '@/axios/axios-api'

const baseStore = useBaseStore();

export const useSolicitacaoAgendamentoStore = defineStore('SolicitacaoAgendamento', {
    state: () => {
        return {
        solicitacao:{
            idTipoTransferencia:"",
            dhDestino: "",
            idTipoAmbulancia: "",
            cnesSolicitante: "",
            peso: "",            
            observacoes: "",
            diagnostico: ""
        },
        transfProcedHospitalar: {
          idVentilacao: "",
          pa: "",
          fc: "",
          temp: "",
          fr: "",
          glasgow: ""  
        },
        equipamento:{
            idOpEquipamento: "",
            qtdBomba: "",
            descOutros: ""
        },    
        selects:{
            tipoTransferencia: [],
            tipoProcedimento: [],
            tipoAmbulancia: []    
        }
    }
    },
    actions: {
        async getItensFormulario(){
            try {
                let resp = await axios.get(`/opcao/agendamento/itemFormulario`)
                console.log(resp.data.content)
                this.selects.tipoAmbulancia = resp.data.content.tipoAmbulancia 
                this.selects.tipoProcedimento = resp.data.content.tipoProcedimento
                this.selects.tipoTransferencia = resp.data.content.tipoTransferencia
            } catch (e) {
                console.log(e.menssage)
            }
        }
    }
})