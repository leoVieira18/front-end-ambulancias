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
      path: '/equipe',
      name: 'equipe',
      component: () => import('@/components/cadastro/equipe/Equipe.vue'),
    },
    {
      path: '/cadastroAmbulancia',
      name: 'cadastroAmbulancia',
      component: () => import('@/components/cadastro/CadastroAmbulancia.vue'),
    },
    // {
    //   path: '/edicao/:id',
    //   name: 'edicao',
    //   component: () => import('@/components/edicao/Edicao.vue'),
    //   beforeEnter: (to, from, next) => {
    //     const baseStore = useBaseStore()
    //     if (baseStore.usuario.pamp == 1) next({ name: 'listagem' })
    //     else next()
    //   },
    // },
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
