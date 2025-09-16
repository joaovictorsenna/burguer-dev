import { route } from 'quasar/wrappers'
import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
import routes from './routes'

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE)
  })

  // Guard de navegação para rotas protegidas
  Router.beforeEach((to, from, next) => {
    // Verificar se a rota requer autenticação
    if (to.meta.requiresAuth) {
      // Verificar se o usuário está autenticado
      const isAuthenticated = checkAuthStatus()

      if (!isAuthenticated) {
        // Redirecionar para login se não estiver autenticado
        next({
          path: '/login',
          query: { redirect: to.fullPath }
        })
      } else {
        next()
      }
    } else {
      next()
    }
  })

  return Router
})

// Função auxiliar para verificar status de autenticação
function checkAuthStatus() {
  // Aqui você implementaria a lógica de verificação de autenticação
  // Por exemplo, verificar token no localStorage, Vuex store, etc.
  const token = localStorage.getItem('auth_token')
  return !!token
}
