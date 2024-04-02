import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import {
  useBaseStore
} from '@/stores/base'
import axiosRoot from '@/axios/axios-root'


const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      // beforeEnter: (to, from, next) => {
      //   const baseStore = useBaseStore()
      //   if (baseStore.usuario.pamp == 1) next({ name: 'listagem' })
      //   else next()
      // },
    },
    {
      path: '/autorizar',
      name: 'autorizar',
      component: () => import('@/components/autorizarLiberacao/AutorizarLiberacao.vue'),
    },
    {
      path: '/regular',
      name: 'regular',
      component: () => import('@/components/regularSolicitacao/RegularSolicitacao.vue'),
    },
    {
      path: '/solicitarVagaZero',
      name: 'solicitar',
      component: () => import('@/components/solicitarAmbulancia/SolicitarAmbulancia.vue'),
    },
    {
      path: '/solicitarAgendamento',
      name: 'solicitarAgendamento',
      component: () => import('@/components/solicitarAmbulancia/SolicitarAmbulancia.vue'),
    },
    {
      path: '/cadastro',
      name: 'cadastro',
      component: () => import('@/components/cadastro/ambulancia/Cadastro.vue'),
    },
    {
      path: '/cadastro/equipe',
      name: 'equipe',
      component: () => import('@/components/cadastro/equipe/Equipe.vue'),
    },
    {
      path: '/cadastro/ambulancia',
      name: 'ambulancia',
      component: () => import('@/components/cadastro/ambulancia/Cadastro.vue'),
    },
    {
      path: '/cadastro/motorista',
      name: 'motorista',
      component: () => import('@/components/cadastro/motorista/Motorista.vue'),
    },
    {
      path: '/cadastro/desbloquear',
      name: 'desbloquear',
      component: () => import('@/components/cadastro/desbloquear/DesbloquearSolicitacao.vue'),
    },
    {
      path: '/acompanhar/acompanharSolicitacao',
      name: 'acompanharSolicitacao',
      component: () => import('@/components/acompanhar/acompanharSolicitacao.vue'),
    },
    {
      path: '/acompanhar/acompanharRemocoes',
      name: 'acompanharRemocoes',
      component: () => import('@/components/acompanhar/desbloquear/acompanharRemocoes.vue'),
    },
    {
      path: '/naoautorizado',
      name: 'naoautorizado',
      component: () => import('@/components/NaoAutorizado.vue'),
    },
  ]
})

// router.beforeEach((to, from, next) => {
//   const baseStore = useBaseStore()

//   axiosRoot.get("publico/controller/listarSessao.php")
//     .then(resp => {
//       if (resp.data.status) {
//         baseStore.usuario = resp.data

//         if (resp.data.tipo_unidade == 7 || resp.data.cnes == '5462886' || resp.data.cnes == '7106513') {
//           baseStore.usuarioGestao = true
//         }

//         if (!resp.data.pamb && to.name !== 'naoautorizado') next({ name: 'naoautorizado' })
//         else next()
//       } else window.location.href = "/login"
//     })
//     .catch(e => {
//       console.log(e.message)
//     })
// })

export default router
