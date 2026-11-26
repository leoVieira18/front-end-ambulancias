import router from "./index";
import { useBaseStore } from "@/stores/base";
import axiosRoot from "@/axios/axios-root";
import { jsonToFormData } from "@/utils/formdata.js";
import jwtDecode from "jwt-decode";

export default async (to, from, next) => {
  if (to.path !== "/naoautorizado") {
    const isDev = import.meta.env.MODE === "development";
    const autenticacao = isDev ? await local(to) : await servidor(to);
    if (!autenticacao) return next("/naoautorizado");
  }

  next();
};

async function local(to) {
  let aprovado = false;

  const url = import.meta.env.VITE_URL;
  const clienteId = import.meta.env.VITE_CLIENT_ID;
  const secret = import.meta.env.VITE_CLIENT_SECRET;
  const cpf = import.meta.env.VITE_CPF;
  const senha = import.meta.env.VITE_SENHA;
  const cnes = import.meta.env.VITE_CNES;
  const tipoCaptcha = import.meta.env.VITE_TIPO_CAPTCHA;
  const turnstileV2Key = import.meta.env.VITE_TURNSTILE_V2_KEY;

  if (!url || !cpf || !senha || !cnes) {
    console.error('Falha no arquivo ".env" ou arquivo não encontrado');
    return false;
  }

  const payload = {
	"clientId": clienteId ,
	"clientSecret": secret,
	"cnes": cnes
};

  // if (tipoCaptcha) payload.tipoCaptcha = tipoCaptcha;
  // if (turnstileV2Key) payload["cf-turnstile-response"] = turnstileV2Key;

  const formData = jsonToFormData(payload);

  try {
    const resp = await axiosRoot.post(url, formData);
    console.log("Resposta da autenticação local:", resp);
    const token = resp?.data?.dados?.access_token;
    if (!token || typeof token !== "string") {
      console.error("Falha na autenticação local:", resp?.data);
      return false;
    }
    const decoded = jwtDecode(token);
    console.log("Token decodificado:", decoded);
    aprovado = validaUsuario(
      {
        ...decoded.dadosUsuario,
        tokenAcesso: token,
      },
      true,
      to
    );
  } catch (e) {
    console.error("Erro ao autenticar localmente:", e.message);
  }

  return aprovado;
}

async function servidor(to) {
  let aprovado = false;

  try {
    const resp = await axiosRoot.get("publico/controller/listarSessao.php");
    aprovado = validaUsuario(resp.data, false, to);
  } catch (e) {
    console.error("Erro ao consultar sessão:", e.message);
  }

  return aprovado;
}

function validaUsuario(user, isLocal = false, to = null) {
  if (!user?.status && !isLocal) {
    window.location.href = "/login";
    return false;
  }

  const baseStore = useBaseStore();
  baseStore.usuario = user;
  baseStore.usuarioGestao =
    user.tipo_unidade == 7 ||
    user.cnes == "5462886" ||
    user.cnes == "7106513";

  return !user.pamb && to?.name !== "naoautorizado" ? false : true;
}
