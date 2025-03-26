import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@/components/Home.vue'
import {
  useBaseStore
} from '@/stores/base'
import axiosRoot from '@/axios/axios-root'
import RouterGuard from "./router-guard"


const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/autorizar',
      name: 'autorizar',
      component: () => import('@/components/autorizarLiberacao/AutorizarLiberacao.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![4, 9].includes(baseStore.usuario.pamb))
          next({ path: '/naoautorizado' });
        else
          next();
      }
    },
    {
      path: '/regular',
      name: 'regular',
      component: () => import('@/components/regularSolicitacao/RegularSolicitacao.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![3, 7, 9].includes(baseStore.usuario.pamb)) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/solicitarVagaZero',
      name: 'solicitar',
      component: () => import('@/components/solicitarAmbulancia/SolicitarAmbulancia.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![1, 4, 7, 9].includes(baseStore.usuario.pamb)) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/solicitarAgendamento',
      name: 'solicitarAgendamento',
      component: () => import('@/components/solicitarAmbulancia/SolicitarAgendamento.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![4, 7, 9].includes(baseStore.usuario.pamb)) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/cadastro/equipe',
      name: 'equipe',
      component: () => import('@/components/cadastro/equipe/Equipe.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![4, 9].includes(baseStore.usuario.pamb))
          next({ path: '/naoautorizado' });
        else
          next();
      }
    },
    {
      path: '/cadastro/ambulancia',
      name: 'ambulancia',
      component: () => import('@/components/cadastro/ambulancia/Cadastro.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![4, 9].includes(baseStore.usuario.pamb))
          next({ path: '/naoautorizado' });
        else
          next();
      }
    },
    {
      path: '/cadastro/desbloquear',
      name: 'desbloquear',
      component: () => import('@/components/cadastro/desbloquear/DesbloquearSolicitacao.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (baseStore.usuario.pamb != 9) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/historico/vagazero',
      name: 'historicoVagaZero',
      component: () => import('@/components/historico/vagaZero/historicoVagazero.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (baseStore.usuario.pamb != 9) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/historico/agendamento',
      name: 'historicoAgendamento',
      component: () => import('@/components/historico/agendamento/historicoAgendamento.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (baseStore.usuario.pamb != 9) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/acompanhar/acompanharSolicitacao',
      name: 'acompanharSolicitacao',
      component: () => import('@/components/acompanhar/Acompanhar.vue'),
      beforeEnter: (to, from, next) => {
        const baseStore = useBaseStore();
        if (![1, 2, 5, 6, 8, 9].includes(baseStore.usuario.pamb)) next({ path: '/naoautorizado' })
        else next()
      }
    },
    {
      path: '/naoautorizado',
      name: 'naoautorizado',
      component: () => import('@/components/NaoAutorizado.vue'),
    },
  ]
})

router.beforeEach(RouterGuard)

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
