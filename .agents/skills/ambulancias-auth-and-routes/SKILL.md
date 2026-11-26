---
name: ambulancias-auth-and-routes
description: >-
  Guia de roteamento, guardas de autenticação (desenvolvimento vs. produção) e
  matriz de permissões por perfil (pamb 1 a 9) do Front-end Ambulâncias. Use esta
  skill ao criar/alterar rotas, depurar erros de login ou redirecionamento para
  /naoautorizado, ou ajustar visibilidade de menus e cards por perfil.
---

# Rotas, Autenticação e Perfis (`pamb`) — Front-end Ambulâncias

## 1. Fluxo de Autenticação (`src/router/router-guard.js`)

O guard global `beforeEach` em [`src/router/router-guard.js`](../../../src/router/router-guard.js) autentica o usuário antes de qualquer rota (exceto `/naoautorizado`):

### Modo Desenvolvimento (`process.env.NODE_ENV == 'development'`)
Executa a função `local()`:
1. Lê as variáveis do `.env` (sem nunca expor segredos no código):
   - `VITE_URL`: Endpoint de login (ex.: `https://dev2.smsrio.org/smsrio-acesso-portal/autenticacao/login`).
   - `VITE_CPF`, `VITE_SENHA`, `VITE_CNES`: Credenciais de acesso.
   - `VITE_TIPO_CAPTCHA` e `VITE_TURNSTILE_V2_KEY` (`cf-turnstile-response`): Parâmetros de captcha exigidos pelo portal.
2. Envia `POST` via `axiosRoot` com `jsonToFormData(...)`.
3. Decodifica `resp.data.dados` com `jwt-decode` e popula `baseStore.usuario` com `{ ...decoded.dadosUsuario, tokenAcesso: resp.data.dados }`.

> **Troubleshooting de Erro Local (`/naoautorizado`)**:
> - Tokens do Cloudflare Turnstile (`VITE_TURNSTILE_V2_KEY`) são de **uso único e expiram rapidamente**. Se a API recusar o login, `resp.data.dados` virá vazio e `jwtDecode` lançará erro no `.catch`.
> - Em `validaUsuario(user, local)`, atenção ao uso de `to.name`: `to` pertence ao escopo do guard principal `(to, from, next)` e deve ser repassado por parâmetro caso seja referenciado dentro de `validaUsuario`.

### Modo Produção (`process.env.NODE_ENV !== 'development'`)
Executa a função `servidor()`:
1. Faz `GET publico/controller/listarSessao.php` via `axiosRoot`.
2. Se `!user.status`, redireciona para `/login`.
3. Define `baseStore.usuarioGestao = (user.tipo_unidade == 7 || user.cnes == '5462886' || user.cnes == '7106513')`.

---

## 2. Matriz de Permissões por Perfil (`pamb`)

As permissões são verificadas em **4 lugares** que devem permanecer sincronizados ao criar ou alterar acessos:
1. [`src/router/index.js`](../../../src/router/index.js) (guarda `beforeEnter` de cada rota)
2. [`src/components/Home.vue`](../../../src/components/Home.vue) (array `perfil` dos cards da tela inicial)
3. [`src/components/layout/navbar/MainNavbar.vue`](../../../src/components/layout/navbar/MainNavbar.vue) (itens do menu superior desktop)
4. [`src/components/layout/navbar/MobileNavbar.vue`](../../../src/components/layout/navbar/MobileNavbar.vue) (itens do menu mobile)

| Rota (`path`) | Nome (`name`) | Perfis `pamb` Permitidos | Componente |
| :--- | :--- | :---: | :--- |
| `/` | `home` | `1` a `9` | `src/components/Home.vue` |
| `/solicitarVagaZero` | `solicitar` | `1, 4, 7, 9` | `src/components/solicitarAmbulancia/SolicitarAmbulancia.vue` |
| `/solicitarAgendamento` | `solicitarAgendamento` | `4, 7, 9` | `src/components/solicitarAmbulancia/SolicitarAgendamento.vue` |
| `/regular` | `regular` | `3, 7, 9` | `src/components/regularSolicitacao/RegularSolicitacao.vue` |
| `/autorizar` | `autorizar` | `4, 9` | `src/components/autorizarLiberacao/AutorizarLiberacao.vue` |
| `/acompanhar/acompanharSolicitacao` | `acompanharSolicitacao` | `1, 2, 5, 6, 8, 9` | `src/components/acompanhar/Acompanhar.vue` |
| `/cadastro/equipe` | `equipe` | `4, 9` | `src/components/cadastro/equipe/Equipe.vue` |
| `/cadastro/ambulancia` | `ambulancia` | `4, 9` | `src/components/cadastro/ambulancia/Cadastro.vue` |
| `/cadastro/desbloquear` | `desbloquear` | `9` | `src/components/cadastro/desbloquear/DesbloquearSolicitacao.vue` |
| `/historico/vagazero` | `historicoVagaZero` | `9` | `src/components/historico/vagaZero/historicoVagazero.vue` |
| `/historico/agendamento` | `historicoAgendamento` | `9` | `src/components/historico/agendamento/historicoAgendamento.vue` |
| `/naoautorizado` | `naoautorizado` | Todos | `src/components/NaoAutorizado.vue` |

---

## 3. Checklist para Adicionar ou Alterar uma Rota
1. Registrar a rota em `src/router/index.js` com `beforeEnter` validando `[...].includes(parseInt(useBaseStore().usuario.pamb))`.
2. Atualizar o card correspondente em `src/components/Home.vue`.
3. Atualizar os links em `MainNavbar.vue` e `MobileNavbar.vue`.
