import router from './index'
import { useBaseStore } from '@/stores/base'
import axiosRoot from '@/axios/axios-root'
import { jsonToFormData } from '@/utils/formdata.js'
import {jwt_decode} from "jwt-decode";

export default async (to, from, next) => {
  if (to.path !== '/naoautorizado') {
    let autenticacao = (process.env.NODE_ENV == 'development') ? await local() : await servidor();
    if (!autenticacao) 
        router.push('/naoautorizado');
  }

  next();
};

async function local() {
  let aprovado = false;
  const baseStore = useBaseStore();

  const url = import.meta.env.VITE_URL;
  const cpf = import.meta.env.VITE_CPF;
  const senha = import.meta.env.VITE_SENHA;
  const cnes = import.meta.env.VITE_CNES;

  if (!url || !cpf || !senha || !cnes) {
    console.error('Falha no arquivo ".env" ou arquivo não encontrado');
    return false;
  }

  let formData = jsonToFormData({
    cpf: cpf,
    senha: senha,
    cnes: cnes
  });
console.log(formData)
  await axiosRoot.post(url, formData).then(resp => {
    var decoded = jwt_decode(resp.data.dados);
    console.log(resp.data)
    baseStore.usuario = resp.data
    
    aprovado = true;
  }).catch(e => {
    console.log(e.message)
  });

  return aprovado;
}

async function servidor() {
  let aprovado = false;
  const baseStore = useBaseStore();

  await axiosRoot.get("publico/controller/listarSessao.php").then(resp => {
    if (resp.data.status) {
      baseStore.usuario = resp.data
      aprovado = true;
    } else window.location.href = "/login/"
  }).catch(e => {
    console.log(e.message)
  });

  return aprovado;
}