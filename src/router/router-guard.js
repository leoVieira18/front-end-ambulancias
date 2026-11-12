import router from './index'
import { useBaseStore } from '@/stores/base'
import axiosRoot from '@/axios/axios-root'
import { jsonToFormData } from '@/utils/formdata.js'
import jwtDecode from "jwt-decode";

export default async (to, from, next) => {
  if (to.path !== '/naoautorizado') {
    let autenticacao = (process.env.NODE_ENV == 'development') ? await local() : await servidor();
    if (!autenticacao) router.push('/naoautorizado');
  }

  next();
};

async function local() {
  let aprovado = false;

  const url = import.meta.env.VITE_URL;
  const cpf = import.meta.env.VITE_CPF;
  const senha = import.meta.env.VITE_SENHA;
  const cnes = import.meta.env.VITE_CNES;
  const tipoCaptcha = import.meta.env.VITE_TIPO_CAPTCHA;
  const turnstileV2Key = import.meta.env.VITE_TURNSTILE_V2_KEY;
  if (!url || !cpf || !senha || !cnes) {
    console.error('Falha no arquivo ".env" ou arquivo não encontrado');
    return false;
  }

  let formData = jsonToFormData({
    cpf: cpf,
    senha: senha,
    cnes: cnes,
    tipoCaptcha: tipoCaptcha,
     "cf-turnstile-response": turnstileV2Key
  });

  await axiosRoot.post(url, formData).then(resp => {
    var decoded = jwtDecode(resp.data.dados);
    aprovado = validaUsuario({
      ...decoded.dadosUsuario,
      tokenAcesso: resp.data.dados
    }, true)
  }).catch(e => {
    console.log(e.message)
  });

  return aprovado;
}

async function servidor() {
  let aprovado = false;

  await axiosRoot.get("publico/controller/listarSessao.php").then(resp => {
    aprovado = validaUsuario(resp.data)
  }).catch(e => {
    console.log(e.message)
  });

  return aprovado;
}

function validaUsuario(user, local = false) {
  if (!user.status && !local) window.location.href = "/login"
  
  useBaseStore().usuario = user
  useBaseStore().usuarioGestao = (
    user.tipo_unidade == 7 || user.cnes == '5462886' || user.cnes == '7106513'
  )

  return (!user.pamb && to.name !== 'naoautorizado') ? false : true;
}